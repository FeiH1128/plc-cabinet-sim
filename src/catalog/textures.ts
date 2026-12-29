import * as THREE from 'three';
import { ComponentSpec, ComponentRuntimeState } from '../types';

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function getComponentFaceTexture(
  spec: ComponentSpec,
  tag: string,
  label?: string,
  state?: ComponentRuntimeState
): THREE.CanvasTexture {
  // For dynamic components (HMI, PLC LEDs, contactor state), include state hash in cache key
  const stateKey =
    spec.category === 'plc' || spec.category === 'plc_io'
      ? JSON.stringify(state?.leds ?? {}) + (state?.powered ? 'P' : '0')
      : spec.category === 'contactor' || spec.category === 'relay' || spec.category === 'thermal'
        ? `${state?.energized ? 'E' : '0'}_${state?.tripped ? 'T' : '0'}`
        : spec.category === 'mccb' || spec.category === 'mcb'
          ? `${state?.closed ? '1' : '0'}`
          : '';
  const key = `${spec.model}|${tag}|${label ?? ''}|${stateKey}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const aspect = spec.widthMm / spec.heightMm;
  const H = 512;
  const W = Math.max(128, Math.min(768, Math.round(H * aspect)));
  const [canvas, ctx] = createCanvas(W, H);

  // Base fill
  ctx.fillStyle = spec.bodyColor;
  ctx.fillRect(0, 0, W, H);

  if (spec.category === 'mccb') {
    drawMccbFace(ctx, W, H, spec, tag, !!state?.closed);
  } else if (spec.category === 'mcb') {
    drawMcbFace(ctx, W, H, spec, tag, !!state?.closed);
  } else if (spec.category === 'psu') {
    drawPsuFace(ctx, W, H, spec, tag, !!state?.powered);
  } else if (spec.category === 'plc' || spec.category === 'plc_io') {
    drawPlcFace(ctx, W, H, spec, tag, state);
  } else if (spec.category === 'vfd') {
    drawVfdFace(ctx, W, H, spec, tag, label);
  } else if (spec.category === 'servo') {
    drawServoFace(ctx, W, H, spec, tag, label);
  } else if (spec.category === 'ssr') {
    drawSsrFace(ctx, W, H, spec, tag, !!state?.energized);
  } else if (spec.category === 'pe_bar') {
    drawPeBarFace(ctx, W, H, tag);
  } else if (spec.category === 'contactor') {
    drawContactorFace(ctx, W, H, spec, tag, !!state?.energized);
  } else if (spec.category === 'thermal') {
    drawThermalFace(ctx, W, H, spec, tag, !!state?.tripped);
  } else if (spec.category === 'relay') {
    drawRelayFace(ctx, W, H, spec, tag, !!state?.energized);
  } else if (spec.category === 'terminal_block') {
    drawTerminalStripFace(ctx, W, H, spec, tag);
  } else if (spec.category === 'door_hmi') {
    drawHmiFace(ctx, W, H, spec, tag, state);
  } else {
    drawGenericFace(ctx, W, H, spec, tag, label);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  if (textureCache.size > 160) {
    // Evict oldest to avoid unbounded memory on live LED toggles
    const firstKey = textureCache.keys().next().value;
    if (firstKey) {
      textureCache.get(firstKey)?.dispose();
      textureCache.delete(firstKey);
    }
  }
  textureCache.set(key, tex);
  return tex;
}

function drawMccbFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, closed: boolean) {
  // Subtle industrial bevel
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, W - 8, H - 8);

  // Top terminal chambers
  ctx.fillStyle = '#0f1419';
  ctx.fillRect(10, 8, W - 20, 44);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'center';
  ['1', '3', '5'].forEach((n, i) => {
    const x = W * (0.22 + i * 0.28);
    ctx.fillText(n, x, 36);
  });

  // Green Schneider bezel frame
  ctx.fillStyle = '#15803d';
  roundRect(ctx, 18, 72, W - 36, H * 0.52, 8);
  ctx.fill();
  ctx.fillStyle = '#141a21';
  roundRect(ctx, 28, 108, W - 56, H * 0.52 - 46, 5);
  ctx.fill();

  // Brand header
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ComPacT', 30, 96);
  ctx.textAlign = 'right';
  ctx.fillText(spec.brand, W - 30, 96);

  // Center toggle slot
  const slotW = W * 0.28;
  const slotX = W / 2 - slotW / 2;
  ctx.fillStyle = '#090d11';
  roundRect(ctx, slotX, 128, slotW, 140, 6);
  ctx.fill();

  // ON / OFF indicator badge
  ctx.fillStyle = closed ? '#ef4444' : '#22c55e';
  roundRect(ctx, slotX + 8, closed ? 138 : 220, slotW - 16, 36, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(closed ? 'I ON' : 'O OFF', W / 2, closed ? 163 : 245);

  // Spec nameplate on right
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(W * 0.65, 130, W * 0.24, 120);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(spec.model, W * 0.67, 152);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px monospace';
  ctx.fillText('Ui 800V', W * 0.67, 174);
  ctx.fillText('In 100A', W * 0.67, 194);
  ctx.fillText('3P AC400V', W * 0.67, 214);

  // Bottom trip unit & tag
  ctx.fillStyle = '#334155';
  roundRect(ctx, 22, H - 155, W - 44, 86, 6);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, H - 115);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px monospace';
  ctx.fillText(spec.model, W / 2, H - 86);

  // Bottom terminals
  ctx.fillStyle = '#0f1419';
  ctx.fillRect(10, H - 52, W - 20, 44);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 20px monospace';
  ['2', '4', '6'].forEach((n, i) => {
    const x = W * (0.22 + i * 0.28);
    ctx.fillText(n, x, H - 22);
  });
}

function drawMcbFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, closed: boolean) {
  const poles = spec.poles?.length ?? 2;
  // White housing with pole dividers
  ctx.fillStyle = '#eef2f6';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  for (let i = 1; i < poles; i++) {
    const x = (W / poles) * i;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }

  // Top & bottom screw bays
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(4, 4, W - 8, 56);
  ctx.fillRect(4, H - 60, W - 8, 56);

  // Screw heads
  for (let i = 0; i < poles; i++) {
    const cx = (W / poles) * (i + 0.5);
    [32, H - 32].forEach(cy => {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(14, W / (poles * 3.4)), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy);
      ctx.lineTo(cx + 7, cy);
      ctx.stroke();
    });
  }

  // Brand + model
  ctx.fillStyle = '#15803d';
  ctx.font = `bold ${poles === 1 ? 16 : 20}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(spec.brand, 10, 106);

  ctx.fillStyle = '#334155';
  ctx.font = `bold ${poles === 1 ? 14 : 17}px monospace`;
  ctx.fillText(spec.model, 10, 134);

  // Tag badge
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, 8, 152, W - 16, 36, 4);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, 178);

  // Indicator window (red=ON, green=OFF like real Schneider iC65N)
  for (let i = 0; i < poles; i++) {
    const cx = (W / poles) * (i + 0.5);
    ctx.fillStyle = closed ? '#ef4444' : '#22c55e';
    ctx.fillRect(cx - 12, 214, 24, 16);
  }

  // Toggle handle recess
  ctx.fillStyle = '#1e293b';
  roundRect(ctx, 8, 250, W - 16, 86, 6);
  ctx.fill();
  ctx.fillStyle = closed ? '#0f172a' : '#334155';
  roundRect(ctx, 12, closed ? 256 : 292, W - 24, 38, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(closed ? 'I-ON' : 'O-OFF', W / 2, closed ? 282 : 318);
}

function drawPsuFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, powered: boolean) {
  // Metallic side housing + Mean Well blue-white label
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, W, H);

  // Top DC terminal header
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(10, 8, W - 20, 62);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ['+V', '+V', '-V', '-V'].forEach((t, i) => {
    ctx.fillText(t, 28 + i * ((W - 56) / 3), 56);
  });

  // Blue faceplate body
  ctx.fillStyle = '#0c4a6e';
  roundRect(ctx, 12, 82, W - 24, H - 164, 6);
  ctx.fill();

  // MW Red Logo
  ctx.fillStyle = '#dc2626';
  roundRect(ctx, 24, 102, 74, 38, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MW', 61, 130);

  // DC OK LED
  ctx.fillStyle = powered ? '#22c55e' : '#334155';
  ctx.beginPath();
  ctx.arc(W - 44, 120, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('DC OK', W - 44, 146);

  // Model & specs
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(spec.model, 24, 198);

  ctx.fillStyle = '#bae6fd';
  ctx.font = '16px monospace';
  ctx.fillText('INPUT: 100-240VAC', 24, 236);
  ctx.fillText('OUTPUT: 24VDC 10A', 24, 264);
  ctx.fillText('240W DIN RAIL PSU', 24, 292);

  // Tag badge
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, 24, H - 150, W - 48, 44, 5);
  ctx.fill();
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, H - 120);

  // Bottom AC terminal header
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(10, H - 70, W - 20, 62);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 16px monospace';
  ['L', 'N', 'PE'].forEach((t, i) => {
    ctx.fillText(t, 44 + i * ((W - 88) / 2), H - 28);
  });
}

function drawPlcFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, state?: ComponentRuntimeState) {
  const isCpu = spec.category === 'plc';
  const isMitsu = spec.brand === 'Mitsubishi';
  const isInov = spec.brand === 'Inovance';

  // Brand-specific chassis color
  ctx.fillStyle = isInov ? '#d8e0ea' : isMitsu ? '#272e38' : '#3b4252';
  ctx.fillRect(0, 0, W, H);

  // Top & bottom terminal covers
  ctx.fillStyle = isInov ? '#94a3b8' : isMitsu ? '#1b2028' : '#2e3440';
  ctx.fillRect(4, 4, W - 8, 72);
  ctx.fillRect(4, H - 76, W - 8, 72);

  // Center recessed front panel
  ctx.fillStyle = isInov ? '#edf2f7' : isMitsu ? '#323a46' : '#4c566a';
  ctx.fillRect(8, 86, W - 16, H - 172);
  ctx.strokeStyle = isInov ? '#cbd5e1' : '#64748b';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 86, W - 16, H - 172);

  // Brand header bar (Siemens teal / Mitsubishi crimson / Inovance orange)
  ctx.fillStyle = isInov ? '#ea580c' : isMitsu ? '#dc2626' : '#009999';
  ctx.fillRect(14, 96, W - 28, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${isCpu ? 20 : 15}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(isInov ? 'INOVANCE 汇川' : isMitsu ? 'MITSUBISHI 三菱' : isCpu ? 'SIEMENS' : 'SM1223', 22, 120);
  if (isCpu) {
    ctx.textAlign = 'right';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(spec.series, W - 22, 120);
  }

  // CPU Status LEDs (RUN/STOP, ERROR, MAINT)
  const leds = state?.leds ?? {};
  const labelColor = isInov ? '#0f172a' : '#e2e8f0';
  const subColor = isInov ? '#475569' : '#cbd5e1';
  if (isCpu) {
    const statusLeds = [
      { label: isMitsu ? 'PWR/RUN' : 'RUN/STOP', on: !!leds['RUN'], color: leds['RUN'] ? '#22c55e' : '#f59e0b' },
      { label: 'ERR', on: !!leds['ERROR'], color: '#ef4444' },
      { label: isInov ? 'ECAT' : isMitsu ? 'BAT' : 'MAINT', on: isInov && !!leds['RUN'], color: '#38bdf8' },
    ];
    statusLeds.forEach((l, i) => {
      const y = 160 + i * 28;
      ctx.fillStyle = l.on ? l.color : (state?.powered && i === 0 ? '#f59e0b' : '#1e293b');
      ctx.fillRect(24, y - 10, 14, 14);
      ctx.fillStyle = labelColor;
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(l.label, 46, y + 2);
    });

    // CPU model & tag
    ctx.fillStyle = labelColor;
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(spec.model.slice(0, 14), 22, 275);
    ctx.fillStyle = subColor;
    ctx.font = '13px monospace';
    ctx.fillText(isMitsu ? 'iQ-F / FX' : isInov ? 'EtherCAT PLC' : 'DC/DC/DC', 22, 298);

    // Tag badge
    ctx.fillStyle = '#0f172a';
    roundRect(ctx, 22, 344, 118, 36, 4);
    ctx.fill();
    ctx.fillStyle = isInov ? '#fb923c' : isMitsu ? '#f87171' : '#38bdf8';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(tag, 81, 370);
  }

  // Live DI LED bank (top right)
  const diList = spec.terminals.filter(t => t.role === 'di');
  const ledStartX = isCpu ? W * 0.44 : 18;
  const ledSpan = W - ledStartX - 20;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(ledStartX - 6, 144, ledSpan + 12, 92);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('DI (输入状态)', ledStartX, 162);

  diList.forEach((t, idx) => {
    const col = idx % 8;
    const row = Math.floor(idx / 8);
    const lx = ledStartX + col * Math.min(34, ledSpan / Math.min(8, diList.length));
    const ly = 180 + row * 30;
    const isOn = !!leds[t.plcAddr ?? t.id];
    ctx.fillStyle = isOn ? '#22c55e' : '#0f172a';
    ctx.fillRect(lx, ly, 14, 14);
    if (isOn) {
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 2;
      ctx.strokeRect(lx - 1, ly - 1, 16, 16);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px monospace';
    ctx.fillText(t.id.replace('I', ''), lx - 1, ly + 25);
  });

  // Live DQ LED bank (bottom right)
  const dqList = spec.terminals.filter(t => t.role === 'dq');
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(ledStartX - 6, 260, ledSpan + 12, 92);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('DQ (输出状态)', ledStartX, 278);

  dqList.forEach((t, idx) => {
    const col = idx % 8;
    const row = Math.floor(idx / 8);
    const lx = ledStartX + col * Math.min(34, ledSpan / Math.min(8, dqList.length));
    const ly = 296 + row * 30;
    const isOn = !!leds[t.plcAddr ?? t.id];
    ctx.fillStyle = isOn ? '#10d9a0' : '#0f172a';
    ctx.fillRect(lx, ly, 14, 14);
    if (isOn) {
      ctx.strokeStyle = '#6ee7b7';
      ctx.lineWidth = 2;
      ctx.strokeRect(lx - 1, ly - 1, 16, 16);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px monospace';
    ctx.fillText(t.id.replace('Q', ''), lx - 1, ly + 25);
  });

  // Terminal labels along top and bottom flaps
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  const topTerms = spec.terminals.filter(t => t.side === 'top');
  topTerms.forEach(t => {
    const px = ((t.rx + spec.widthMm / 2) / spec.widthMm) * W;
    ctx.fillText(t.id, px, 56);
  });
  const botTerms = spec.terminals.filter(t => t.side === 'bottom');
  botTerms.forEach(t => {
    const px = ((t.rx + spec.widthMm / 2) / spec.widthMm) * W;
    ctx.fillText(t.id, px, H - 36);
  });
}

function drawContactorFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, energized: boolean) {
  ctx.fillStyle = '#20262e';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  // Top terminal strip legend
  ctx.fillStyle = '#111827';
  ctx.fillRect(6, 6, W - 12, 68);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ['1L1', '3L2', '5L3', '13'].forEach((n, i) => {
    ctx.fillText(n, 28 + i * ((W - 56) / 3), 50);
  });

  // Green TeSys banner
  ctx.fillStyle = '#15803d';
  ctx.fillRect(10, 128, W - 20, 44);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TeSys', 18, 157);
  ctx.textAlign = 'right';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(spec.brand, W - 18, 157);

  // Tag & model
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(tag, 18, 108);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '15px monospace';
  ctx.fillText(spec.model, W - 18, 108);

  // Mechanical status indicator (pulls IN and glows green/orange when energized!)
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, W / 2 - 42, 198, 84, 96, 6);
  ctx.fill();
  ctx.fillStyle = energized ? '#22c55e' : '#475569';
  roundRect(ctx, W / 2 - 26, energized ? 216 : 230, 52, 52, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(energized ? '吸合' : '释放', W / 2, energized ? 248 : 262);

  // Coil markings A1 / A2
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('A1+', W - 12, 192);
  ctx.fillText('A2-', W - 12, H - 140);

  // DC24V label
  ctx.fillStyle = '#94a3b8';
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('24V DC COIL', W / 2, H - 102);

  // Bottom terminals
  ctx.fillStyle = '#111827';
  ctx.fillRect(6, H - 74, W - 12, 68);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 15px monospace';
  ['2T1', '4T2', '6T3', '14'].forEach((n, i) => {
    ctx.fillText(n, 28 + i * ((W - 56) / 3), H - 30);
  });
}

function drawThermalFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, tripped: boolean) {
  ctx.fillStyle = '#242b33';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(10, 62, W - 20, 38);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${tag} ${spec.model}`, 18, 88);

  // Current dial
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(W * 0.3, H * 0.5, 40, 0, Math.PI * 2);
  ctx.stroke();

  // Blue RESET & Red STOP/TEST buttons
  ctx.fillStyle = '#2563eb';
  roundRect(ctx, W * 0.54, H * 0.34, 48, 48, 6);
  ctx.fill();
  ctx.fillStyle = '#dc2626';
  roundRect(ctx, W * 0.74, H * 0.34, 48, 48, 6);
  ctx.fill();

  // Trip status banner
  ctx.fillStyle = tripped ? '#dc2626' : '#16a34a';
  roundRect(ctx, 16, H * 0.68, W - 32, 46, 6);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(tripped ? '⚠ 过载脱扣' : '正常 (95-96闭)', W / 2, H * 0.68 + 30);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('95NC    97NO', W / 2, 40);
  ctx.fillText('96NC    98NO', W / 2, H - 22);
}

function drawRelayFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, energized: boolean) {
  // Base socket
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, W, H);

  // Translucent relay body
  ctx.fillStyle = energized ? '#451a03' : '#26303d';
  roundRect(ctx, 10, 74, W - 20, H - 150, 8);
  ctx.fill();
  ctx.strokeStyle = energized ? '#f59e0b' : '#64748b';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Visible copper coil windings (inspired by EGCS video 2!)
  ctx.fillStyle = energized ? '#f59e0b' : '#b45309';
  roundRect(ctx, 24, 155, W - 48, 130, 5);
  ctx.fill();
  ctx.strokeStyle = energized ? '#fde68a' : '#78350f';
  ctx.lineWidth = 3;
  for (let y = 170; y < 275; y += 14) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(W - 28, y);
    ctx.stroke();
  }

  // Status LED indicator
  ctx.fillStyle = energized ? '#22c55e' : '#334155';
  ctx.beginPath();
  ctx.arc(W / 2, 114, 14, 0, Math.PI * 2);
  ctx.fill();

  // Tag plate
  ctx.fillStyle = '#f8fafc';
  roundRect(ctx, 14, 304, W - 28, 48, 4);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, 338);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('24V DC', W / 2, 378);

  // Terminal markings
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('11   14', W / 2, 46);
  ctx.fillText('A1   A2', W / 2, H - 28);
}

function drawTerminalStripFace(ctx: CanvasRenderingContext2D, W: number, H: number, _spec: ComponentSpec, tag: string) {
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 0, W, H);
  const count = 10;
  const colW = W / count;
  for (let i = 0; i < count; i++) {
    const x = i * colW;
    // Color-code 1-2 blue (24V), 3-4 light blue (0V), others grey
    ctx.fillStyle = i < 2 ? '#3b82f6' : i < 4 ? '#0284c7' : '#cbd5e1';
    ctx.fillRect(x + 2, 8, colW - 4, H - 16);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, 8, colW - 4, H - 16);

    // Top and bottom screw circles
    [H * 0.2, H * 0.8].forEach(cy => {
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(x + colW / 2, cy, Math.min(12, colW * 0.3), 0, Math.PI * 2);
      ctx.fill();
    });

    // Center white marker
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 5, H * 0.4, colW - 10, H * 0.2);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x + colW / 2, H * 0.54);
  }
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(tag, 10, 32);
}

function drawHmiFace(ctx: CanvasRenderingContext2D, W: number, H: number, _spec: ComponentSpec, _tag: string, state?: ComponentRuntimeState) {
  // Siemens KTP700 bezel
  ctx.fillStyle = '#64748b';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#475569';
  ctx.fillRect(10, 10, W - 20, H - 20);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(_spec.brand.toUpperCase(), 24, 38);
  ctx.textAlign = 'right';
  ctx.font = '16px sans-serif';
  ctx.fillText(_spec.series, W - 24, 38);

  // Inner LCD screen
  const sx = 28, sy = 52, sw = W - 56, sh = H - 116;
  ctx.fillStyle = '#0b1523';
  ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 3;
  ctx.strokeRect(sx, sy, sw, sh);

  const leds = state?.leds ?? {};
  const powered = !!state?.powered;
  if (!powered) {
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NO 24V POWER / 待机', W / 2, H / 2);
  } else {
    // Top HMI bar
    ctx.fillStyle = '#13263e';
    ctx.fillRect(sx, sy, sw, 42);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('电柜控制监控画面 · S7-1200', sx + 16, sy + 28);

    const isRun = !!leds['Q0.2'] || !!leds['Q0.0'];
    const isFault = !!leds['Q0.3'];
    ctx.fillStyle = isFault ? '#ef4444' : isRun ? '#22c55e' : '#f59e0b';
    ctx.textAlign = 'right';
    ctx.fillText(isFault ? '● 故障报警' : isRun ? '● 运行中' : '● 就绪待机', sx + sw - 16, sy + 28);

    // Status cards
    const cards = [
      { k: '主电机 KM1', v: leds['Q0.0'] ? '运行 ON' : '停止 OFF', c: leds['Q0.0'] ? '#22c55e' : '#64748b' },
      { k: '运行反馈 I0.5', v: leds['I0.5'] ? '正常 1' : '未到 0', c: leds['I0.5'] ? '#10d9a0' : '#f59e0b' },
      { k: '辅助继电器 KA1', v: leds['Q0.1'] ? '吸合 ON' : '断开 OFF', c: leds['Q0.1'] ? '#38bdf8' : '#64748b' },
      { k: '控制模式 I0.3', v: leds['I0.3'] ? '自动 AUTO' : '手动 MAN', c: '#a78bfa' },
    ];
    cards.forEach((c, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = sx + 18 + col * ((sw - 50) / 2 + 14);
      const cy = sy + 64 + row * 102;
      const cw = (sw - 50) / 2;
      ctx.fillStyle = '#112238';
      roundRect(ctx, cx, cy, cw, 86, 8);
      ctx.fill();
      ctx.strokeStyle = c.c;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(c.k, cx + 14, cy + 30);

      ctx.fillStyle = c.c;
      ctx.font = 'bold 24px monospace';
      ctx.fillText(c.v, cx + 14, cy + 66);
    });
  }

  // Bottom function keys F1..F8
  for (let i = 0; i < 8; i++) {
    const fx = 28 + i * ((W - 56) / 8);
    ctx.fillStyle = '#334155';
    roundRect(ctx, fx + 3, H - 52, (W - 56) / 8 - 6, 34, 4);
    ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`F${i + 1}`, fx + (W - 56) / 16, H - 30);
  }
}

function drawVfdFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, label?: string) {
  ctx.fillStyle = '#1d2430';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  // Top cooling vents
  ctx.fillStyle = '#0f172a';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(16, 12 + i * 9, W - 32, 4);
  }

  // Brand accent stripe
  ctx.fillStyle = spec.accentColor || '#f97316';
  ctx.fillRect(12, 74, W - 24, 28);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(spec.brand, 18, 94);
  ctx.textAlign = 'right';
  ctx.fillText(tag, W - 18, 94);

  // Red 7-segment LED frequency display
  ctx.fillStyle = '#090d14';
  roundRect(ctx, 18, 116, W - 36, 66, 6);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 34px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('50.00', W / 2, 160);

  // Keypad panel (RUN / STOP / dial)
  ctx.fillStyle = '#2b3647';
  roundRect(ctx, 18, 196, W - 36, 122, 6);
  ctx.fill();
  ctx.fillStyle = '#16a34a';
  roundRect(ctx, 28, 212, (W - 68) / 2, 34, 4);
  ctx.fill();
  ctx.fillStyle = '#dc2626';
  roundRect(ctx, W / 2 + 6, 212, (W - 68) / 2, 34, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('RUN', 28 + (W - 68) / 4, 234);
  ctx.fillText('STOP', W / 2 + 6 + (W - 68) / 4, 234);

  // Potentiometer dial
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(W / 2, 282, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Power & model badge
  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label || spec.model, W / 2, 358);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px monospace';
  ctx.fillText(`${spec.widthMm}×${spec.heightMm}mm`, W / 2, 384);

  // Bottom terminal cover
  ctx.fillStyle = '#111827';
  ctx.fillRect(10, H - 72, W - 20, 62);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('U   V   W   PE', W / 2, H - 34);
}

function drawServoFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, label?: string) {
  ctx.fillStyle = '#1a2230';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  // Top header
  ctx.fillStyle = '#4f46e5';
  ctx.fillRect(8, 12, W - 16, 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, 36);

  // LED Status display ("rdy")
  ctx.fillStyle = '#090d14';
  roundRect(ctx, 12, 62, W - 24, 54, 4);
  ctx.fill();
  ctx.fillStyle = '#22c55e';
  ctx.font = 'bold 26px monospace';
  ctx.fillText('rdy', W / 2, 98);

  // EtherCAT / CN1 / CN2 ports
  const portLabels = ['ECAT IN', 'ECAT OUT', 'CN1 IO', 'CN2 ENC'];
  portLabels.forEach((p, idx) => {
    const py = 136 + idx * 54;
    ctx.fillStyle = '#0f172a';
    roundRect(ctx, 14, py, W - 28, 40, 4);
    ctx.fill();
    ctx.strokeStyle = idx < 2 ? '#38bdf8' : '#64748b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(p, W / 2, py + 24);
  });

  // Model footer
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 13px monospace';
  ctx.fillText((label || spec.model).slice(0, 11), W / 2, H - 84);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px monospace';
  ctx.fillText('U / V / W', W / 2, H - 24);
}

function drawSsrFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, energized: boolean) {
  // Aluminum heatsink fins background
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#64748b';
  for (let x = 8; x < W - 8; x += 14) {
    ctx.fillRect(x, 0, 5, H);
  }
  // White SSR module mounted on top
  ctx.fillStyle = '#f1f5f9';
  roundRect(ctx, 14, 70, W - 28, H - 140, 8);
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#7e22ce';
  ctx.fillRect(18, 92, W - 36, 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${tag} SSR`, W / 2, 117);

  // Trigger LED
  ctx.fillStyle = energized ? '#ef4444' : '#cbd5e1';
  ctx.beginPath();
  ctx.arc(W / 2, 178, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(spec.model, W / 2, 238);
  ctx.fillStyle = '#475569';
  ctx.font = '13px monospace';
  ctx.fillText('3-32VDC → AC', W / 2, 268);
}

function drawPeBarFace(ctx: CanvasRenderingContext2D, W: number, H: number, tag: string) {
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#eab308';
  for (let x = 0; x < W; x += 48) {
    ctx.fillRect(x, 0, 20, H);
  }
  ctx.fillStyle = '#d97706';
  ctx.fillRect(18, H * 0.24, W - 36, H * 0.52);
  for (let i = 0; i < 8; i++) {
    const cx = 42 + i * ((W - 84) / 7);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, H / 2, 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${tag} 接地铜排`, W / 2, H * 0.6);
}

function drawGenericFace(ctx: CanvasRenderingContext2D, W: number, H: number, spec: ComponentSpec, tag: string, label?: string) {
  ctx.strokeStyle = spec.accentColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(tag, W / 2, H * 0.45);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '18px sans-serif';
  ctx.fillText(label || spec.model, W / 2, H * 0.65);
}

/** Crisp white wire-number ferrule texture (线号套管) */
export function createWireLabelTexture(text: string): THREE.CanvasTexture {
  const key = `ferrule:${text}`;
  const cached = textureCache.get(key);
  if (cached) return cached;
  const [c, ctx] = createCanvas(160, 48);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 160, 48);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 157, 45);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 9), 80, 25);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

/** Door nameplate legend below buttons/lamps */
export function createLegendPlateTexture(title: string, sub?: string): THREE.CanvasTexture {
  const key = `legend:${title}|${sub ?? ''}`;
  const cached = textureCache.get(key);
  if (cached) return cached;
  const [c, ctx] = createCanvas(256, 76);
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, 2, 2, 252, 72, 6);
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 128, sub ? 36 : 48);
  if (sub) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(sub, 128, 62);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}
