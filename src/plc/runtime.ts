import type {
  LadNetworkSnapshot,
  ParsedBlock,
  PlcBlockSummary,
  PlcDiagnostic,
  PlcTagInfo,
} from './types';
import { PlcMemory } from './memory';
import { parseSimaticFile } from './simaticXml';
import { executeSclBlock, parseSclSource } from './sclParser';
import { evaluateLadNetwork } from './ladEval';

export class PlcRuntime {
  private readonly memory = new PlcMemory();
  private readonly blocks = new Map<string, ParsedBlock>();
  private readonly blockOrder: string[] = [];
  private readonly ladSnapshots = new Map<string, Map<number, LadNetworkSnapshot>>();
  private readonly listeners = new Set<() => void>();

  private running = false;
  private scanCount = 0;
  private lastScanTimeMs = 0;

  public loadFiles(files: { name: string; text: string }[]): PlcDiagnostic[] {
    const allDiagnostics: PlcDiagnostic[] = [];
    const importedTags: Array<{ name: string; address: string; dataType: string; comment: string }> = [];
    const importedBlocks: ParsedBlock[] = [];

    for (const file of files) {
      const res = parseSimaticFile(file.name, file.text);
      allDiagnostics.push(...res.diagnostics);
      importedTags.push(...res.tags);
      importedBlocks.push(...res.blocks);
    }

    if (importedTags.length > 0) {
      this.memory.clearTags();
      for (const t of importedTags) {
        this.memory.registerTag(t.name, t.address, t.dataType, t.comment);
      }
    }

    if (importedBlocks.length > 0) {
      this.blocks.clear();
      this.blockOrder.length = 0;
      this.ladSnapshots.clear();

      for (const blk of importedBlocks) {
        this.registerBlock(blk);
      }

      // Reset outputs/markers/timers/counters on program reload while preserving physical inputs
      this.memory.resetRuntimeState(false);
    }

    this.notify();
    return allDiagnostics;
  }

  public loadSclSource(sclText: string, fileName = 'Main.scl'): PlcDiagnostic[] {
    const res = parseSclSource(sclText, fileName);
    const hasErrors = res.diagnostics.some((d) => d.severity === 'error');
    if (!hasErrors && res.blocks.length > 0) {
      for (const blk of res.blocks) {
        // If replacing OB1 / Main, remove previous OB1 so LAD and SCL OB1 don't both run
        if (blk.type === 'OB') {
          for (const [key, existing] of this.blocks.entries()) {
            const sameNumber = blk.number !== undefined && existing.number === blk.number;
            const sameName = key === blk.name.toLowerCase();
            if (existing.type === 'OB' && (sameNumber || sameName)) {
              this.blocks.delete(key);
              const idx = this.blockOrder.indexOf(key);
              if (idx >= 0) this.blockOrder.splice(idx, 1);
              this.ladSnapshots.delete(key);
            }
          }
        }
        this.registerBlock(blk);
      }
      this.memory.resetRuntimeState(false);
      this.notify();
    }
    return res.diagnostics;
  }

  private registerBlock(blk: ParsedBlock): void {
    const key = blk.name.toLowerCase();
    if (!this.blocks.has(key)) {
      this.blockOrder.push(key);
    }
    this.blocks.set(key, blk);
    this.ladSnapshots.delete(key);

    if (blk.type === 'DB') {
      if (blk.instanceOf) {
        const dt = blk.instanceOf.toUpperCase();
        if (dt === 'TON' || dt === 'TON_TIME' || dt === 'IEC_TIMER') {
          this.memory.getOrCreateTimer(blk.name, 'TON');
        } else if (dt === 'TOF' || dt === 'TOF_TIME') {
          this.memory.getOrCreateTimer(blk.name, 'TOF');
        } else if (dt === 'TP' || dt === 'TP_TIME') {
          this.memory.getOrCreateTimer(blk.name, 'TP');
        } else if (dt === 'CTU' || dt === 'CTU_INT') {
          this.memory.getOrCreateCounter(blk.name, 'CTU');
        } else if (dt === 'CTD' || dt === 'CTD_INT') {
          this.memory.getOrCreateCounter(blk.name, 'CTD');
        } else if (dt === 'CTUD' || dt === 'CTUD_INT') {
          this.memory.getOrCreateCounter(blk.name, 'CTUD');
        } else {
          this.memory.registerDb(blk.name, blk.number, blk.interface.Static);
        }
      } else {
        this.memory.registerDb(blk.name, blk.number, blk.interface.Static);
      }
    }
  }

  public getBlocks(): PlcBlockSummary[] {
    const out: PlcBlockSummary[] = [];
    for (const key of this.blockOrder) {
      const b = this.blocks.get(key);
      if (b) {
        out.push({
          name: b.name,
          type: b.type,
          language: b.language,
          number: b.number,
        });
      }
    }
    return out;
  }

  public getBlock(blockName: string): ParsedBlock | undefined {
    return this.blocks.get(blockName.toLowerCase());
  }

  public getBlockSource(blockName: string): string | undefined {
    return this.blocks.get(blockName.toLowerCase())?.source;
  }

  public getTags(): PlcTagInfo[] {
    return this.memory.getTagInfos();
  }

  public getMemory(): PlcMemory {
    return this.memory;
  }

  public getNetworkSnapshot(blockName: string, networkIndex: number): LadNetworkSnapshot | undefined {
    return this.ladSnapshots.get(blockName.toLowerCase())?.get(networkIndex);
  }

  public start(): void {
    if (!this.running) {
      this.running = true;
      this.notify();
    }
  }

  public stop(): void {
    if (this.running) {
      this.running = false;
      this.memory.clearOutputs();
      this.ladSnapshots.clear();
      this.notify();
    }
  }

  public reset(): void {
    this.scanCount = 0;
    this.lastScanTimeMs = 0;
    this.ladSnapshots.clear();
    this.memory.resetRuntimeState(true);
    this.notify();
  }

  /**
   * Clear all loaded PLC program blocks (pure wiring & hardware I/O test mode).
   * Registers clean hardware I/O points for the selected brand so the user can
   * monitor live wired DI signals and manually trigger DO points before importing a program.
   */
  public clearProgram(brand: 'siemens' | 'mitsubishi' | 'inovance' = 'siemens'): void {
    this.blocks.clear();
    this.blockOrder.length = 0;
    this.ladSnapshots.clear();
    this.scanCount = 0;
    this.lastScanTimeMs = 0;
    this.memory.clearForces();
    this.memory.resetRuntimeState(false);
    this.memory.clearTags();

    for (let i = 0; i < 8; i++) {
      const addr = brand === 'siemens' ? `%I0.${i}` : `X${i}`;
      this.memory.registerTag(`DI_${i}`, addr, 'Bool', `硬件输入点 ${addr}`);
    }
    for (let i = 0; i < 8; i++) {
      const addr = brand === 'siemens' ? `%Q0.${i}` : `Y${i}`;
      this.memory.registerTag(`DO_${i}`, addr, 'Bool', `硬件输出点 ${addr}（可点击直接测试接线）`);
    }
    this.notify();
  }

  public hasProgram(): boolean {
    return this.blockOrder.length > 0;
  }

  public isRunning(): boolean {
    return this.running;
  }

  public getScanCount(): number {
    return this.scanCount;
  }

  public getScanTimeMs(): number {
    return this.lastScanTimeMs;
  }

  public scan(dtMs: number): void {
    if (!this.running) return;

    const nowFn = typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? () => performance.now()
      : () => Date.now();

    const t0 = nowFn();
    this.scanCount += 1;

    const obs: ParsedBlock[] = [];
    for (const key of this.blockOrder) {
      const b = this.blocks.get(key);
      if (b && b.type === 'OB') obs.push(b);
    }
    obs.sort((a, b) => (a.number ?? 999) - (b.number ?? 999));

    const safeDt = Number.isFinite(dtMs) && dtMs >= 0 ? dtMs : 0;
    for (const ob of obs) {
      this.executeBlock(ob, safeDt, undefined, undefined);
    }

    const t1 = nowFn();
    this.lastScanTimeMs = Math.max(0.01, t1 - t0);
    this.notify();
  }

  private executeBlock(
    block: ParsedBlock,
    dtMs: number,
    instanceName: string | undefined,
    inputs: Map<string, boolean | number> | undefined
  ): Map<string, boolean | number> {
    const callChildBlock = (
      child: ParsedBlock,
      childInst: string | undefined,
      childArgs: Map<string, boolean | number>
    ): Map<string, boolean | number> => this.executeBlock(child, dtMs, childInst, childArgs);

    if (block.language === 'SCL' && block.sclAst) {
      const res = executeSclBlock(block.sclAst, this.memory, dtMs, this.blocks, {
        instanceName,
        inputs,
        callBlock: callChildBlock,
      });
      if (res.returnValue !== undefined) {
        res.outputs.set(block.name, res.returnValue);
      }
      return res.outputs;
    }

    if (block.language === 'LAD' && block.networks) {
      const locals = new Map<string, boolean | number>();
      for (const m of [
        ...block.interface.Constant,
        ...block.interface.Input,
        ...block.interface.InOut,
        ...block.interface.Output,
        ...block.interface.Temp,
        ...block.interface.Static,
      ]) {
        const def =
          m.defaultValue !== undefined && typeof m.defaultValue !== 'string'
            ? m.defaultValue
            : m.dataType.toLowerCase() === 'bool'
              ? false
              : 0;
        locals.set(m.name.toLowerCase(), def);
      }
      if (instanceName) {
        for (const m of block.interface.Static) {
          locals.set(m.name.toLowerCase(), this.memory.readValue(`${instanceName}.${m.name}`));
        }
      }
      if (inputs) {
        for (const [k, v] of inputs.entries()) {
          locals.set(k.toLowerCase(), v);
        }
      }

      const key = block.name.toLowerCase();
      let snapMap = this.ladSnapshots.get(key);
      if (!snapMap) {
        snapMap = new Map();
        this.ladSnapshots.set(key, snapMap);
      }

      for (const net of block.networks) {
        const snap = evaluateLadNetwork(net, {
          memory: this.memory,
          dtMs,
          blocks: this.blocks,
          locals,
          instancePrefix: instanceName,
          callBlock: callChildBlock,
        });
        snapMap.set(net.index, snap);
      }

      if (instanceName) {
        for (const m of block.interface.Static) {
          const v = locals.get(m.name.toLowerCase());
          if (v !== undefined) this.memory.writeValue(`${instanceName}.${m.name}`, v);
        }
      }

      const outputs = new Map<string, boolean | number>();
      for (const m of [...block.interface.Output, ...block.interface.InOut]) {
        const v = locals.get(m.name.toLowerCase());
        if (v !== undefined) outputs.set(m.name, v);
      }
      return outputs;
    }

    return new Map();
  }

  public readBit(addrOrSymbol: string): boolean {
    return this.memory.readBit(addrOrSymbol);
  }

  public writeBit(addrOrSymbol: string, value: boolean): void {
    this.memory.writeBit(addrOrSymbol, value);
  }

  public readValue(addrOrSymbol: string): boolean | number {
    return this.memory.readValue(addrOrSymbol);
  }

  public writeValue(addrOrSymbol: string, value: boolean | number): void {
    this.memory.writeValue(addrOrSymbol, value);
  }

  public forceBit(addr: string, value: boolean): void {
    this.memory.forceBit(addr, value);
    this.notify();
  }

  public unforceBit(addr: string): void {
    this.memory.unforceBit(addr);
    this.notify();
  }

  public isForced(addr: string): boolean {
    return this.memory.isForced(addr);
  }

  public clearForces(): void {
    this.memory.clearForces();
    this.notify();
  }

  public onChange(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify(): void {
    for (const cb of this.listeners) {
      try {
        cb();
      } catch {
        // Isolate subscriber exceptions so PLC scan continues reliably
      }
    }
  }
}
