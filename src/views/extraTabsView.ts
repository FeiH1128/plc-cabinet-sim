import {
  BomItem,
  CabinetSizeRecommendation,
  escXml,
  getDeratingFactor,
  getPESize,
  getWireAmpacity,
  LOAD_CLASS_RULES,
  pickBreaker,
  pickContactor,
  pickThermalRelay,
  pickWire,
  PowerState,
  STANDARD_BREAKERS,
  SystemSummary,
  VoltageType,
  WIRE_TABLE,
} from '../power/powerEngine';
import {
  buildAmpacityChartSvg,
  buildRealDimensionLayoutSvg,
  buildWiringSchematicSvg,
  downloadSvgElement,
} from '../power/diagrams2d';

export function renderDiagramsTab(
  host: HTMLElement,
  state: PowerState,
  sum: SystemSummary,
  cabRec: CabinetSizeRecommendation
) {
  host.innerHTML = `
    <div class="pw-container">
      <div class="section-card">
        <div class="section-title">
          <span>🔀 一、电气主回路与 24V 控制接线示意图（自动展开 1 拖 1 回路）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-dl-w-svg">⬇ 导出 SVG</button>
            <button class="btn sm" id="btn-dl-w-png">🖼 导出高清 PNG</button>
          </div>
        </div>
        <div style="overflow-x:auto;padding:8px;background:#080d14;border-radius:6px;border:1px solid var(--border);">
          ${buildWiringSchematicSvg(state, sum)}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">
          <span>🗄️ 二、真实尺寸电控柜安装底板布局图（外柜 ${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD} mm · 内板 ${cabRec.plateW}×${cabRec.plateH} mm）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-dl-l-svg">⬇ 导出 SVG</button>
            <button class="btn sm" id="btn-dl-l-png">🖼 导出高清 PNG</button>
          </div>
        </div>
        <div style="overflow-x:auto;padding:8px;background:#080d14;border-radius:6px;border:1px solid var(--border);">
          ${buildRealDimensionLayoutSvg(state, sum, cabRec)}
        </div>
      </div>
    </div>
  `;

  host.querySelector('#btn-dl-w-svg')?.addEventListener('click', () => downloadSvgElement('svg-wiring', '电控柜接线原理图', false));
  host.querySelector('#btn-dl-w-png')?.addEventListener('click', () => downloadSvgElement('svg-wiring', '电控柜接线原理图', true));
  host.querySelector('#btn-dl-l-svg')?.addEventListener('click', () => downloadSvgElement('svg-layout', '电控柜真实尺寸底板布局图', false));
  host.querySelector('#btn-dl-l-png')?.addEventListener('click', () => downloadSvgElement('svg-layout', '电控柜真实尺寸底板布局图', true));
}

export function renderBomTab(
  host: HTMLElement,
  bom: BomItem[],
  cabRec: CabinetSizeRecommendation,
  onExportExcel: () => void
) {
  let rowsHtml = '';
  let lastCat = '';
  let seq = 1;
  for (const item of bom) {
    if (item.cat !== lastCat) {
      rowsHtml += `<tr><td colspan="7" style="background:#132338;color:#38bdf8;font-weight:700;padding:7px 8px;">${escXml(item.cat)}</td></tr>`;
      lastCat = item.cat;
    }
    rowsHtml += `
      <tr>
        <td>${seq++}</td>
        <td style="color:#94a3b8;">${escXml(item.cat.replace(/^\d+\.\s*/, ''))}</td>
        <td style="font-weight:600;color:#f1f5f9;">${escXml(item.name)}</td>
        <td style="color:#7dd3fc;">${escXml(item.spec)}</td>
        <td>${escXml(item.unit)}</td>
        <td style="font-weight:700;color:#10d9a0;">${item.qty}</td>
        <td style="font-family:inherit;color:#94a3b8;">${escXml([...item.notes].join('；'))}</td>
      </tr>`;
  }

  host.innerHTML = `
    <div class="pw-container">
      <div class="section-card">
        <div class="section-title">
          <span>📦 完整电控柜采购 BOM 清单（含推荐电控柜尺寸 ${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD} mm、PLC、元器件与 3D 实测线缆）</span>
          <div class="row">
            <button class="btn sm primary" id="btn-bom-xlsx">📊 导出 Excel 总表 (含BOM与3D接线表)</button>
            <button class="btn sm" id="btn-bom-copy">📋 复制 BOM 文本</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="io-table">
            <thead>
              <tr><th>序号</th><th>分类</th><th>名称</th><th>规格型号 / 实际尺寸参数</th><th>单位</th><th>数量</th><th>用途 / 对应回路</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  host.querySelector('#btn-bom-xlsx')?.addEventListener('click', onExportExcel);
  host.querySelector('#btn-bom-copy')?.addEventListener('click', () => {
    const text = [
      '序号\t分类\t名称\t规格参数\t单位\t数量\t备注',
      ...bom.map((b, i) => `${i + 1}\t${b.cat}\t${b.name}\t${b.spec}\t${b.unit}\t${b.qty}\t${[...b.notes].join('；')}`),
    ].join('\n');
    navigator.clipboard?.writeText(text);
    const btn = host.querySelector('#btn-bom-copy')!;
    btn.textContent = '✅ 已复制';
    setTimeout(() => (btn.textContent = '📋 复制 BOM 文本'), 2000);
  });
}

export class WireQuickCalcView {
  private inType: 'kw' | 'w' | 'a' = 'kw';
  private val = 4.0;
  private voltage: VoltageType = '3P380';
  private loadType = 'drive';
  private pf = 0.85;
  private len = 15;
  private revSize = 4;
  private revCores: 2 | 3 = 3;
  private revPf = 0.85;

  public render(host: HTMLElement, state: PowerState) {
    const cfg = state.config;
    const df = getDeratingFactor(cfg);

    let currentA = 0;
    if (this.inType === 'a') currentA = this.val;
    else {
      const kw = this.inType === 'w' ? this.val / 1000 : this.val;
      currentA =
        this.voltage === '3P380'
          ? (kw * 1000) / (Math.sqrt(3) * 380 * this.pf)
          : this.voltage === '1P220'
            ? (kw * 1000) / (220 * this.pf)
            : (kw * 1000) / 24;
    }
    const lc = this.voltage === 'DC24' ? 'dc24' : this.loadType;
    const brk = pickBreaker(currentA, lc, this.voltage, lc === 'motor' ? 'dol_km_fr' : lc === 'drive' ? 'vfd_ctrl' : 'breaker_only');
    const wire = pickWire(currentA, brk.rating, this.voltage, this.len, this.pf, LOAD_CLASS_RULES[lc]?.minWire ?? 1.5, cfg);
    const km = lc === 'motor' ? pickContactor(currentA, false, this.voltage) : null;

    const revRow = WIRE_TABLE.find(w => w.s === this.revSize) ?? WIRE_TABLE[5];
    const revAmp = getWireAmpacity(revRow, this.revCores, cfg);
    const maxB = [...STANDARD_BREAKERS].reverse().find(b => b <= revAmp.iz) || 1;
    const maxKw = this.revCores === 3 ? (Math.sqrt(3) * 380 * revAmp.iz * this.revPf) / 1000 : (220 * revAmp.iz * this.revPf) / 1000;

    host.innerHTML = `
      <div class="pw-container">
        <div class="pw-split-2">
          <div class="section-card">
            <div class="section-title">🔎 正向速算：输入功率/电流 → 选空开与线径</div>
            <div class="pw-cfg-grid" style="grid-template-columns:repeat(3,1fr);">
              <div class="field"><label>输入方式</label>
                <select class="select" id="qc-type">
                  <option value="kw" ${this.inType === 'kw' ? 'selected' : ''}>功率 (kW)</option>
                  <option value="w" ${this.inType === 'w' ? 'selected' : ''}>功率 (W)</option>
                  <option value="a" ${this.inType === 'a' ? 'selected' : ''}>电流 (A)</option>
                </select>
              </div>
              <div class="field"><label>数值</label><input class="input" type="number" id="qc-val" value="${this.val}" step="0.1" /></div>
              <div class="field"><label>供电电压</label>
                <select class="select" id="qc-v">
                  <option value="3P380" ${this.voltage === '3P380' ? 'selected' : ''}>380V 三相</option>
                  <option value="1P220" ${this.voltage === '1P220' ? 'selected' : ''}>220V 单相</option>
                  <option value="DC24" ${this.voltage === 'DC24' ? 'selected' : ''}>24V 直流</option>
                </select>
              </div>
              <div class="field"><label>负载性质</label>
                <select class="select" id="qc-lc">
                  <option value="motor" ${this.loadType === 'motor' ? 'selected' : ''}>电机直启 (D型)</option>
                  <option value="drive" ${this.loadType === 'drive' ? 'selected' : ''}>伺服/变频 (D型)</option>
                  <option value="resistive" ${this.loadType === 'resistive' ? 'selected' : ''}>加热/照明 (C型)</option>
                  <option value="control" ${this.loadType === 'control' ? 'selected' : ''}>电源/控制 (C型)</option>
                </select>
              </div>
              <div class="field"><label>cosφ</label><input class="input" type="number" id="qc-pf" value="${this.pf}" step="0.05" /></div>
              <div class="field"><label>距离 (m)</label><input class="input" type="number" id="qc-len" value="${this.len}" /></div>
            </div>
            <div class="pw-builder-box" style="margin-top:10px;">
              <div class="pw-kpi-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:4px;">
                <div><div class="part-meta">计算电流 Ib</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#38bdf8;">${currentA.toFixed(2)} A</div></div>
                <div><div class="part-meta">推荐断路器</div><div style="font-size:15px;font-weight:700;font-family:var(--font-mono);color:#f59e0b;">${brk.label}</div></div>
                <div><div class="part-meta">推荐铜线截面</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#10d9a0;">${wire.runs > 1 ? wire.runs + '×' : ''}${wire.size} mm²</div></div>
                <div><div class="part-meta">载流 / 压降</div><div style="font-size:14px;font-weight:700;font-family:var(--font-mono);">${wire.iz.toFixed(1)}A / ${wire.vd.toFixed(2)}%</div></div>
              </div>
              <div class="section-sub" style="margin:0;">${km ? `直启配接触器 <b>${km.label}</b> + 热继 <b>${pickThermalRelay(currentA).label}</b> · ` : ''}PE ≥ ${wire.pe}mm²</div>
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">📏 反向速查：选定线径 → 安全载流与带载上限</div>
            <div class="pw-cfg-grid" style="grid-template-columns:repeat(3,1fr);">
              <div class="field"><label>铜导线截面</label>
                <select class="select" id="qc-rs">
                  ${WIRE_TABLE.map(w => `<option value="${w.s}" ${w.s === this.revSize ? 'selected' : ''}>${w.s} mm²</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>芯数</label>
                <select class="select" id="qc-rc">
                  <option value="3" ${this.revCores === 3 ? 'selected' : ''}>3芯 (三相 380V)</option>
                  <option value="2" ${this.revCores === 2 ? 'selected' : ''}>2芯 (220V / 24V)</option>
                </select>
              </div>
              <div class="field"><label>参考 cosφ</label><input class="input" type="number" id="qc-rpf" value="${this.revPf}" step="0.05" /></div>
            </div>
            <div class="pw-builder-box" style="margin-top:10px;">
              <div class="pw-kpi-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:4px;">
                <div><div class="part-meta">安全载流 Iz</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#10d9a0;">${revAmp.iz.toFixed(1)} A</div></div>
                <div><div class="part-meta">最大空开</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#f59e0b;">≤ ${maxB} A</div></div>
                <div><div class="part-meta">${this.revCores === 3 ? '380V 上限' : '220V 上限'}</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);color:#38bdf8;">${maxKw.toFixed(2)} kW</div></div>
                <div><div class="part-meta">24V 上限</div><div style="font-size:17px;font-weight:700;font-family:var(--font-mono);">${(24 * revAmp.iz).toFixed(0)} W</div></div>
              </div>
              <div class="section-sub" style="margin:0;">30°C基准 ${revAmp.base}A → 修正后 ${revAmp.iz.toFixed(1)}A · ${revRow.note}</div>
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>📈 铜线线径 (mm²) 与安全载流量 (A) 对照表 (IEC 60364)</span>
            <span class="badge on">${cfg.insulation} · ${cfg.method} · ${cfg.temp}°C · Kt×Kg=${df.total.toFixed(2)}</span>
          </div>
          <div style="overflow-x:auto;margin-bottom:10px;">${buildAmpacityChartSvg(state, this.revSize)}</div>
          <div style="overflow-x:auto;">
            <table class="io-table">
              <thead>
                <tr><th>截面(mm²)</th><th>2芯基准</th><th>2芯修正A</th><th>3芯基准</th><th>3芯修正A</th><th>最大空开(3P/1P)</th><th>220V上限kW</th><th>380V上限kW</th><th>24V上限W</th><th>PE(mm²)</th><th>典型用途</th></tr>
              </thead>
              <tbody>
                ${WIRE_TABLE.map(row => {
                  const a2 = getWireAmpacity(row, 2, cfg);
                  const a3 = getWireAmpacity(row, 3, cfg);
                  const b2 = [...STANDARD_BREAKERS].reverse().find(b => b <= a2.iz) || 1;
                  const b3 = [...STANDARD_BREAKERS].reverse().find(b => b <= a3.iz) || 1;
                  return `<tr style="${row.s === this.revSize ? 'background:rgba(14,165,233,0.16);' : ''}">
                    <td style="font-weight:700;">${row.s}</td>
                    <td style="color:#94a3b8;">${a2.base}</td>
                    <td style="color:#38bdf8;font-weight:700;">${a2.iz.toFixed(1)}</td>
                    <td style="color:#94a3b8;">${a3.base}</td>
                    <td style="color:#10d9a0;font-weight:700;">${a3.iz.toFixed(1)}</td>
                    <td><span class="badge warn">${b3}A / ${b2}A</span></td>
                    <td>${((220 * a2.iz * 0.85) / 1000).toFixed(2)}</td>
                    <td>${((Math.sqrt(3) * 380 * a3.iz * 0.85) / 1000).toFixed(2)}</td>
                    <td>${(24 * a2.iz).toFixed(0)}</td>
                    <td>${getPESize(row.s)}</td>
                    <td style="font-family:inherit;color:#94a3b8;">${row.note}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const rerender = () => this.render(host, state);
    const bind = (id: string, fn: (v: string) => void) => {
      host.querySelector(`#${id}`)?.addEventListener('change', ev => {
        fn((ev.target as HTMLInputElement).value);
        rerender();
      });
    };
    bind('qc-type', v => (this.inType = v as any));
    bind('qc-val', v => (this.val = Math.max(0.01, parseFloat(v) || 1)));
    bind('qc-v', v => (this.voltage = v as VoltageType));
    bind('qc-lc', v => (this.loadType = v));
    bind('qc-pf', v => (this.pf = Math.min(1, Math.max(0.2, parseFloat(v) || 0.85))));
    bind('qc-len', v => (this.len = Math.max(1, parseFloat(v) || 10)));
    bind('qc-rs', v => (this.revSize = parseFloat(v) || 4));
    bind('qc-rc', v => (this.revCores = parseInt(v, 10) === 2 ? 2 : 3));
    bind('qc-rpf', v => (this.revPf = Math.min(1, Math.max(0.5, parseFloat(v) || 0.85))));
  }
}
