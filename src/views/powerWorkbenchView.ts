import {
  CabinetSizeRecommendation,
  DEVICE_CATALOG,
  escXml,
  getDeratingFactor,
  getPlcProfile,
  PLC_PROFILES,
  POWER_TEMPLATES,
  PowerState,
  SystemSummary,
  VoltageType,
  WIRING_MODES,
} from '../power/powerEngine';

export interface Sync3DPreferences {
  autoWire: boolean;
  loadSampleProgram: boolean;
  includeDoorControls: boolean;
}

export interface PowerViewCallbacks {
  onStateChange: () => void;
  onSyncTo3D: (switchTo3D: boolean, prefs: Sync3DPreferences) => void;
  onApplyTemplate: (templateKey: string) => void;
  onAutoBalance: () => void;
  onClearAll: () => void;
  onAddCircuit: (item: {
    type: string;
    name: string;
    voltage: VoltageType;
    wiring: string;
    val: number;
    unit: 'kW' | 'W' | 'A';
    qty: number;
    len: number;
  }) => void;
  onEditCircuit: (id: number, field: string, value: string) => void;
  onDeleteCircuit: (id: number) => void;
  onDuplicateCircuit: (id: number) => void;
}

export class PowerWorkbenchView {
  private builderType = 'motor';
  private builderVoltage: VoltageType = '3P380';
  private builderWiring = 'vfd_ctrl';
  private builderName = DEVICE_CATALOG.motor.defaultName;
  private builderVal = DEVICE_CATALOG.motor.defaultVal;
  private builderUnit: 'kW' | 'W' | 'A' = 'kW';
  private builderQty = 1;
  private builderLen = 12;

  public syncPrefs: Sync3DPreferences = {
    autoWire: true,
    loadSampleProgram: false, // Default: pure hardware wiring mode without occupying PLC with demo program!
    includeDoorControls: true,
  };

  public render(
    host: HTMLElement,
    state: PowerState,
    sum: SystemSummary,
    cabRec: CabinetSizeRecommendation,
    cb: PowerViewCallbacks
  ) {
    const cfg = state.config;
    const plcProf = getPlcProfile(cfg.plcProfileId);
    const df = getDeratingFactor(cfg);
    const cat = DEVICE_CATALOG[this.builderType] || DEVICE_CATALOG.motor;
    const wm = WIRING_MODES[this.builderWiring] || WIRING_MODES.breaker_only;

    const kits = Object.entries(DEVICE_CATALOG).filter(([, v]) => v.group === 'kit');
    const singles = Object.entries(DEVICE_CATALOG).filter(([, v]) => v.group !== 'kit');

    const maxPhase = Math.max(sum.phaseA.L1, sum.phaseA.L2, sum.phaseA.L3, 1);
    const vNames: Record<VoltageType, string> = {
      '3P380': '三相 380V 进线',
      '1P220': '单相 220V 进线',
      DC24: '直流 24V 供电',
    };

    host.innerHTML = `
      <div class="pw-container">
        <!-- 5-Card KPI Strip including REAL Purchasable Cabinet Size! -->
        <div class="pw-kpi-grid">
          <div class="pw-kpi" style="--kpi-bar:#0ea5e9;">
            <div class="pw-kpi-top">
              <span>总计算功率 / 装机功率</span>
              <span class="badge on">${cfg.supply === '3P380' ? '380V 三相五线' : '220V 单相三线'}</span>
            </div>
            <div class="pw-kpi-val">${sum.acDemandKw.toFixed(2)} kW</div>
            <div class="pw-kpi-sub">装机 ${sum.acInstalledKw.toFixed(2)} kW · 视在 ${sum.totalKva.toFixed(2)} kVA · cosφ ${sum.avgPf.toFixed(2)}</div>
          </div>

          <div class="pw-kpi" style="--kpi-bar:#f59e0b;">
            <div class="pw-kpi-top">
              <span>推荐总断路器 (QF0)</span>
              <span class="badge warn">${sum.mainFrame}</span>
            </div>
            <div class="pw-kpi-val">${escXml(sum.mainBreakerLabel)}</div>
            <div class="pw-kpi-sub">设计电流 ${sum.designCurrentA.toFixed(1)} A (含 ${cfg.margin}% 裕量)</div>
          </div>

          <div class="pw-kpi" style="--kpi-bar:#10d9a0;">
            <div class="pw-kpi-top">
              <span>推荐主进线电缆</span>
              <span class="badge ${sum.mainWire && sum.mainWire.vd <= cfg.vdLimit ? 'on' : 'err'}">压降 ${sum.mainWire ? sum.mainWire.vd.toFixed(2) : '--'}%</span>
            </div>
            <div class="pw-kpi-val" style="font-size:17px;">${escXml(sum.mainCableSpec)}</div>
            <div class="pw-kpi-sub">修正载流 ${sum.mainWire ? sum.mainWire.iz.toFixed(1) : '--'} A · 24V总负载 ${sum.dcInstalledW.toFixed(0)}W (${sum.dcCurrentA.toFixed(1)}A)</div>
          </div>

          <div class="pw-kpi pw-kpi-highlight" style="--kpi-bar:#a855f7;">
            <div class="pw-kpi-top">
              <span>🗄️ 推荐购买电控柜实际尺寸</span>
              <span class="badge on">${cabRec.mountStyleZh}</span>
            </div>
            <div class="pw-kpi-val" style="color:#38bdf8;">${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD} mm</div>
            <div class="pw-kpi-sub">
              <span>内底板 <b>${cabRec.plateW}×${cabRec.plateH} mm</b> · 占用 ${cabRec.utilizationPct}% · 发热 ${cabRec.heatLoadW}W</span>
            </div>
            <div class="row" style="margin-top:6px;gap:8px;flex-wrap:wrap;font-size:11px;color:#cbd5e1;">
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="pref-autowire" ${this.syncPrefs.autoWire ? 'checked' : ''} /> 自动布线</label>
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="pref-door" ${this.syncPrefs.includeDoorControls ? 'checked' : ''} /> 含柜门按钮</label>
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;" title="不勾选则按你选的器件纯硬件接线，无示例程序占用"><input type="checkbox" id="pref-sample-prog" ${this.syncPrefs.loadSampleProgram ? 'checked' : ''} /> 附带示例程序</label>
            </div>
            <button class="btn primary sm" id="pw-sync-3d-kpi" style="margin-top:6px;width:100%;">🚀 按此尺寸生成 3D 电控柜 →</button>
          </div>
        </div>

        <!-- Global Supply + Multi-Brand PLC + Templates -->
        <div class="section-card">
          <div class="section-title">
            <span>⚙️ 一、进电制式、PLC 品牌型号与柜内环境参数</span>
            <div class="row">
              <input class="input" id="pw-proj-name" value="${escXml(cfg.projectName)}" style="width:220px;" placeholder="工程名称" />
              <select class="select" id="pw-tpl-select" style="width:270px;border-color:#0ea5e9;">
                <option value="">-- 一键载入典型多品牌电控柜案例 --</option>
                ${Object.entries(POWER_TEMPLATES)
                  .map(([k, v]) => `<option value="${k}">${escXml(v.projectName)}</option>`)
                  .join('')}
              </select>
            </div>
          </div>

          <div class="pw-cfg-grid">
            <div class="field">
              <label>总进电制式</label>
              <select class="select" id="pw-supply">
                <option value="3P380" ${cfg.supply === '3P380' ? 'selected' : ''}>三相五线 380V (L1/L2/L3+N+PE)</option>
                <option value="1P220" ${cfg.supply === '1P220' ? 'selected' : ''}>单相三线 220V (L+N+PE)</option>
              </select>
            </div>
            <div class="field" style="grid-column: span 2;">
              <label>主控 PLC 品牌与型号 (西门子 / 三菱 / 汇川 · 3D外观与寻址同步)</label>
              <select class="select" id="pw-plc-profile" style="border-color:#10d9a0;">
                ${PLC_PROFILES.map(
                  p => `<option value="${p.id}" ${p.id === cfg.plcProfileId ? 'selected' : ''}>[${p.brandZh}] ${p.model} — ${p.nameZh} (${p.widthMm}×${p.heightMm}mm)</option>`
                ).join('')}
              </select>
            </div>
            <div class="field">
              <label>控制线圈电压</label>
              <select class="select" id="pw-coil">
                <option value="DC24" ${cfg.coil === 'DC24' ? 'selected' : ''}>DC 24V (推荐)</option>
                <option value="AC220" ${cfg.coil === 'AC220' ? 'selected' : ''}>AC 220V</option>
              </select>
            </div>
            <div class="field">
              <label>绝缘与敷设方式</label>
              <div class="row">
                <select class="select" id="pw-ins">
                  <option value="PVC" ${cfg.insulation === 'PVC' ? 'selected' : ''}>PVC 70°C</option>
                  <option value="XLPE" ${cfg.insulation === 'XLPE' ? 'selected' : ''}>XLPE 90°C</option>
                </select>
                <select class="select" id="pw-method">
                  <option value="B1" ${cfg.method === 'B1' ? 'selected' : ''}>B1 线槽</option>
                  <option value="C" ${cfg.method === 'C' ? 'selected' : ''}>C 桥架</option>
                  <option value="E" ${cfg.method === 'E' ? 'selected' : ''}>E 明敷</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>柜温 / 并列系数 Kg</label>
              <div class="row">
                <select class="select" id="pw-temp">
                  ${[25, 30, 35, 40, 45, 50].map(t => `<option value="${t}" ${cfg.temp === t ? 'selected' : ''}>${t}°C</option>`).join('')}
                </select>
                <select class="select" id="pw-kg">
                  ${[1.0, 0.8, 0.7, 0.65, 0.57].map(k => `<option value="${k.toFixed(2)}" ${Math.abs(cfg.grouping - k) < 0.01 ? 'selected' : ''}>Kg ${k.toFixed(2)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="field">
              <label>进线长(m) / 压降限值</label>
              <div class="row">
                <input class="input" type="number" id="pw-main-len" value="${cfg.mainLen}" min="1" max="500" />
                <select class="select" id="pw-vd">
                  <option value="3" ${cfg.vdLimit === 3 ? 'selected' : ''}>≤3%</option>
                  <option value="5" ${cfg.vdLimit === 5 ? 'selected' : ''}>≤5%</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>裕量(%) / Kx模式</label>
              <div class="row">
                <input class="input" type="number" id="pw-margin" value="${cfg.margin}" min="0" max="50" step="5" />
                <select class="select" id="pw-kx">
                  <option value="item" ${cfg.kxMode === 'item' ? 'selected' : ''}>按项Kx</option>
                  <option value="full" ${cfg.kxMode === 'full' ? 'selected' : ''}>100%满载</option>
                  <option value="global08" ${cfg.kxMode === 'global08' ? 'selected' : ''}>统一0.8</option>
                </select>
              </div>
            </div>
          </div>
          <div class="section-sub" style="margin:8px 0 0;color:#7dd3fc;">
            🤖 当前主控：<b>${escXml(plcProf.brandZh)} ${escXml(plcProf.model)}</b>（配套门板 HMI：${escXml(plcProf.hmiNameZh)}）· ${escXml(plcProf.importHint)}
          </div>
        </div>

        <!-- Smart Component Builder -->
        <div class="section-card">
          <div class="section-title"><span>➕ 二、添加电控柜元器件（自动核算功率、配套空开/接触器/热继与真实 3D 物理尺寸）</span></div>
          <div style="margin-bottom:8px;">
            <div class="section-sub" style="margin-bottom:5px;">① 整套动力回路（1拖1，自动配齐空开+接触器/驱动器+电机与动力线）</div>
            <div class="pw-btn-strip">
              ${kits.map(([k, v]) => `<button class="btn sm ${k === this.builderType ? 'primary' : ''}" data-btype="${k}">${v.icon} ${v.name}</button>`).join('')}
            </div>
          </div>
          <div style="margin-bottom:10px;">
            <div class="section-sub" style="margin-bottom:5px;">② 电源 / PLC / 传感器 / 控制单件</div>
            <div class="pw-btn-strip">
              ${singles.map(([k, v]) => `<button class="btn sm ${k === this.builderType ? 'primary' : ''}" data-btype="${k}">${v.icon} ${v.name}</button>`).join('')}
            </div>
          </div>

          <div class="pw-builder-box">
            <div class="pw-builder-row">
              <div class="field"><label>回路名称</label><input class="input" id="b-name" value="${escXml(this.builderName)}" /></div>
              <div class="field">
                <label>供电相数/电压</label>
                <select class="select" id="b-voltage">
                  ${cat.voltages.map(v => `<option value="${v}" ${v === this.builderVoltage ? 'selected' : ''}>${vNames[v]}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>控制与接线方式</label>
                <select class="select" id="b-wiring">
                  ${cat.wirings.map(w => `<option value="${w}" ${w === this.builderWiring ? 'selected' : ''}>${WIRING_MODES[w].label}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>铭牌功率/电流</label>
                <div class="row">
                  <input class="input" type="number" id="b-val" value="${this.builderVal}" step="0.05" min="0" />
                  <select class="select" id="b-unit" style="width:66px;">
                    <option value="kW" ${this.builderUnit === 'kW' ? 'selected' : ''}>kW</option>
                    <option value="W" ${this.builderUnit === 'W' ? 'selected' : ''}>W</option>
                    <option value="A" ${this.builderUnit === 'A' ? 'selected' : ''}>A</option>
                  </select>
                </div>
              </div>
              <div class="field" style="max-width:86px;"><label>数量(${cat.unitName})</label><input class="input" type="number" id="b-qty" value="${this.builderQty}" min="1" /></div>
              <div class="field" style="max-width:86px;"><label>距离(m)</label><input class="input" type="number" id="b-len" value="${this.builderLen}" min="1" /></div>
              <div class="field"><label>&nbsp;</label><button class="btn primary" id="b-add-btn" style="width:100%;">+ 加入清单</button></div>
            </div>

            <div class="pw-pills-row">
              <span class="section-sub" style="margin:0;">常用铭牌档位：</span>
              ${cat.presets
                .map(p => {
                  const u = cat.presetUnit || 'kW';
                  return `<button class="btn sm" data-pval="${p}" data-punit="${u}" style="height:22px;font-family:var(--font-mono);">${p}${u}</button>`;
                })
                .join('')}
            </div>

            <div class="section-sub" style="margin:6px 0 0;">
              🔗 接线走向：${wm.chain.map(n => `<span class="badge on" style="margin-right:4px;">${n}</span>`).join(' → ')} · ${escXml(cat.tip)}
            </div>
          </div>
        </div>

        <!-- Circuit List Table -->
        <div class="section-card">
          <div class="section-title">
            <span>📋 三、已选元器件与支路配电明细 (${state.items.length} 项)</span>
            <div class="row">
              <button class="btn sm" id="pw-auto-bal">⚖️ 一键三相平衡</button>
              <button class="btn sm danger" id="pw-clear-all">🗑 清空清单</button>
              <button class="btn sm primary" id="pw-sync-3d-tbl">🚀 同步生成 3D 电柜</button>
            </div>
          </div>
          <div style="overflow-x:auto;">
            <table class="io-table pw-table">
              <thead>
                <tr>
                  <th>#</th><th>回路名称</th><th>类别</th><th>电压</th><th>控制与接线方式</th>
                  <th>相序</th><th>数量</th><th>铭牌容量</th><th>Kx</th><th>线长m</th>
                  <th>单台A</th><th>支路空开</th><th>配套件</th><th>支路线径/压降</th><th>操作</th>
                </tr>
              </thead>
              <tbody id="pw-circuit-tbody">
                ${
                  sum.rows.length === 0
                    ? `<tr><td colspan="15" style="text-align:center;padding:24px;color:var(--text-2);">清单为空，请使用上方添加元器件或载入典型案例。</td></tr>`
                    : sum.rows
                        .map(({ item, m }, idx) => {
                          const gear = [
                            m.contactor?.label,
                            m.thermalRelay?.label,
                            m.ssr?.label,
                            m.kaRelay?.label,
                            m.wm.hasVFD && item.type === 'motor' ? `变频器×${m.qty}` : '',
                            m.wm.hasServo || item.type === 'servo' ? `伺服×${m.qty}` : '',
                          ]
                            .filter(Boolean)
                            .join(' + ');
                          const mismatch = cfg.supply === '1P220' && item.voltage === '3P380';
                          return `
                          <tr data-cid="${item.id}">
                            <td>${idx + 1}</td>
                            <td>
                              <input class="input" data-field="name" value="${escXml(item.name)}" style="height:24px;min-width:130px;font-family:inherit;" />
                              ${mismatch ? `<div style="color:#f87171;font-size:10px;">⛔ 单相进电不可带380V</div>` : ''}
                            </td>
                            <td><span class="badge off">${m.cat.name}</span></td>
                            <td>
                              <select class="select" data-field="voltage" style="height:24px;width:82px;">
                                ${m.cat.voltages.map(v => `<option value="${v}" ${item.voltage === v ? 'selected' : ''}>${v === '3P380' ? '380V 3P' : v === '1P220' ? '220V 1P' : '24V DC'}</option>`).join('')}
                              </select>
                            </td>
                            <td>
                              <select class="select" data-field="wiring" style="height:24px;min-width:155px;font-family:inherit;">
                                ${m.cat.wirings.map(w => `<option value="${w}" ${item.wiring === w ? 'selected' : ''}>${WIRING_MODES[w].label}</option>`).join('')}
                              </select>
                            </td>
                            <td>
                              <select class="select" data-field="phase" style="height:24px;width:54px;">
                                ${
                                  item.voltage === '3P380'
                                    ? `<option value="3P" selected>3P</option>`
                                    : item.voltage === 'DC24'
                                      ? `<option value="DC" selected>DC</option>`
                                      : cfg.supply === '1P220'
                                        ? `<option value="L1" selected>L1</option>`
                                        : (['L1', 'L2', 'L3'] as const).map(p => `<option value="${p}" ${item.phase === p ? 'selected' : ''}>${p}</option>`).join('')
                                }
                              </select>
                            </td>
                            <td><input class="input" type="number" data-field="qty" value="${item.qty}" min="1" style="height:24px;width:48px;" /></td>
                            <td>
                              <div class="row" style="gap:3px;">
                                <input class="input" type="number" data-field="val" value="${item.val}" step="0.05" style="height:24px;width:58px;" />
                                <select class="select" data-field="unit" style="height:24px;width:46px;padding:0 2px;">
                                  <option value="kW" ${item.unit === 'kW' ? 'selected' : ''}>kW</option>
                                  <option value="W" ${item.unit === 'W' ? 'selected' : ''}>W</option>
                                  <option value="A" ${item.unit === 'A' ? 'selected' : ''}>A</option>
                                </select>
                              </div>
                            </td>
                            <td><input class="input" type="number" data-field="kx" value="${item.kx}" step="0.05" min="0.1" max="1" style="height:24px;width:48px;" /></td>
                            <td><input class="input" type="number" data-field="len" value="${item.len}" min="1" style="height:24px;width:46px;" /></td>
                            <td>${m.unitCurrentA.toFixed(1)}A</td>
                            <td><span class="badge warn">${m.breaker ? escXml(m.breaker.label) : '共用24V'}</span></td>
                            <td style="font-family:inherit;color:#cbd5e1;font-size:11px;">${escXml(gear || '-')}</td>
                            <td>
                              <span class="badge ${m.wire.vd <= cfg.vdLimit ? 'on' : 'err'}">${m.wire.runs > 1 ? m.wire.runs + '×' : ''}${m.wire.size}mm²</span>
                              <span style="color:#94a3b8;font-size:10.5px;">${m.wire.vd.toFixed(1)}%</span>
                            </td>
                            <td>
                              <div class="row" style="gap:3px;">
                                <button class="btn sm" data-dup="${item.id}" title="复制一行" style="height:22px;padding:0 5px;">+</button>
                                <button class="btn sm danger" data-del="${item.id}" title="删除" style="height:22px;padding:0 5px;">✕</button>
                              </div>
                            </td>
                          </tr>`;
                        })
                        .join('')
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Bottom 2-Col Summary: 3-Phase Balance & Cabinet Size/Thermal Report -->
        <div class="pw-split-2">
          <div class="section-card">
            <div class="section-title">⚖️ 三相电流分布与降容保护配合校验</div>
            ${(['L1', 'L2', 'L3'] as const)
              .map(ph => {
                const val = sum.phaseA[ph];
                const pct = Math.min(100, (val / maxPhase) * 100);
                const col = ph === 'L1' ? '#f59e0b' : ph === 'L2' ? '#10d9a0' : '#ef4444';
                return `<div class="pw-phase-row">
                  <span style="width:28px;font-family:var(--font-mono);font-weight:700;color:${col};">${ph}</span>
                  <div class="pw-phase-track"><div style="width:${pct.toFixed(1)}%;height:100%;background:${col};border-radius:6px;"></div></div>
                  <span style="width:110px;text-align:right;font-family:var(--font-mono);font-size:11.5px;">${val.toFixed(1)}A / ${sum.phaseKw[ph].toFixed(2)}kW</span>
                </div>`;
              })
              .join('')}
            <div class="section-sub" style="margin-top:8px;">
              • 不平衡度：<b>${sum.unbalancePct.toFixed(1)}%</b> ${sum.unbalancePct <= 15 ? '(合格 ≤15%)' : '(⚠ 建议点击“一键三相平衡”)'}<br/>
              • 降容系数：Kt(${df.kt}) × Kg(${df.kg}) = <b>${df.total.toFixed(2)}</b> · 保护配合 <code>Ib(${sum.designCurrentA.toFixed(1)}A) ≤ In(${sum.mainBreakerRating}A) ≤ Iz(${sum.mainWire ? sum.mainWire.iz.toFixed(1) : '--'}A)</code><br/>
              • 24V 直流总需求：<b>${sum.dcDemandW.toFixed(0)} W</b>（含接触器/继电器线圈 ${sum.extraKmCoilW.toFixed(0)}W），推荐 24V 电源 ≥ <b>${Math.max(120, sum.recommendedPsuW)} W</b> ${sum.psuDeficit ? '⚠ 当前所选开关电源偏小！' : '✅ 满足'}
            </div>
          </div>

          <div class="section-card" style="border-color:rgba(56,189,248,0.45);">
            <div class="section-title">📐 购买电控柜实际尺寸与散热核算报告</div>
            <div class="section-sub" style="line-height:1.7;color:var(--text-1);">
              • <b>推荐采购外柜尺寸</b>：<span style="color:#38bdf8;font-family:var(--font-mono);font-weight:700;">${cabRec.outerW} × ${cabRec.outerH} × ${cabRec.outerD} mm</span>（${cabRec.mountStyleZh}${cabRec.doubleDoor ? ' · 双开门' : ' · 单开门'}）<br/>
              • <b>柜内安装底板尺寸</b>：<span style="color:#10d9a0;font-family:var(--font-mono);font-weight:700;">${cabRec.plateW} × ${cabRec.plateH} mm</span>（元件+线槽实需 ${cabRec.requiredPlateW}×${cabRec.requiredPlateH} mm，实需深 ${cabRec.requiredDepth} mm）<br/>
              • <b>导轨与行线槽备料</b>：DIN35 导轨约 <b>${cabRec.dinRailMeters} m</b>（${cabRec.rowCount} 排） · PVC 40×60 行线槽约 <b>${cabRec.ductMeters} m</b><br/>
              • <b>柜内发热与温控建议</b>：预计总发热约 <b>${cabRec.heatLoadW} W</b> → ${escXml(cabRec.coolingAdvice)}
            </div>
            <button class="btn primary" id="pw-sync-3d-foot" style="width:100%;margin-top:6px;">🚀 一步到位：生成 1:1 真实尺寸 3D 柜体、器件与线槽布线 →</button>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(host, state, cb);
  }

  private bindEvents(host: HTMLElement, state: PowerState, cb: PowerViewCallbacks) {
    const cfg = state.config;
    const bindCfg = (id: string, fn: (v: string) => void) => {
      const el = host.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement | null;
      if (el) {
        el.addEventListener('change', () => {
          fn(el.value);
          cb.onStateChange();
        });
      }
    };

    bindCfg('pw-proj-name', v => (cfg.projectName = v));
    bindCfg('pw-supply', v => (cfg.supply = v as any));
    bindCfg('pw-plc-profile', v => (cfg.plcProfileId = v));
    bindCfg('pw-coil', v => (cfg.coil = v as any));
    bindCfg('pw-ins', v => (cfg.insulation = v as any));
    bindCfg('pw-method', v => (cfg.method = v as any));
    bindCfg('pw-temp', v => (cfg.temp = parseInt(v, 10) || 40));
    bindCfg('pw-kg', v => (cfg.grouping = parseFloat(v) || 0.8));
    bindCfg('pw-main-len', v => (cfg.mainLen = Math.max(1, parseFloat(v) || 15)));
    bindCfg('pw-vd', v => (cfg.vdLimit = parseFloat(v) || 3));
    bindCfg('pw-margin', v => (cfg.margin = Math.max(0, parseFloat(v) || 0)));
    bindCfg('pw-kx', v => (cfg.kxMode = v as any));

    host.querySelector('#pw-tpl-select')?.addEventListener('change', ev => {
      const key = (ev.target as HTMLSelectElement).value;
      if (key) cb.onApplyTemplate(key);
    });

    // Sync 3D preferences checkboxes
    host.querySelector('#pref-autowire')?.addEventListener('change', ev => {
      this.syncPrefs.autoWire = (ev.target as HTMLInputElement).checked;
    });
    host.querySelector('#pref-door')?.addEventListener('change', ev => {
      this.syncPrefs.includeDoorControls = (ev.target as HTMLInputElement).checked;
    });
    host.querySelector('#pref-sample-prog')?.addEventListener('change', ev => {
      this.syncPrefs.loadSampleProgram = (ev.target as HTMLInputElement).checked;
    });

    // Use mousedown + click safety so blurring an input NEVER swallows sync button clicks!
    ['#pw-sync-3d-kpi', '#pw-sync-3d-tbl', '#pw-sync-3d-foot'].forEach(sel => {
      const btn = host.querySelector(sel);
      btn?.addEventListener('mousedown', ev => {
        ev.preventDefault(); // Prevent active input blur from re-rendering innerHTML before click!
      });
      btn?.addEventListener('click', () => cb.onSyncTo3D(true, { ...this.syncPrefs }));
    });

    // Keep text/number inputs live in model on 'input' so no edits are lost even before blur
    host.querySelector('#pw-proj-name')?.addEventListener('input', ev => {
      cfg.projectName = (ev.target as HTMLInputElement).value;
    });
    host.querySelector('#pw-main-len')?.addEventListener('input', ev => {
      cfg.mainLen = Math.max(1, parseFloat((ev.target as HTMLInputElement).value) || 15);
    });
    host.querySelector('#pw-margin')?.addEventListener('input', ev => {
      cfg.margin = Math.max(0, parseFloat((ev.target as HTMLInputElement).value) || 0);
    });

    host.querySelector('#pw-auto-bal')?.addEventListener('click', () => cb.onAutoBalance());
    host.querySelector('#pw-clear-all')?.addEventListener('click', () => cb.onClearAll());

    // Builder buttons
    host.querySelectorAll('[data-btype]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = (btn as HTMLElement).dataset.btype!;
        const cat = DEVICE_CATALOG[key];
        if (!cat) return;
        this.builderType = key;
        this.builderName = cat.defaultName;
        this.builderVoltage =
          cfg.supply === '1P220' && cat.voltages.includes('1P220') && cat.defaultVoltage === '3P380'
            ? '1P220'
            : cat.defaultVoltage;
        this.builderWiring = cat.defaultWiring;
        this.builderVal = cat.defaultVal;
        this.builderUnit = cat.defaultUnit;
        this.builderQty = key === 'photoelectric' || key === 'magnetic' ? 8 : key === 'valve' ? 6 : 1;
        this.builderLen = cat.len;
        cb.onStateChange();
      });
    });

    const syncBuilderInputs = () => {
      this.builderName = (host.querySelector('#b-name') as HTMLInputElement)?.value ?? this.builderName;
      this.builderVoltage = ((host.querySelector('#b-voltage') as HTMLSelectElement)?.value as VoltageType) ?? this.builderVoltage;
      this.builderWiring = (host.querySelector('#b-wiring') as HTMLSelectElement)?.value ?? this.builderWiring;
      this.builderVal = parseFloat((host.querySelector('#b-val') as HTMLInputElement)?.value) || 0;
      this.builderUnit = ((host.querySelector('#b-unit') as HTMLSelectElement)?.value as 'kW' | 'W' | 'A') ?? 'kW';
      this.builderQty = Math.max(1, parseInt((host.querySelector('#b-qty') as HTMLInputElement)?.value, 10) || 1);
      this.builderLen = Math.max(1, parseFloat((host.querySelector('#b-len') as HTMLInputElement)?.value) || 5);
    };

    host.querySelector('#b-wiring')?.addEventListener('change', () => {
      syncBuilderInputs();
      cb.onStateChange();
    });
    host.querySelector('#b-voltage')?.addEventListener('change', () => {
      syncBuilderInputs();
      cb.onStateChange();
    });

    host.querySelectorAll('[data-pval]').forEach(btn => {
      btn.addEventListener('click', () => {
        syncBuilderInputs();
        this.builderVal = parseFloat((btn as HTMLElement).dataset.pval!) || 1;
        this.builderUnit = ((btn as HTMLElement).dataset.punit as 'kW' | 'W') || 'kW';
        cb.onStateChange();
      });
    });

    const addBtn = host.querySelector('#b-add-btn');
    addBtn?.addEventListener('mousedown', ev => ev.preventDefault());
    addBtn?.addEventListener('click', () => {
      syncBuilderInputs();
      cb.onAddCircuit({
        type: this.builderType,
        name: this.builderName.trim() || DEVICE_CATALOG[this.builderType].defaultName,
        voltage: this.builderVoltage,
        wiring: this.builderWiring,
        val: this.builderVal,
        unit: this.builderUnit,
        qty: this.builderQty,
        len: this.builderLen,
      });
    });

    // Inline table edits
    const tbody = host.querySelector('#pw-circuit-tbody');
    tbody?.addEventListener('change', ev => {
      const target = ev.target as HTMLElement;
      const field = target.dataset.field;
      const tr = target.closest('tr[data-cid]') as HTMLElement | null;
      if (!field || !tr) return;
      cb.onEditCircuit(parseInt(tr.dataset.cid!, 10), field, (target as HTMLInputElement).value);
    });
    tbody?.querySelectorAll('[data-del]').forEach(b => {
      b.addEventListener('click', () => cb.onDeleteCircuit(parseInt((b as HTMLElement).dataset.del!, 10)));
    });
    tbody?.querySelectorAll('[data-dup]').forEach(b => {
      b.addEventListener('click', () => cb.onDuplicateCircuit(parseInt((b as HTMLElement).dataset.dup!, 10)));
    });
  }
}
