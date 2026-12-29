import {
  CabinetSizeRecommendation,
  escXml,
  getPlcProfile,
  getWireAmpacity,
  pickBreaker,
  PowerState,
  SystemSummary,
  WIRE_TABLE,
  WIRING_MODES,
} from './powerEngine';

export function buildWiringSchematicSvg(state: PowerState, sum: SystemSummary): string {
  const cfg = state.config;
  const plcProf = getPlcProfile(cfg.plcProfileId);
  if (sum.rows.length === 0) {
    return `<div style="padding:36px;text-align:center;color:#94a3b8;">请先在「① 配电选型与功率核算」中添加元器件，系统将自动绘制接线原理图。</div>`;
  }

  const acRows = sum.rows.filter(r => r.item.voltage !== 'DC24');
  const dcRows = sum.rows.filter(r => r.item.voltage === 'DC24');

  type ExpandedEntry =
    | { isEllipsis: true; label: string; sub: string }
    | { isEllipsis?: false; isVirtualPsu?: boolean; unitIdx: number | null; totalUnits: number; item: any; m: any };

  const expandedAc: ExpandedEntry[] = [];
  acRows.forEach(entry => {
    const { item, m } = entry;
    const isExpandable = m.qty > 1 && ['motor', 'servo', 'robot', 'vfd', 'heater', 'psu', 'custom'].includes(item.type);
    if (!isExpandable) {
      expandedAc.push({ ...entry, unitIdx: null, totalUnits: m.qty });
    } else if (m.qty <= 6) {
      for (let k = 1; k <= m.qty; k++) expandedAc.push({ ...entry, unitIdx: k, totalUnits: m.qty });
    } else {
      expandedAc.push({ ...entry, unitIdx: 1, totalUnits: m.qty });
      expandedAc.push({ ...entry, unitIdx: 2, totalUnits: m.qty });
      expandedAc.push({ isEllipsis: true, label: `… 同构独立回路 共${m.qty}套`, sub: '每套均为1空开+1控+1负载' });
      expandedAc.push({ ...entry, unitIdx: m.qty, totalUnits: m.qty });
    }
  });

  if (dcRows.length > 0 && sum.psuRatedW === 0) {
    expandedAc.push({
      isVirtualPsu: true,
      unitIdx: null,
      totalUnits: 1,
      item: { name: 'DC24V开关电源(推荐)', voltage: '1P220', phase: 'L1', qty: 1, val: sum.recommendedPsuW, unit: 'W', type: 'psu' },
      m: {
        wm: WIRING_MODES.breaker_only,
        breaker: pickBreaker(sum.recommendedPsuW / 0.88 / (220 * 0.8), 'control', '1P220', 'breaker_only'),
        wire: { size: 1.5 },
      },
    });
  }

  const colW = 178;
  const cols = Math.max(expandedAc.length, dcRows.length, 4);
  const W = Math.max(960, cols * colW + 100);
  const hasDC = dcRows.length > 0;
  const H = hasDC ? 630 : 455;

  let svg = `<svg id="svg-wiring" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="background:#ffffff;font-family:'Microsoft YaHei',sans-serif;border-radius:6px;">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>`;

  svg += `<text x="20" y="26" font-size="15" font-weight="700" fill="#0f172a">${escXml(cfg.projectName)} — 电气主回路与控制接线示意图 (1拖1展开)</text>`;
  svg += `<text x="20" y="44" font-size="11.5" fill="#64748b">进线: ${cfg.supply === '3P380' ? '三相五线 380V' : '单相三线 220V'} | 主控PLC: ${escXml(plcProf.brandZh)} ${escXml(plcProf.model)} | 总开关: ${escXml(sum.mainBreakerLabel)} | 主进线: ${escXml(sum.mainCableSpec)}</text>`;

  const busY = 128;
  svg += `<rect x="20" y="60" width="175" height="44" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>`;
  svg += `<text x="107" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">${cfg.supply === '3P380' ? '厂区三相进线 380V' : '厂区单相进线 220V'}</text>`;
  svg += `<text x="107" y="96" text-anchor="middle" font-size="10.5" fill="#475569">${escXml(sum.mainCableSpec)}</text>`;
  svg += `<line x1="195" y1="82" x2="242" y2="82" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arr)"/>`;

  svg += `<rect x="246" y="58" width="190" height="48" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>`;
  svg += `<text x="341" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">QF0 总断路器</text>`;
  svg += `<text x="341" y="96" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#92400e">${escXml(sum.mainBreakerLabel)}</text>`;
  svg += `<line x1="341" y1="106" x2="341" y2="${busY}" stroke="#0f172a" stroke-width="2.5"/>`;

  const busEnd = W - 26;
  const busLines =
    cfg.supply === '3P380'
      ? [
          { y: busY, color: '#d97706', lbl: 'L1', dash: '' },
          { y: busY + 10, color: '#059669', lbl: 'L2', dash: '' },
          { y: busY + 20, color: '#dc2626', lbl: 'L3', dash: '' },
          { y: busY + 30, color: '#0284c7', lbl: 'N', dash: '' },
          { y: busY + 40, color: '#16a34a', lbl: 'PE', dash: '6,3' },
        ]
      : [
          { y: busY, color: '#d97706', lbl: 'L', dash: '' },
          { y: busY + 14, color: '#0284c7', lbl: 'N', dash: '' },
          { y: busY + 28, color: '#16a34a', lbl: 'PE', dash: '6,3' },
        ];
  busLines.forEach(l => {
    svg += `<line x1="46" y1="${l.y}" x2="${busEnd}" y2="${l.y}" stroke="${l.color}" stroke-width="2.2" ${l.dash ? `stroke-dasharray="${l.dash}"` : ''}/>`;
    svg += `<text x="22" y="${l.y + 4}" font-size="10.5" font-weight="700" font-family="monospace" fill="${l.color}">${l.lbl}</text>`;
  });

  const busBottom = cfg.supply === '3P380' ? busY + 40 : busY + 28;
  let psuX: number | null = null;
  let psuBottomY: number | null = null;
  let qfSeq = 0;

  expandedAc.forEach((entry, i) => {
    const cx = 118 + i * colW;
    if (entry.isEllipsis) {
      svg += `<rect x="${cx - 72}" y="${busBottom + 95}" width="144" height="60" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="5,3"/>`;
      svg += `<text x="${cx}" y="${busBottom + 120}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${escXml(entry.label)}</text>`;
      svg += `<text x="${cx}" y="${busBottom + 140}" text-anchor="middle" font-size="9.5" fill="#64748b">${escXml(entry.sub)}</text>`;
      return;
    }

    qfSeq++;
    const { item, m, isVirtualPsu, unitIdx } = entry;
    const tapColor = item.voltage === '3P380' ? '#334155' : item.phase === 'L2' ? '#059669' : item.phase === 'L3' ? '#dc2626' : '#d97706';
    const tapY = item.voltage === '3P380' ? busY + 10 : cfg.supply === '1P220' ? busY : item.phase === 'L2' ? busY + 10 : item.phase === 'L3' ? busY + 20 : busY;
    const inWireLbl = item.voltage === '3P380' ? `L1/L2/L3 ${m.wire.size}mm²` : `${cfg.supply === '1P220' ? 'L/N' : item.phase + '/N'} ${m.wire.size}mm²`;

    svg += `<circle cx="${cx}" cy="${tapY}" r="4" fill="${tapColor}"/>`;
    svg += `<line x1="${cx}" y1="${tapY}" x2="${cx}" y2="${busBottom + 32}" stroke="${tapColor}" stroke-width="2"/>`;
    svg += `<text x="${cx + 5}" y="${busBottom + 20}" font-size="9.5" font-family="monospace" fill="#475569">${inWireLbl}</text>`;

    let y = busBottom + 32;
    const boxW = 152;
    const suffix = unitIdx ? ` #${unitIdx}` : '';

    if (m.breaker) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="34" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>`;
      svg += `<text x="${cx}" y="${y + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">QF${qfSeq} ${escXml(m.breaker.label)}</text>`;
      svg += `<text x="${cx}" y="${y + 28}" text-anchor="middle" font-size="9.5" fill="#64748b">独立支路空开 · ${m.wire.size}mm²</text>`;
      y += 34;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + 16}" stroke="#475569" stroke-width="1.6"/>`;
      y += 16;
    }

    if (m.contactor) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="30" rx="5" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>`;
      svg += `<text x="${cx}" y="${y + 13}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">${escXml(m.contactor.label)}${suffix}</text>`;
      svg += `<text x="${cx}" y="${y + 25}" text-anchor="middle" font-size="9.5" fill="#64748b">线圈 ${cfg.coil}</text>`;
      y += 30;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + 16}" stroke="#475569" stroke-width="1.6"/>`;
      y += 16;
    }

    if (m.thermalRelay) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="26" rx="5" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>`;
      svg += `<text x="${cx}" y="${y + 17}" text-anchor="middle" font-size="10" font-weight="700" fill="#a16207">${escXml(m.thermalRelay.label)}</text>`;
      y += 26;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + 18}" stroke="#475569" stroke-width="1.6"/>`;
      y += 18;
    }

    if (m.ssr) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="28" rx="5" fill="#fdf4ff" stroke="#a21caf" stroke-width="1.3"/>`;
      svg += `<text x="${cx}" y="${y + 18}" text-anchor="middle" font-size="10" font-weight="700" fill="#86198f">${escXml(m.ssr.label)}</text>`;
      y += 28;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + 18}" stroke="#475569" stroke-width="1.6"/>`;
      y += 18;
    }

    const isVfd = m.wm.hasVFD || item.type === 'vfd';
    const isServo = m.wm.hasServo || item.type === 'servo';
    if (isVfd) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="36" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>`;
      svg += `<text x="${cx}" y="${y + 15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">变频器 VFD${suffix}</text>`;
      svg += `<text x="${cx}" y="${y + 29}" text-anchor="middle" font-size="9.2" fill="#475569">${item.voltage === '3P380' ? '进:380V 3P' : '进:220V单相'} ${item.val}${item.unit}</text>`;
      y += 36;
      svg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + 34}" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>`;
      const outTxt = item.voltage === '3P380' ? 'U/V/W+PE (三相380V)' : 'U/V/W+PE (三相220V Δ)';
      svg += `<rect x="${cx - 62}" y="${y + 7}" width="124" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7"/>`;
      svg += `<text x="${cx}" y="${y + 18}" text-anchor="middle" font-size="8.8" font-family="monospace" font-weight="700" fill="#047857">${outTxt}</text>`;
      y += 34;
    }
    if (isServo) {
      svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="36" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>`;
      svg += `<text x="${cx}" y="${y + 15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4338ca">伺服驱动器 SRV${suffix}</text>`;
      svg += `<text x="${cx}" y="${y + 29}" text-anchor="middle" font-size="9.2" fill="#475569">${item.voltage === '3P380' ? '进:380V 3P' : '进:220V 1P'} · ${item.val}${item.unit}</text>`;
      y += 36;
      svg += `<line x1="${cx - 10}" y1="${y}" x2="${cx - 10}" y2="${y + 36}" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>`;
      svg += `<line x1="${cx + 16}" y1="${y}" x2="${cx + 16}" y2="${y + 36}" stroke="#6366f1" stroke-width="1.4" stroke-dasharray="3,2"/>`;
      const outTxt = item.voltage === '3P380' ? 'U/V/W(380V)+编码器' : 'U/V/W(三相220V)+编码器';
      svg += `<rect x="${cx - 66}" y="${y + 8}" width="132" height="16" rx="3" fill="#ecfdf5" stroke="#6ee7b7"/>`;
      svg += `<text x="${cx}" y="${y + 19}" text-anchor="middle" font-size="8.6" font-family="monospace" font-weight="700" fill="#047857">${outTxt}</text>`;
      y += 36;
    }

    const isPsu = item.type === 'psu' || isVirtualPsu;
    const shortName = (item.name.length > 10 ? item.name.slice(0, 10) + '…' : item.name) + suffix;
    svg += `<rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="44" rx="7" fill="${isPsu ? '#ecfeff' : '#f8fafc'}" stroke="${isPsu ? '#0891b2' : '#334155'}" stroke-width="1.6"/>`;
    svg += `<text x="${cx}" y="${y + 18}" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f172a">${escXml(shortName)}</text>`;
    svg += `<text x="${cx}" y="${y + 34}" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${item.val}${item.unit} | ${m.wire.size}mm²</text>`;

    if (isPsu && psuX === null) {
      psuX = cx;
      psuBottomY = y + 44;
    }
  });

  if (hasDC) {
    const dcBusY = 468;
    const startX = psuX || 118;
    if (psuBottomY) {
      svg += `<line x1="${startX}" y1="${psuBottomY}" x2="${startX}" y2="${dcBusY}" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arr)"/>`;
    }
    svg += `<line x1="56" y1="${dcBusY}" x2="${W - 26}" y2="${dcBusY}" stroke="#4f46e5" stroke-width="2.5"/>`;
    svg += `<line x1="56" y1="${dcBusY + 10}" x2="${W - 26}" y2="${dcBusY + 10}" stroke="#64748b" stroke-width="2" stroke-dasharray="5,3"/>`;
    svg += `<text x="16" y="${dcBusY + 4}" font-size="10.5" font-weight="700" font-family="monospace" fill="#4f46e5">+24V</text>`;
    svg += `<text x="20" y="${dcBusY + 14}" font-size="10.5" font-weight="700" font-family="monospace" fill="#64748b">0V</text>`;

    const dcStep = Math.min(185, (W - 100) / Math.max(dcRows.length, 1));
    dcRows.forEach(({ item, m }, idx) => {
      const dx = 118 + idx * dcStep;
      svg += `<circle cx="${dx}" cy="${dcBusY}" r="3.5" fill="#4f46e5"/>`;
      svg += `<line x1="${dx}" y1="${dcBusY}" x2="${dx}" y2="${dcBusY + 32}" stroke="#4f46e5" stroke-width="1.6"/>`;
      const tag = m.kaRelay ? `PLC DO → KA×${m.qty}` : m.breaker ? `DC空开 ${m.breaker.rating}A` : '端子排分线 X2';
      svg += `<rect x="${dx - 66}" y="${dcBusY + 32}" width="132" height="24" rx="4" fill="#eef2ff" stroke="#6366f1" stroke-width="1.2"/>`;
      svg += `<text x="${dx}" y="${dcBusY + 48}" text-anchor="middle" font-size="9.8" font-weight="700" fill="#4338ca">${escXml(tag)}</text>`;
      svg += `<line x1="${dx}" y1="${dcBusY + 56}" x2="${dx}" y2="${dcBusY + 72}" stroke="#4f46e5" stroke-width="1.5"/>`;
      const sn = item.name.length > 10 ? item.name.slice(0, 10) + '…' : item.name;
      svg += `<rect x="${dx - 70}" y="${dcBusY + 72}" width="140" height="46" rx="6" fill="#f8fafc" stroke="#4f46e5" stroke-width="1.4"/>`;
      svg += `<text x="${dx}" y="${dcBusY + 91}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${escXml(sn)}</text>`;
      svg += `<text x="${dx}" y="${dcBusY + 107}" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${item.qty}个 · ${m.totalCurrentA.toFixed(2)}A · ${m.wire.size}mm²</text>`;
    });
  }

  svg += `</svg>`;
  return svg;
}

export function buildRealDimensionLayoutSvg(
  state: PowerState,
  sum: SystemSummary,
  cabRec: CabinetSizeRecommendation
): string {
  const plcProf = getPlcProfile(state.config.plcProfileId);
  const W = 980;
  const H = 610;
  const vfds = sum.rows.filter(r => r.m.wm.hasVFD || r.item.type === 'vfd');
  const servos = sum.rows.filter(r => r.m.wm.hasServo || r.item.type === 'servo');
  const kms = sum.rows.filter(r => r.m.contactor || r.item.type === 'contactor');
  const relays = sum.rows.filter(r => r.item.type === 'relay');
  const psus = sum.rows.filter(r => r.item.type === 'psu');
  const branchBreakerCount = sum.rows.filter(r => r.m.breaker).reduce((s, r) => s + (r.item.voltage === 'DC24' ? 1 : r.m.qty), 0);

  let svg = `<svg id="svg-layout" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="background:#ffffff;font-family:'Microsoft YaHei',sans-serif;border-radius:6px;">`;
  // Outer dimension annotations
  svg += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">◄———— 推荐购买外柜宽 ${cabRec.outerW} mm · 内安装底板宽 ${cabRec.plateW} mm ————►</text>`;
  svg += `<rect x="46" y="30" width="${W - 92}" height="${H - 56}" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>`;
  svg += `<rect x="60" y="44" width="${W - 120}" height="${H - 84}" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>`;
  svg += `<text x="74" y="65" font-size="13" font-weight="700" fill="#0f172a">真实尺寸安装底板布局 (${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD}mm ${cabRec.mountStyleZh} · 散热 ${cabRec.heatLoadW}W)</text>`;
  svg += `<text x="${W - 74}" y="65" text-anchor="end" font-size="11" fill="#64748b">内板 ${cabRec.plateW}×${cabRec.plateH}mm · 占用率 ${cabRec.utilizationPct}%</text>`;

  const drawDuct = (x: number, y: number, w: number, h: number, lbl: string) => {
    svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>`;
    if (lbl) svg += `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="9.5" fill="#475569">${lbl}</text>`;
  };
  drawDuct(496, 94, 18, 336, '');
  drawDuct(72, 76, W - 144, 18, '顶部主行线槽 (40×60mm)');
  drawDuct(72, 200, W - 144, 18, '中上横行线槽 (强电与控制分槽)');
  drawDuct(72, 430, W - 144, 20, '底部主横行线槽 (60×80mm)');

  // Row 1
  svg += `<rect x="80" y="102" width="125" height="88" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>`;
  svg += `<text x="142" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">QF0 主断路器</text>`;
  svg += `<text x="142" y="149" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#92400e">${escXml(sum.mainBreakerLabel)}</text>`;
  svg += `<text x="142" y="170" text-anchor="middle" font-size="9.5" fill="#78716c">${escXml(sum.mainCableSpec)}</text>`;

  svg += `<rect x="218" y="102" width="268" height="88" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>`;
  svg += `<text x="352" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">支路断路器排 (共 ${Math.max(1, branchBreakerCount)} 台)</text>`;
  svg += `<text x="352" y="154" text-anchor="middle" font-size="10" fill="#64748b">3P / 2P / 1P DIN35 导轨安装</text>`;

  const psuLabel = psus.length > 0 ? `${sum.psuRatedW}W DC24V` : `推荐 ≥${Math.max(120, sum.recommendedPsuW)}W`;
  svg += `<rect x="526" y="102" width="148" height="88" rx="5" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>`;
  svg += `<text x="600" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e7490">DC24V 开关电源</text>`;
  svg += `<text x="600" y="152" text-anchor="middle" font-size="11" font-family="monospace" fill="#155e75">${psuLabel}</text>`;

  svg += `<rect x="686" y="102" width="214" height="88" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>`;
  svg += `<text x="793" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">${escXml(plcProf.brandZh)} PLC 区</text>`;
  svg += `<text x="793" y="148" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#4338ca">${escXml(plcProf.model)}</text>`;
  svg += `<text x="793" y="168" text-anchor="middle" font-size="9.5" fill="#64748b">${plcProf.widthMm}×${plcProf.heightMm}×${plcProf.depthMm}mm</text>`;

  // Row 2 Left: Drives
  svg += `<rect x="80" y="228" width="406" height="192" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2"/>`;
  svg += `<text x="92" y="248" font-size="11.5" font-weight="700" fill="#1d4ed8">动力驱动区 (变频器/伺服/SSR · 上下预留≥100mm散热)</text>`;
  const driveUnits: Array<{ t: string; p: string; c: string; s: string }> = [];
  vfds.forEach(r => { for (let k = 0; k < Math.min(r.m.qty, 4); k++) driveUnits.push({ t: '变频器', p: `${r.item.val}${r.item.unit}`, c: '#dbeafe', s: '#2563eb' }); });
  servos.forEach(r => { for (let k = 0; k < Math.min(r.m.qty, 4); k++) driveUnits.push({ t: '伺服', p: `${r.item.val}${r.item.unit}`, c: '#e0e7ff', s: '#4f46e5' }); });
  if (driveUnits.length === 0) {
    svg += `<text x="283" y="330" text-anchor="middle" font-size="12" fill="#64748b">（当前无变频/伺服，可作扩展空间）</text>`;
  } else {
    const show = driveUnits.slice(0, 6);
    const dw = Math.min(58, 376 / show.length - 8);
    show.forEach((d, idx) => {
      const dx = 94 + idx * (dw + 8);
      svg += `<rect x="${dx}" y="268" width="${dw}" height="130" rx="4" fill="${d.c}" stroke="${d.s}" stroke-width="1.5"/>`;
      svg += `<text x="${dx + dw / 2}" y="320" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${d.t}</text>`;
      svg += `<text x="${dx + dw / 2}" y="340" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">${d.p}</text>`;
    });
  }

  // Row 2 Right: KM + KA
  const kmCount = Math.max(1, kms.reduce((s, r) => s + r.m.qty, 0));
  const kaCount = Math.max(1, relays.reduce((s, r) => s + r.m.qty, 0));
  svg += `<rect x="526" y="228" width="374" height="90" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>`;
  svg += `<text x="538" y="250" font-size="11.5" font-weight="700" fill="#15803d">交流接触器 KM & 热继 FR 区 (共 ${kmCount} 台)</text>`;
  svg += `<rect x="526" y="330" width="374" height="90" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>`;
  svg += `<text x="538" y="352" font-size="11.5" font-weight="700" fill="#a16207">中间继电器排 KA (共 ${kaCount} 组 · 线圈 ${state.config.coil})</text>`;

  // Row 3 Bottom: X1 + PE + X2
  svg += `<rect x="80" y="462" width="340" height="84" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>`;
  svg += `<text x="250" y="494" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">X1 强电动力出线端子排</text>`;
  svg += `<text x="250" y="518" text-anchor="middle" font-size="10" fill="#64748b">U/V/W 动力电缆出口</text>`;

  svg += `<rect x="432" y="462" width="110" height="84" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>`;
  svg += `<text x="487" y="498" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">PE 接地铜排</text>`;

  svg += `<rect x="554" y="462" width="346" height="84" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>`;
  svg += `<text x="727" y="494" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">X2 24V 控制与传感器端子排</text>`;
  svg += `<text x="727" y="518" text-anchor="middle" font-size="10" fill="#4338ca">+24V / 0V / 光电 / 磁开 / 电磁阀</text>`;

  // Vertical height dimension
  svg += `<text x="22" y="${H / 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1" transform="rotate(-90 22 ${H / 2})">外柜高 ${cabRec.outerH} mm · 内板高 ${cabRec.plateH} mm</text>`;
  svg += `</svg>`;
  return svg;
}

export function buildAmpacityChartSvg(state: PowerState, hlSize: number): string {
  const cfg = state.config;
  const data = WIRE_TABLE.map(r => ({
    s: r.s,
    iz2: getWireAmpacity(r, 2, cfg).iz,
    iz3: getWireAmpacity(r, 3, cfg).iz,
  }));
  const W = 960, H = 220, padL = 48, padR = 16, padT = 22, padB = 36;
  const maxI = Math.max(...data.map(d => d.iz2), 100);
  const gw = (W - padL - padR) / data.length;
  const yS = (v: number) => padT + (H - padT - padB) * (1 - v / (maxI * 1.12));

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const val = ((maxI * 1.12) / 4) * i;
    const y = yS(val);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#253650" stroke-dasharray="3,3"/>`;
    grid += `<text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="10" fill="#94a3b8" font-family="monospace">${Math.round(val)}A</text>`;
  }
  let bars = '';
  data.forEach((d, i) => {
    const x = padL + i * gw + 4;
    const bw = Math.max(6, (gw - 10) / 2);
    const base = H - padB;
    bars += `<rect x="${x}" y="${yS(d.iz2)}" width="${bw}" height="${Math.max(1, base - yS(d.iz2))}" rx="2" fill="${hlSize === d.s ? '#38bdf8' : '#0284c7'}"><title>${d.s}mm² (2芯): ${d.iz2.toFixed(1)}A</title></rect>`;
    bars += `<rect x="${x + bw + 2}" y="${yS(d.iz3)}" width="${bw}" height="${Math.max(1, base - yS(d.iz3))}" rx="2" fill="${hlSize === d.s ? '#34d399' : '#059669'}"><title>${d.s}mm² (3芯): ${d.iz3.toFixed(1)}A</title></rect>`;
    bars += `<text x="${x + bw}" y="${base + 14}" text-anchor="middle" font-size="10" fill="#cbd5e1" font-family="monospace">${d.s}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:620px;height:auto;display:block;">${grid}<line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#475569"/>${bars}<rect x="${W - 265}" y="3" width="11" height="9" rx="2" fill="#0284c7"/><text x="${W - 250}" y="11" font-size="10.5" fill="#cbd5e1">2芯修正载流(220V/24V)</text><rect x="${W - 120}" y="3" width="11" height="9" rx="2" fill="#059669"/><text x="${W - 105}" y="11" font-size="10.5" fill="#cbd5e1">3芯修正载流(380V)</text></svg>`;
}

export function downloadSvgElement(svgId: string, filename: string, asPng: boolean) {
  const svgEl = document.getElementById(svgId) as SVGSVGElement | null;
  if (!svgEl) return;
  const source = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(svgEl);
  const trigger = (blob: Blob, name: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 500);
  };
  if (!asPng) {
    trigger(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }), `${filename}.svg`);
    return;
  }
  const img = new Image();
  const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  img.onload = () => {
    const canvas = document.createElement('canvas');
    const vb = svgEl.viewBox.baseVal;
    canvas.width = (vb.width || 1000) * 2;
    canvas.height = (vb.height || 600) * 2;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.scale(2, 2);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    canvas.toBlob(b => {
      if (b) trigger(b, `${filename}.png`);
    }, 'image/png');
  };
  img.src = url;
}
