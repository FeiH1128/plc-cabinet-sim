import './styles.css';
import {
  CircuitSolveResult,
  PlacedComponent,
  ProjectData,
  Wire,
  WireEndpoint,
  WiringCheckResult,
} from './types';
import {
  getPartSpec,
  listAllParts,
  resolveOrSynthesizePart,
} from './catalog/partsCatalog';
import {
  buildWiresFromReference,
  resizeProjectCabinet,
} from './cabinet/cabinetGenerator';
import { CabinetScene, SceneMode } from './scene/cabinetScene';
import {
  checkWiringAgainstReference,
  solveCircuit,
} from './sim/circuitSolver';
import {
  getBrandSampleFiles,
  getBrandSampleStSource,
  PlcDiagnostic,
  PlcRuntime,
  renderLadMonitor,
} from './plc';
import {
  buildAggregatedBOM,
  CabinetSizeRecommendation,
  calcItemMetrics,
  calcSystemSummary,
  DEVICE_CATALOG,
  exportFullExcel,
  getPlcProfile,
  PLC_PROFILES,
  POWER_TEMPLATES,
  PowerState,
  SystemSummary,
  VoltageType,
} from './power/powerEngine';
import {
  build3DProjectFromPowerPlan,
  calculateCabinetSize,
} from './power/cabinetSizer';
import { PowerWorkbenchView, Sync3DPreferences } from './views/powerWorkbenchView';
import {
  renderBomTab,
  renderDiagramsTab,
  WireQuickCalcView,
} from './views/extraTabsView';

const WIRE_COLORS = [
  { name: '黑 (AC/动力)', hex: '#1e293b' },
  { name: '深蓝 (DC24V+)', hex: '#1d4ed8' },
  { name: '浅蓝 (DC0V/N)', hex: '#38bdf8' },
  { name: '红 (急停/报警)', hex: '#ef4444' },
  { name: '黄/橙 (反馈/控制)', hex: '#f59e0b' },
  { name: '绿 (运行/PE)', hex: '#16a34a' },
  { name: '紫 (传感器)', hex: '#8b5cf6' },
];

const WIRE_GAUGES = ['0.5 mm²', '0.75 mm²', '1.0 mm²', '1.5 mm²', '2.5 mm²', '4.0 mm²', '6.0 mm²', '10 mm²', '16 mm²'];

type MainTab = 'power' | 'studio3d' | 'diagrams' | 'bom' | 'wirecalc';

class UnifiedCabinetApp {
  private mainTab: MainTab = 'power';
  private powerState: PowerState;
  private nextCircuitId = 1;
  private powerSum!: SystemSummary;
  private cabRec!: CabinetSizeRecommendation;

  private project!: ProjectData;
  private plc: PlcRuntime;
  private scene!: CabinetScene;
  private ladMonitor: { setBlock(name: string): void; update(): void; destroy(): void } | null = null;

  private powerView = new PowerWorkbenchView();
  private wireCalcView = new WireQuickCalcView();

  private mode: SceneMode = 'wire';
  private leftTab: 'parts' | 'door' | 'wires' = 'door';
  private rightTab: 'lad' | 'io' | 'scl' = 'lad';
  private rightCollapsed = false;

  private activeWireColor = '#1d4ed8';
  private activeWireGauge = '0.75 mm²';
  private selectedWireId: string | null = null;
  private selectedCompId: string | null = null;
  private partFilter = '';
  private selectedBlockName = '';
  private lastSolve!: CircuitSolveResult;
  private lastCheck!: WiringCheckResult;
  private lastDiagnostics: PlcDiagnostic[] = [];
  private autoWireTimer: number | null = null;
  private sclDraft = '';
  private activePlcBrand: 'siemens' | 'mitsubishi' | 'inovance' = 'siemens';
  private hasCustomImportedProgram = false;
  private toastTimer: number | null = null;
  private elToast!: HTMLElement;

  // DOM references
  private elPowerPane!: HTMLElement;
  private elStudioPane!: HTMLElement;
  private elDiagramsPane!: HTMLElement;
  private elBomPane!: HTMLElement;
  private elWireCalcPane!: HTMLElement;

  private elViewport!: HTMLElement;
  private elHudHover!: HTMLElement;
  private elFaultBanner!: HTMLElement;
  private elWireCardWrap!: HTMLElement;
  private elPlcPill!: HTMLElement;
  private elWireCounter!: HTMLElement;
  private elLeftBody!: HTMLElement;
  private elRightBody!: HTMLElement;
  private fileInputPlc!: HTMLInputElement;
  private fileInputJson!: HTMLInputElement;

  constructor() {
    this.powerState = this.createInitialPowerState();
    this.recomputePowerAndSize();

    this.plc = new PlcRuntime();
    this.project = build3DProjectFromPowerPlan(this.powerState, this.powerSum, this.cabRec, {
      autoWire: true,
      includeDoorControls: true,
      strictUserParts: false,
    });
    // Start in clean program-free hardware wiring mode OR load brand tags cleanly
    // User can load sample or import their own TIA/ST program anytime with 1 click!
    const initBrand = getPlcProfile(this.powerState.config.plcProfileId).brand;
    this.activePlcBrand = initBrand;
    this.plc.clearProgram(initBrand);
    this.plc.start();
    this.sclDraft = getBrandSampleStSource(initBrand);

    this.lastSolve = solveCircuit(this.project, {}, true);
    this.lastCheck = checkWiringAgainstReference(this.project);

    this.mountShell();
    this.initScene();
    this.renderCurrentMainTab();
    this.renderLeftPanel();
    this.renderRightPanel();
    this.updateWireCounter();
    this.startSimLoop();
  }

  private createInitialPowerState(): PowerState {
    const tpl = POWER_TEMPLATES.three_mid;
    return {
      config: {
        projectName: tpl.projectName,
        supply: tpl.supply,
        coil: tpl.coil,
        plcProfileId: tpl.plcProfileId,
        insulation: 'PVC',
        method: 'B1',
        temp: 40,
        grouping: 0.8,
        mainLen: 15,
        vdLimit: 3,
        margin: 15,
        kxMode: 'item',
      },
      items: tpl.items.map(it => ({ ...it, id: this.nextCircuitId++ })),
    };
  }

  private recomputePowerAndSize() {
    this.powerSum = calcSystemSummary(this.powerState);
    this.cabRec = calculateCabinetSize(this.powerState, this.powerSum);
  }

  private showToast(message: string, warn = false) {
    if (!this.elToast) return;
    this.elToast.textContent = message;
    this.elToast.classList.toggle('warn', warn);
    this.elToast.classList.add('show');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.elToast.classList.remove('show');
    }, 3600);
  }

  private clearPlcProgram(silent = false) {
    const prof = getPlcProfile(this.powerState.config.plcProfileId);
    this.activePlcBrand = prof.brand;
    this.hasCustomImportedProgram = false;
    this.plc.clearProgram(prof.brand);
    this.plc.start(); // Keep CPU powered for pure hardware DI/DO point testing!
    this.selectedBlockName = '';
    this.stepSimulation(0);
    this.renderRightPanel();
    if (!silent) {
      this.showToast(`🗑 已清空 PLC 程序 — 进入纯硬件接线与 I/O 查点模式 (${prof.brandZh})`);
    }
  }

  private loadBrandPlcProgram(brand: 'siemens' | 'mitsubishi' | 'inovance') {
    this.activePlcBrand = brand;
    this.hasCustomImportedProgram = false;
    this.lastDiagnostics = this.plc.loadFiles(getBrandSampleFiles(brand));
    this.sclDraft = getBrandSampleStSource(brand);
    const blocks = this.plc.getBlocks();
    this.selectedBlockName = blocks.find(b => b.type === 'OB')?.name ?? blocks[0]?.name ?? 'Main';
    this.plc.start();
  }

  private syncPowerPlanTo3D(switchTo3D: boolean, prefsOverride?: Sync3DPreferences) {
    this.stopAutoWire();
    this.recomputePowerAndSize();
    const prefs = prefsOverride ?? this.powerView.syncPrefs;
    const prof = getPlcProfile(this.powerState.config.plcProfileId);

    this.project = build3DProjectFromPowerPlan(this.powerState, this.powerSum, this.cabRec, {
      autoWire: prefs.autoWire,
      includeDoorControls: prefs.includeDoorControls,
      strictUserParts: !prefs.loadSampleProgram,
    });

    if (prefs.loadSampleProgram) {
      this.loadBrandPlcProgram(prof.brand);
    } else if (!this.hasCustomImportedProgram) {
      // Pure hardware wiring mode — do NOT occupy PLC with the default start/stop demo program!
      this.activePlcBrand = prof.brand;
      this.plc.clearProgram(prof.brand);
      this.plc.start();
      this.sclDraft = getBrandSampleStSource(prof.brand);
    }

    this.selectedWireId = null;
    this.selectedCompId = null;
    this.scene.setProject(this.project);
    this.renderWireCard();
    this.recheckAndRefreshUI();
    this.syncPlcBrandSelector();
    this.renderLeftPanel();
    this.renderRightPanel();

    if (switchTo3D) {
      this.switchMainTab('studio3d');
      requestAnimationFrame(() => {
        this.scene.forceResize();
        this.scene.setCameraPreset('front');
      });
    } else {
      this.scene.setCameraPreset('front');
    }

    const modeDesc = this.plc.hasProgram()
      ? (this.hasCustomImportedProgram ? '保留已导入程序' : '含示例程序')
      : '无程序纯接线模式';
    this.showToast(
      `🚀 已同步 3D 电柜：外柜 ${this.cabRec.outerW}×${this.cabRec.outerH}×${this.cabRec.outerD}mm · ${this.project.components.length} 个器件 · ${this.project.wires.length} 根线 (${modeDesc})`
    );
  }

  private mountShell() {
    const app = document.getElementById('app')!;
    app.innerHTML = `
      <div class="studio-shell">
        <header class="topbar">
          <div class="topbar-group">
            <div class="brand">
              <span class="brand-dot"></span>
              <span>电控柜一体工程台</span>
            </div>
            <nav class="main-nav">
              <button class="main-nav-btn active" data-mtab="power">① 配电与购柜选型</button>
              <button class="main-nav-btn" data-mtab="studio3d">② 3D 实景电柜与PLC仿真</button>
              <button class="main-nav-btn" data-mtab="diagrams">③ 2D 原理与布局图</button>
              <button class="main-nav-btn" data-mtab="bom">④ 采购 BOM 清单</button>
              <button class="main-nav-btn" data-mtab="wirecalc">⑤ 线径速算表</button>
            </nav>
          </div>
          <div class="topbar-group">
            <button class="btn sm primary" id="btn-global-sync3d" title="按当前配电清单与计算尺寸重建 3D 电柜及接线">🚀 同步生成 3D 电柜</button>
            <button class="btn sm success" id="btn-global-excel">📊 导出 Excel</button>
            <button class="btn sm" id="btn-save-json">💾 保存工程</button>
            <button class="btn sm" id="btn-load-json">📥 载入</button>
            <a class="btn sm" href="https://github.com/FeiH1128/plc-cabinet-sim/issues/new" target="_blank" rel="noopener noreferrer" style="text-decoration:none;" title="在 GitHub 提交修改建议或新元器件需求">💬 提建议</a>
          </div>
        </header>

        <div class="main-view-host">
          <!-- TAB 1: Power & Cabinet Sizing -->
          <div class="tab-scroll-pane" id="pane-power"></div>

          <!-- TAB 2: 3D Cabinet & Multi-Brand PLC Studio -->
          <div id="pane-studio3d" style="display:none;flex:1;flex-direction:column;min-height:0;">
            <div class="sub-toolbar">
              <div class="topbar-group">
                <button class="btn sm active" id="btn-mode-wire" title="点击端子连线、左键旋转、右键或中键上下左右平移">🔌 接线与操作</button>
                <button class="btn sm" id="btn-mode-pan" title="直接按住左键上下左右拖动电柜">✋ 拖动画布</button>
                <button class="btn sm" id="btn-mode-layout" title="按住左键拖动调整元器件位置">📐 摆放布局</button>
                <span class="divider"></span>
                <button class="btn sm" id="btn-cam-front">正面接线</button>
                <button class="btn sm" id="btn-cam-door">柜门操作</button>
                <button class="btn sm" id="btn-cam-iso">3D 透视</button>
                <button class="btn sm" id="btn-cam-plc">PLC 特写</button>
                <button class="btn sm warn" id="btn-door-toggle">🚪 关柜门</button>
                <button class="btn sm active" id="btn-dim-toggle">📏 尺寸标尺</button>
              </div>
              <div class="topbar-group">
                <select class="select" id="sel-3d-plc-brand" style="height:26px;width:138px;font-size:11px;border-color:#10d9a0;">
                  ${PLC_PROFILES.map(p => `<option value="${p.id}">${p.brandZh.split(' ')[0]} · ${p.model.replace('6ES7 214-1AG40-0XB0', '1214C').split('/')[0].split('-')[0]}</option>`).join('')}
                </select>
                <span class="hud-pill" id="hud-wire-count" style="padding:2px 8px;font-family:var(--font-mono);">--</span>
                <button class="btn sm primary" id="btn-autowire">⚡ 自动接线</button>
                <button class="btn sm" id="btn-clear-wires">🧹 清空导线</button>
                <button class="btn sm success" id="btn-check-wires">✓ 校线</button>
                <button class="plc-pill running" id="btn-plc-run"><span class="led"></span><span id="plc-pill-text">无程序(查点)</span></button>
                <button class="btn sm" id="btn-import-plc" title="导入西门子 TIA .xml/.scl 或 三菱/汇川 .st/.csv">📂 导入程序</button>
                <button class="btn sm warn" id="btn-clear-plc" title="清空 PLC 程序，纯元器件接线与手动 I/O 查点">🗑 清空程序</button>
                <button class="btn sm" id="btn-toggle-right">右侧面板</button>
              </div>
            </div>

            <div class="workspace">
              <aside class="sidebar-left">
                <div class="panel-tabs">
                  <button class="panel-tab" data-ltab="parts">柜体与器件</button>
                  <button class="panel-tab active" data-ltab="door">柜门与仿真</button>
                  <button class="panel-tab" data-ltab="wires">导线与校线</button>
                </div>
                <div class="panel-body" id="left-panel-body"></div>
              </aside>

              <main class="viewport-wrap">
                <div class="viewport-canvas" id="viewport-canvas"></div>
                <div class="hud-top-left">
                  <div class="hud-pill">
                    <span>线色</span>
                    <div class="color-picker-row" id="wire-color-picker"></div>
                    <select class="select" id="wire-gauge-select" style="width:82px;height:22px;font-size:11px;padding:0 4px;"></select>
                  </div>
                </div>
                <div class="fault-banner" id="fault-banner" style="display:none;"></div>
                <div id="wire-card-wrap"></div>
                <div class="hud-bottom" id="hud-hover">提示：点击两个金色端子即可沿线槽布线 · 点击断路器/按钮实时操作 · 点击导线可拔线注入故障</div>
              </main>

              <aside class="sidebar-right" id="sidebar-right">
                <div class="panel-tabs">
                  <button class="panel-tab active" data-rtab="lad">梯形图监控 (LAD)</button>
                  <button class="panel-tab" data-rtab="io">I/O 监控与强制</button>
                  <button class="panel-tab" data-rtab="scl">ST / SCL 编辑器</button>
                </div>
                <div class="panel-body" id="right-panel-body"></div>
              </aside>
            </div>
          </div>

          <!-- TAB 3: 2D Schematics & Layout -->
          <div class="tab-scroll-pane" id="pane-diagrams" style="display:none;"></div>

          <!-- TAB 4: Aggregated BOM -->
          <div class="tab-scroll-pane" id="pane-bom" style="display:none;"></div>

          <!-- TAB 5: Wire Quick Calc -->
          <div class="tab-scroll-pane" id="pane-wirecalc" style="display:none;"></div>
        </div>

        <input type="file" id="file-plc" multiple accept=".xml,.scl,.st,.csv,.txt" style="display:none" />
        <input type="file" id="file-json" accept=".json" style="display:none" />
        <div class="app-toast" id="app-toast"></div>
      </div>
    `;

    this.elPowerPane = document.getElementById('pane-power')!;
    this.elStudioPane = document.getElementById('pane-studio3d')!;
    this.elDiagramsPane = document.getElementById('pane-diagrams')!;
    this.elBomPane = document.getElementById('pane-bom')!;
    this.elWireCalcPane = document.getElementById('pane-wirecalc')!;

    this.elViewport = document.getElementById('viewport-canvas')!;
    this.elHudHover = document.getElementById('hud-hover')!;
    this.elFaultBanner = document.getElementById('fault-banner')!;
    this.elWireCardWrap = document.getElementById('wire-card-wrap')!;
    this.elPlcPill = document.getElementById('btn-plc-run')!;
    this.elWireCounter = document.getElementById('hud-wire-count')!;
    this.elLeftBody = document.getElementById('left-panel-body')!;
    this.elRightBody = document.getElementById('right-panel-body')!;
    this.fileInputPlc = document.getElementById('file-plc') as HTMLInputElement;
    this.fileInputJson = document.getElementById('file-json') as HTMLInputElement;
    this.elToast = document.getElementById('app-toast')!;

    this.setupWireStyleHud();
    this.bindGlobalAndStudioEvents();
    this.syncPlcBrandSelector();
  }

  private syncPlcBrandSelector() {
    const sel = document.getElementById('sel-3d-plc-brand') as HTMLSelectElement | null;
    if (sel) sel.value = this.powerState.config.plcProfileId;
  }

  private switchMainTab(tab: MainTab) {
    this.mainTab = tab;
    document.querySelectorAll('[data-mtab]').forEach(el => {
      el.classList.toggle('active', (el as HTMLElement).dataset.mtab === tab);
    });
    this.elPowerPane.style.display = tab === 'power' ? 'block' : 'none';
    this.elStudioPane.style.display = tab === 'studio3d' ? 'flex' : 'none';
    this.elDiagramsPane.style.display = tab === 'diagrams' ? 'block' : 'none';
    this.elBomPane.style.display = tab === 'bom' ? 'block' : 'none';
    this.elWireCalcPane.style.display = tab === 'wirecalc' ? 'block' : 'none';
    this.renderCurrentMainTab();
  }

  private renderCurrentMainTab() {
    this.recomputePowerAndSize();
    if (this.mainTab === 'power') {
      this.powerView.render(this.elPowerPane, this.powerState, this.powerSum, this.cabRec, {
        onStateChange: () => {
          this.recomputePowerAndSize();
          this.renderCurrentMainTab();
          this.syncPlcBrandSelector();
        },
        onSyncTo3D: (sw, prefs) => this.syncPowerPlanTo3D(sw, prefs),
        onApplyTemplate: key => {
          const tpl = POWER_TEMPLATES[key];
          if (!tpl) return;
          this.powerState.config.projectName = tpl.projectName;
          this.powerState.config.supply = tpl.supply;
          this.powerState.config.coil = tpl.coil;
          this.powerState.config.plcProfileId = tpl.plcProfileId;
          this.powerState.items = tpl.items.map(it => ({ ...it, id: this.nextCircuitId++ }));
          this.syncPowerPlanTo3D(false);
          this.renderCurrentMainTab();
        },
        onAutoBalance: () => {
          if (this.powerState.config.supply !== '3P380') return;
          const list = this.powerState.items
            .filter(it => it.voltage === '1P220')
            .map(it => ({ it, loadA: calcItemMetrics(it, this.powerState.config).totalCurrentA * it.kx }))
            .sort((a, b) => b.loadA - a.loadA);
          const tot = { L1: 0, L2: 0, L3: 0 };
          list.forEach(({ it, loadA }) => {
            const ph = (['L1', 'L2', 'L3'] as const).slice().sort((a, b) => tot[a] - tot[b])[0];
            it.phase = ph;
            tot[ph] += loadA;
          });
          this.renderCurrentMainTab();
        },
        onClearAll: () => {
          this.powerState.items = [];
          this.renderCurrentMainTab();
        },
        onAddCircuit: item => {
          const cat = DEVICE_CATALOG[item.type] || DEVICE_CATALOG.custom;
          let phase: '3P' | 'L1' | 'L2' | 'L3' | 'DC' = item.voltage === '3P380' ? '3P' : item.voltage === 'DC24' ? 'DC' : 'L1';
          if (item.voltage === '1P220' && this.powerState.config.supply === '3P380') {
            phase = (['L1', 'L2', 'L3'] as const).slice().sort((a, b) => this.powerSum.phaseA[a] - this.powerSum.phaseA[b])[0];
          }
          this.powerState.items.push({
            id: this.nextCircuitId++,
            ...item,
            phase,
            pf: item.voltage === 'DC24' ? 1.0 : cat.pf,
            eff: cat.eff,
            kx: cat.kx,
          });
          this.renderCurrentMainTab();
        },
        onEditCircuit: (id, field, value) => {
          const item = this.powerState.items.find(it => it.id === id);
          if (!item) return;
          if (field === 'qty') item.qty = Math.max(1, parseInt(value, 10) || 1);
          else if (field === 'val') item.val = Math.max(0, parseFloat(value) || 0);
          else if (field === 'kx') item.kx = Math.min(1, Math.max(0.1, parseFloat(value) || 0.8));
          else if (field === 'len') item.len = Math.max(1, parseFloat(value) || 5);
          else if (field === 'voltage') {
            item.voltage = value as VoltageType;
            item.phase = value === '3P380' ? '3P' : value === 'DC24' ? 'DC' : 'L1';
          } else {
            (item as any)[field] = value;
          }
          this.renderCurrentMainTab();
        },
        onDeleteCircuit: id => {
          this.powerState.items = this.powerState.items.filter(it => it.id !== id);
          this.renderCurrentMainTab();
        },
        onDuplicateCircuit: id => {
          const idx = this.powerState.items.findIndex(it => it.id === id);
          if (idx >= 0) {
            this.powerState.items.splice(idx + 1, 0, { ...this.powerState.items[idx], id: this.nextCircuitId++ });
            this.renderCurrentMainTab();
          }
        },
      });
    } else if (this.mainTab === 'diagrams') {
      renderDiagramsTab(this.elDiagramsPane, this.powerState, this.powerSum, this.cabRec);
    } else if (this.mainTab === 'bom') {
      const bom = buildAggregatedBOM(this.powerState, this.powerSum, this.cabRec, this.project.wires);
      renderBomTab(this.elBomPane, bom, this.cabRec, () => this.doExportExcel());
    } else if (this.mainTab === 'wirecalc') {
      this.wireCalcView.render(this.elWireCalcPane, this.powerState);
    } else if (this.mainTab === 'studio3d') {
      requestAnimationFrame(() => this.scene.forceResize());
    }
  }

  private doExportExcel() {
    this.recomputePowerAndSize();
    const bom = buildAggregatedBOM(this.powerState, this.powerSum, this.cabRec, this.project.wires);
    const compTagById = new Map(this.project.components.map(c => [c.id, c.tag]));
    exportFullExcel(this.powerState, this.powerSum, this.cabRec, bom, this.project.wires, compTagById);
  }

  private setupWireStyleHud() {
    const picker = document.getElementById('wire-color-picker')!;
    picker.innerHTML = WIRE_COLORS.map(
      c =>
        `<span class="color-chip ${c.hex === this.activeWireColor ? 'active' : ''}" data-color="${c.hex}" title="${c.name}" style="background:${c.hex}"></span>`
    ).join('');
    picker.addEventListener('click', ev => {
      const chip = (ev.target as HTMLElement).closest('.color-chip') as HTMLElement | null;
      if (!chip) return;
      this.activeWireColor = chip.dataset.color || '#1d4ed8';
      picker.querySelectorAll('.color-chip').forEach(el => el.classList.toggle('active', el === chip));
    });

    const gaugeSel = document.getElementById('wire-gauge-select') as HTMLSelectElement;
    gaugeSel.innerHTML = WIRE_GAUGES.map(
      g => `<option value="${g}" ${g === this.activeWireGauge ? 'selected' : ''}>${g}</option>`
    ).join('');
    gaugeSel.addEventListener('change', () => {
      this.activeWireGauge = gaugeSel.value;
    });
  }

  private bindGlobalAndStudioEvents() {
    document.querySelectorAll('[data-mtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchMainTab((btn as HTMLElement).dataset.mtab as MainTab);
      });
    });

    document.getElementById('btn-global-sync3d')!.onclick = () => this.syncPowerPlanTo3D(true);
    document.getElementById('btn-global-excel')!.onclick = () => this.doExportExcel();

    // Quick PLC Brand switch directly inside 3D tab!
    document.getElementById('sel-3d-plc-brand')!.addEventListener('change', ev => {
      this.powerState.config.plcProfileId = (ev.target as HTMLSelectElement).value;
      this.syncPowerPlanTo3D(false);
    });

    const btnWire = document.getElementById('btn-mode-wire')!;
    const btnPan = document.getElementById('btn-mode-pan')!;
    const btnLayout = document.getElementById('btn-mode-layout')!;
    const setSceneMode = (m: SceneMode) => {
      this.mode = m;
      this.scene.setMode(m);
      btnWire.classList.toggle('active', m === 'wire');
      btnPan.classList.toggle('active', m === 'pan');
      btnLayout.classList.toggle('active', m === 'layout');
    };
    btnWire.onclick = () => setSceneMode('wire');
    btnPan.onclick = () => setSceneMode('pan');
    btnLayout.onclick = () => setSceneMode('layout');

    const btnDoor = document.getElementById('btn-door-toggle')!;
    const syncDoorBtn = () => {
      btnDoor.textContent = this.scene.isDoorOpen() ? '🚪 关柜门' : '🚪 开柜门';
    };
    document.getElementById('btn-cam-front')!.onclick = () => { this.scene.setCameraPreset('front'); syncDoorBtn(); };
    document.getElementById('btn-cam-door')!.onclick = () => { this.scene.setCameraPreset('door'); syncDoorBtn(); };
    document.getElementById('btn-cam-iso')!.onclick = () => { this.scene.setCameraPreset('iso'); syncDoorBtn(); };
    document.getElementById('btn-cam-plc')!.onclick = () => { this.scene.setCameraPreset('plc'); syncDoorBtn(); };
    btnDoor.onclick = () => { this.scene.setDoorOpen(!this.scene.isDoorOpen()); syncDoorBtn(); };

    const btnDim = document.getElementById('btn-dim-toggle')!;
    btnDim.onclick = () => {
      const next = !this.scene.isShowingDimensions();
      this.scene.setShowDimensions(next);
      btnDim.classList.toggle('active', next);
    };

    document.getElementById('btn-autowire')!.onclick = () => this.startAnimatedAutoWire();
    document.getElementById('btn-clear-wires')!.onclick = () => {
      this.stopAutoWire();
      this.project.wires = [];
      this.selectedWireId = null;
      this.scene.rebuildWires();
      this.renderWireCard();
      this.recheckAndRefreshUI();
    };
    document.getElementById('btn-check-wires')!.onclick = () => {
      this.leftTab = 'wires';
      this.syncTabButtons();
      this.recheckAndRefreshUI();
    };

    this.elPlcPill.onclick = () => {
      if (this.plc.isRunning()) this.plc.stop();
      else this.plc.start();
      this.updateStatusIndicators();
    };

    document.getElementById('btn-clear-plc')!.onclick = () => this.clearPlcProgram();

    document.getElementById('btn-import-plc')!.onclick = () => this.fileInputPlc.click();
    this.fileInputPlc.onchange = async () => {
      const files = Array.from(this.fileInputPlc.files ?? []);
      if (files.length === 0) return;
      const loaded = await Promise.all(files.map(async f => ({ name: f.name, text: await f.text() })));
      this.lastDiagnostics = this.plc.loadFiles(loaded);
      this.hasCustomImportedProgram = this.plc.hasProgram();
      const blocks = this.plc.getBlocks();
      this.selectedBlockName = blocks.find(b => b.type === 'OB')?.name ?? blocks[0]?.name ?? '';
      const sclBlock = blocks.find(b => b.language === 'SCL');
      if (sclBlock) {
        const src = this.plc.getBlockSource(sclBlock.name);
        if (src) this.sclDraft = src;
      }
      this.plc.start();
      this.rightTab = 'lad';
      this.syncTabButtons();
      this.renderRightPanel();
      this.showToast(`📂 已导入 ${files.map(f => f.name).join('、')} (${blocks.length} 个程序块)`);
      this.fileInputPlc.value = '';
    };

    document.getElementById('btn-save-json')!.onclick = () => {
      const bundle = { version: 2, powerState: this.powerState, project3D: this.project };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(this.powerState.config.projectName || 'cabinet').replace(/[\\/:*?"<>|]/g, '_')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    document.getElementById('btn-load-json')!.onclick = () => this.fileInputJson.click();
    this.fileInputJson.onchange = async () => {
      const f = this.fileInputJson.files?.[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        if (parsed.powerState && parsed.project3D) {
          this.powerState = parsed.powerState;
          this.project = parsed.project3D;
          this.project.components.forEach(c => resolveOrSynthesizePart(c.model));
          this.recomputePowerAndSize();
          this.scene.setProject(this.project);
          this.renderCurrentMainTab();
          this.recheckAndRefreshUI();
        } else if (parsed.config && Array.isArray(parsed.items)) {
          // Direct import from original automation-power-calc JSON!
          this.powerState = {
            config: { ...this.powerState.config, ...parsed.config },
            items: parsed.items,
          };
          this.syncPowerPlanTo3D(false);
          this.renderCurrentMainTab();
        }
      } catch (err) {
        alert(`工程 JSON 解析失败：${String(err)}`);
      }
      this.fileInputJson.value = '';
    };

    document.getElementById('btn-toggle-right')!.onclick = () => {
      this.rightCollapsed = !this.rightCollapsed;
      document.getElementById('sidebar-right')!.classList.toggle('collapsed', this.rightCollapsed);
    };

    document.querySelectorAll('[data-ltab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.leftTab = (btn as HTMLElement).dataset.ltab as typeof this.leftTab;
        this.syncTabButtons();
        this.renderLeftPanel();
      });
    });

    document.querySelectorAll('[data-rtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.rightTab = (btn as HTMLElement).dataset.rtab as typeof this.rightTab;
        this.syncTabButtons();
        this.renderRightPanel();
      });
    });
  }

  private syncTabButtons() {
    document.querySelectorAll('[data-ltab]').forEach(el => {
      el.classList.toggle('active', (el as HTMLElement).dataset.ltab === this.leftTab);
    });
    document.querySelectorAll('[data-rtab]').forEach(el => {
      el.classList.toggle('active', (el as HTMLElement).dataset.rtab === this.rightTab);
    });
  }

  private initScene() {
    this.scene = new CabinetScene(this.elViewport, this.project, {
      onTerminalConnect: (from, to) => this.addUserWire(from, to),
      onWireSelect: wireId => {
        this.selectedWireId = wireId;
        this.scene.setSelectedWire(wireId);
        this.renderWireCard();
        if (this.leftTab === 'wires') this.renderLeftPanel();
      },
      onComponentSelect: compId => {
        this.selectedCompId = compId;
        this.scene.setSelectedComp(compId);
        if (this.leftTab === 'parts') this.renderLeftPanel();
      },
      onComponentInteract: (compId, action) => this.handleComponentInteract(compId, action),
      onComponentMove: (compId, x, y) => {
        const comp = this.project.components.find(c => c.id === compId);
        if (!comp) return;
        comp.x = x;
        comp.y = y;
        this.scene.buildComponents();
        this.scene.rebuildWires();
      },
      onHoverInfo: info => {
        this.elHudHover.textContent =
          info ??
          `外柜 ${this.project.cabinet.outerWidth ?? this.project.cabinet.plateWidth + 80}×${this.project.cabinet.outerHeight ?? this.project.cabinet.plateHeight + 80}×${this.project.cabinet.depth}mm · 鼠标右键/中键或按「✋ 拖动画布」可上下左右平移 · 滚轮缩放 · 方向键/WASD平移`;
      },
    });
  }

  private handleComponentInteract(compId: string, action: 'toggle' | 'press' | 'release') {
    const comp = this.project.components.find(c => c.id === compId);
    const spec = comp ? getPartSpec(comp.model) : undefined;
    if (!comp || !spec) return;

    if (spec.category === 'mccb' || spec.category === 'mcb') comp.state.closed = !comp.state.closed;
    else if (spec.category === 'door_button') comp.state.pressed = action === 'press';
    else if (spec.category === 'door_estop') comp.state.latched = !comp.state.latched;
    else if (spec.category === 'door_selector') comp.state.position = (comp.state.position ?? 0) === 1 ? 0 : 1;
    else if (spec.category === 'thermal') comp.state.tripped = !comp.state.tripped;

    this.stepSimulation(0);
    if (this.leftTab === 'door') this.syncDoorPanelLive();
  }

  private addUserWire(from: WireEndpoint, to: WireEndpoint) {
    const exists = this.project.wires.some(
      w =>
        (w.from.compId === from.compId && w.from.termId === from.termId && w.to.compId === to.compId && w.to.termId === to.termId) ||
        (w.from.compId === to.compId && w.from.termId === to.termId && w.to.compId === from.compId && w.to.termId === from.termId)
    );
    if (exists) return;

    const nextNum = this.project.wires.length + 1;
    const wire: Wire = {
      id: `w_u_${Date.now()}_${nextNum}`,
      wireNo: `W${String(nextNum).padStart(3, '0')}`,
      from,
      to,
      color: this.activeWireColor,
      gauge: this.activeWireGauge,
    };
    this.project.wires.push(wire);
    this.selectedWireId = wire.id;
    this.scene.rebuildWires();
    this.scene.setSelectedWire(wire.id);
    this.renderWireCard();
    this.recheckAndRefreshUI();
  }

  private stopAutoWire() {
    if (this.autoWireTimer !== null) {
      window.clearInterval(this.autoWireTimer);
      this.autoWireTimer = null;
    }
  }

  private startAnimatedAutoWire() {
    this.stopAutoWire();
    const targetWires = buildWiresFromReference(this.project.components, this.project.referenceWires);
    const missingToAdd = targetWires.filter(tw => {
      return !this.project.wires.some(
        ew =>
          !ew.unplugged &&
          ((ew.from.compId === tw.from.compId && ew.from.termId === tw.from.termId && ew.to.compId === tw.to.compId && ew.to.termId === tw.to.termId) ||
            (ew.from.compId === tw.to.compId && ew.from.termId === tw.to.termId && ew.to.compId === tw.from.compId && ew.to.termId === tw.from.termId))
      );
    });
    this.project.wires.forEach(w => { w.unplugged = false; });

    if (missingToAdd.length === 0) {
      this.scene.rebuildWires();
      this.recheckAndRefreshUI();
      return;
    }

    let i = 0;
    this.autoWireTimer = window.setInterval(() => {
      if (i >= missingToAdd.length) {
        this.stopAutoWire();
        this.recheckAndRefreshUI();
        return;
      }
      this.project.wires.push(missingToAdd[i++]);
      this.scene.rebuildWires();
      this.updateWireCounter();
    }, 45);
  }

  private updateWireCounter() {
    const active = this.project.wires.filter(w => !w.unplugged).length;
    const total = this.project.referenceWires.length;
    this.elWireCounter.textContent = `${active} / ${total} 根线`;
  }

  private recheckAndRefreshUI() {
    this.lastCheck = checkWiringAgainstReference(this.project);
    this.updateWireCounter();
    this.stepSimulation(0);
    if (this.leftTab === 'wires') this.renderLeftPanel();
  }

  private renderWireCard() {
    const w = this.project.wires.find(x => x.id === this.selectedWireId);
    if (!w) {
      this.elWireCardWrap.innerHTML = '';
      return;
    }
    const fc = this.project.components.find(c => c.id === w.from.compId);
    const tc = this.project.components.find(c => c.id === w.to.compId);
    const pot = this.lastSolve.wirePotentials.get(w.id) ?? 'FLOATING';
    const potLabel = w.unplugged
      ? '已拔出 (断路)'
      : pot === 'AC_L' ? 'AC 220/380V' : pot === 'AC_N' ? 'AC 0V (N)' : pot === 'DC24' ? 'DC +24V' : pot === 'DC0' ? 'DC 0V' : pot === 'PE' ? 'PE 接地' : '悬空';

    this.elWireCardWrap.innerHTML = `
      <div class="wire-card">
        <div class="wire-card-head">
          <span>🔌 导线属性</span>
          <button class="btn sm" id="wc-close" style="height:22px;padding:0 6px;">✕</button>
        </div>
        <div class="wire-prop-row"><span>线号</span><input class="input" id="wc-wireno" value="${w.wireNo}" style="width:125px;height:24px;" /></div>
        <div class="wire-prop-row"><span>线径</span>
          <select class="select" id="wc-gauge" style="width:125px;height:24px;">
            ${WIRE_GAUGES.map(g => `<option value="${g}" ${g === w.gauge ? 'selected' : ''}>${g}</option>`).join('')}
          </select>
        </div>
        <div class="wire-prop-row"><span>起点</span><span class="wire-prop-val">${fc?.tag ?? '?'}:${w.from.termId}</span></div>
        <div class="wire-prop-row"><span>终点</span><span class="wire-prop-val">${tc?.tag ?? '?'}:${w.to.termId}</span></div>
        <div class="wire-prop-row"><span>长度</span><span class="wire-prop-val">${w.lengthMm ?? '--'} mm (3D实测)</span></div>
        <div class="wire-prop-row"><span>电位</span><span class="badge ${w.unplugged ? 'err' : pot === 'DC24' || pot === 'AC_L' ? 'on' : 'off'}">${potLabel}</span></div>
        ${w.note ? `<div class="section-sub" style="margin:6px 0 8px;">${w.note}</div>` : ''}
        <div class="row" style="margin-top:8px;">
          <button class="btn sm ${w.unplugged ? 'success' : 'warn'}" id="wc-unplug" style="flex:1;">${w.unplugged ? '🔌 插回端子' : '⚡ 拔线(故障注入)'}</button>
          <button class="btn sm danger" id="wc-delete">🗑 删除</button>
        </div>
      </div>
    `;

    document.getElementById('wc-close')!.onclick = () => { this.selectedWireId = null; this.scene.setSelectedWire(null); this.renderWireCard(); };
    document.getElementById('wc-wireno')!.addEventListener('change', ev => { w.wireNo = (ev.target as HTMLInputElement).value.trim() || w.wireNo; this.scene.rebuildWires(); });
    document.getElementById('wc-gauge')!.addEventListener('change', ev => { w.gauge = (ev.target as HTMLSelectElement).value; this.scene.rebuildWires(); });
    document.getElementById('wc-unplug')!.onclick = () => { w.unplugged = !w.unplugged; this.scene.rebuildWires(); this.renderWireCard(); this.recheckAndRefreshUI(); };
    document.getElementById('wc-delete')!.onclick = () => {
      this.project.wires = this.project.wires.filter(x => x.id !== w.id);
      this.selectedWireId = null;
      this.scene.rebuildWires();
      this.scene.setSelectedWire(null);
      this.renderWireCard();
      this.recheckAndRefreshUI();
    };
  }

  private renderLeftPanel() {
    if (this.leftTab === 'parts') this.renderPartsTab();
    else if (this.leftTab === 'door') this.renderDoorAndFieldTab();
    else this.renderWiresAndCheckTab();
  }

  private renderPartsTab() {
    const cab = this.project.cabinet;
    const selComp = this.project.components.find(c => c.id === this.selectedCompId);
    const parts = listAllParts().filter(p => {
      if (!this.partFilter) return true;
      const q = this.partFilter.toLowerCase();
      return p.model.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.nameZh.toLowerCase().includes(q);
    });

    this.elLeftBody.innerHTML = `
      <div class="section-card">
        <div class="section-title">📐 实际柜体与内板尺寸</div>
        <div class="section-sub">外柜 ${cab.outerWidth ?? cab.plateWidth + 80}×${cab.outerHeight ?? cab.plateHeight + 80}×${cab.depth} mm（支持手动微调）</div>
        <div class="form-grid">
          <div class="field"><label>内板宽 mm</label><input class="input" id="cab-w" type="number" min="400" max="1400" step="20" value="${cab.plateWidth}" /></div>
          <div class="field"><label>内板高 mm</label><input class="input" id="cab-h" type="number" min="500" max="1900" step="20" value="${cab.plateHeight}" /></div>
          <div class="field"><label>柜深 mm</label><input class="input" id="cab-d" type="number" min="220" max="650" step="20" value="${cab.depth}" /></div>
        </div>
        <button class="btn primary sm" id="btn-gen-cab" style="width:100%;">应用自定义尺寸</button>
      </div>

      <div class="section-card">
        <div class="section-title">🏷 按真实型号自动生成器件</div>
        <div class="section-sub">如 FX5U-32MT/ES、Easy521、3RT2016、VFD-2.2kW、SRV-0.75kW</div>
        <div class="row">
          <input class="input" id="custom-model-input" placeholder="输入真实型号..." />
          <button class="btn primary sm" id="btn-add-custom">放置</button>
        </div>
      </div>

      ${
        selComp
          ? `<div class="section-card" style="border-color:var(--accent);">
              <div class="section-title"><span>已选中：${selComp.tag}</span><button class="btn sm danger" id="btn-del-comp">删除</button></div>
              <div class="section-sub">${selComp.model} · (${selComp.x}, ${selComp.y}) mm</div>
              <div class="row">
                <input class="input" id="edit-comp-tag" value="${selComp.tag}" style="width:76px;" />
                <input class="input" id="edit-comp-label" value="${selComp.label ?? ''}" />
              </div>
            </div>`
          : ''
      }

      <div class="section-card">
        <div class="section-title">📦 工业元器件库 (${parts.length})</div>
        <input class="input" id="part-search" value="${this.partFilter}" placeholder="搜索西门子/三菱/汇川/施耐德..." style="margin-bottom:8px;" />
        ${parts
          .map(
            p => `
          <div class="part-item">
            <div class="part-info">
              <div class="part-model">${p.brand} ${p.model}</div>
              <div class="part-meta">${p.nameZh} · ${p.widthMm}×${p.heightMm}mm</div>
            </div>
            <button class="btn sm" data-add-model="${p.model}">+ 放置</button>
          </div>`
          )
          .join('')}
      </div>
    `;

    document.getElementById('btn-gen-cab')!.onclick = () => {
      const w = Number((document.getElementById('cab-w') as HTMLInputElement).value) || 720;
      const h = Number((document.getElementById('cab-h') as HTMLInputElement).value) || 920;
      const d = Number((document.getElementById('cab-d') as HTMLInputElement).value) || 300;
      this.project = resizeProjectCabinet(this.project, w, h, d);
      this.project.cabinet.outerWidth = w + 80;
      this.project.cabinet.outerHeight = h + 80;
      this.scene.setProject(this.project);
      this.scene.setCameraPreset('front');
      this.renderPartsTab();
    };

    document.getElementById('btn-add-custom')!.onclick = () => {
      const inp = document.getElementById('custom-model-input') as HTMLInputElement;
      if (!inp.value.trim()) return;
      this.placeComponentByModel(inp.value.trim());
      inp.value = '';
    };

    document.getElementById('part-search')!.addEventListener('input', ev => {
      this.partFilter = (ev.target as HTMLInputElement).value;
      this.renderPartsTab();
    });

    this.elLeftBody.querySelectorAll('[data-add-model]').forEach(btn => {
      btn.addEventListener('click', () => this.placeComponentByModel((btn as HTMLElement).dataset.addModel!));
    });

    if (selComp) {
      document.getElementById('edit-comp-tag')?.addEventListener('change', ev => {
        selComp.tag = (ev.target as HTMLInputElement).value.trim() || selComp.tag;
        this.scene.buildComponents();
        this.renderPartsTab();
      });
      document.getElementById('edit-comp-label')?.addEventListener('change', ev => {
        selComp.label = (ev.target as HTMLInputElement).value;
        this.scene.buildComponents();
      });
      document.getElementById('btn-del-comp')?.addEventListener('click', () => {
        this.project.components = this.project.components.filter(c => c.id !== selComp.id);
        this.project.wires = this.project.wires.filter(w => w.from.compId !== selComp.id && w.to.compId !== selComp.id);
        this.selectedCompId = null;
        this.scene.buildComponents();
        this.scene.rebuildWires();
        this.renderPartsTab();
        this.recheckAndRefreshUI();
      });
    }
  }

  private placeComponentByModel(rawModel: string) {
    const spec = resolveOrSynthesizePart(rawModel);
    let idx = 1;
    while (this.project.components.some(c => c.tag === `${spec.defaultTagPrefix}${idx}`)) idx++;
    const tag = `${spec.defaultTagPrefix}${idx}`;
    const cab = this.project.cabinet;
    let x = Math.round(cab.plateWidth * 0.5);
    let y = cab.rails[Math.min(1, cab.rails.length - 1)]?.y ?? Math.round(cab.plateHeight * 0.5);
    if (spec.mount === 'door') {
      y = Math.round(cab.plateHeight * 0.24);
    } else if (cab.rails.length > 0) {
      const counts = cab.rails.map(r => ({
        r,
        n: this.project.components.filter(c => c.mount !== 'door' && Math.abs(c.y - r.y) < 35).length,
      }));
      counts.sort((a, b) => a.n - b.n);
      y = counts[0].r.y;
      x = Math.min(counts[0].r.xEnd - 45, Math.max(counts[0].r.xStart + 45, Math.round(counts[0].r.xStart + 60 + counts[0].n * 72)));
    }
    const comp: PlacedComponent = {
      id: `c_${Date.now()}_${idx}`,
      tag,
      model: spec.model,
      x,
      y,
      mount: spec.mount,
      label: spec.nameZh.split(' ')[0].slice(0, 10),
      state: spec.category === 'mccb' || spec.category === 'mcb' ? { closed: true } : spec.category === 'door_selector' ? { position: 0 } : {},
    };
    this.project.components.push(comp);
    this.selectedCompId = comp.id;
    this.scene.buildComponents();
    this.renderPartsTab();
  }

  private renderDoorAndFieldTab() {
    const prof = getPlcProfile(this.powerState.config.plcProfileId);
    const di = (n: number) => (prof.brand === 'siemens' ? `I0.${n}` : `X${n}`);
    const dq = (n: number) => (prof.brand === 'siemens' ? `Q0.${n}` : `Y${n}`);

    this.elLeftBody.innerHTML = `
      <div class="section-card">
        <div class="section-title">
          <span>🎛 柜门快捷操作台</span>
          <span class="badge on" id="door-pwr-badge">24V OK</span>
        </div>
        <div class="section-sub">主控：${prof.brandZh} ${prof.model} · 与 3D 柜门 1:1 同步</div>
        <div class="door-panel-sim">
          <div class="lamp-row">
            <div class="sim-lamp"><div class="sim-lamp-bulb green" id="sim-hl1"></div><span>运行 HL1</span></div>
            <div class="sim-lamp"><div class="sim-lamp-bulb red" id="sim-hl2"></div><span>故障 HL2</span></div>
            <div class="sim-lamp"><div class="sim-lamp-bulb yellow" id="sim-hl3"></div><span>就绪 HL3</span></div>
            <button class="sim-push" id="sim-sb0"><span class="dot-swatch" style="background:#dc2626;border-color:#facc15;"></span><span>急停 SB0</span></button>
          </div>
          <div class="btn-row">
            <button class="sim-push" id="sim-sb1"><span class="dot-swatch" style="background:#16a34a;"></span><span>启动 SB1</span></button>
            <button class="sim-push" id="sim-sb2"><span class="dot-swatch" style="background:#dc2626;"></span><span>停止 SB2</span></button>
            <button class="sim-push" id="sim-sb3"><span class="dot-swatch" style="background:#2563eb;"></span><span>复位 SB3</span></button>
            <button class="sim-push" id="sim-sa1"><span class="dot-swatch" style="background:#94a3b8;"></span><span id="sim-sa1-lbl">自动 SA1</span></button>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-title">⚡ 柜内断路器快控</div>
        <div class="row" id="breaker-quick-row" style="flex-wrap:wrap;"></div>
      </div>

      <div class="section-card">
        <div class="section-title">🧪 现场输入仿真 & 故障注入</div>
        <div id="field-sim-list" data-di5="${di(5)}" data-di6="${di(6)}" data-di7="${di(7)}"></div>
      </div>

      <div class="section-card">
        <div class="section-title">📡 输出信号状态观察</div>
        <div id="output-obs-list" data-dq0="${dq(0)}" data-dq1="${dq(1)}" data-dq2="${dq(2)}" data-dq3="${dq(3)}" data-dq4="${dq(4)}"></div>
      </div>
    `;

    const bindMomentary = (elId: string, tag: string) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const findId = () => this.project.components.find(c => c.tag === tag)?.id;
      el.addEventListener('pointerdown', () => { const id = findId(); if (id) this.handleComponentInteract(id, 'press'); });
      const release = () => { const id = findId(); if (id) setTimeout(() => this.handleComponentInteract(id, 'release'), 140); };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointerleave', release);
    };

    bindMomentary('sim-sb1', 'SB1');
    bindMomentary('sim-sb2', 'SB2');
    bindMomentary('sim-sb3', 'SB3');
    document.getElementById('sim-sb0')!.onclick = () => { const id = this.project.components.find(c => c.tag === 'SB0')?.id; if (id) this.handleComponentInteract(id, 'toggle'); };
    document.getElementById('sim-sa1')!.onclick = () => { const id = this.project.components.find(c => c.tag === 'SA1')?.id; if (id) this.handleComponentInteract(id, 'toggle'); };
    this.syncDoorPanelLive();
  }

  private syncDoorPanelLive() {
    if (this.leftTab !== 'door') return;
    const byTag = new Map(this.project.components.map(c => [c.tag, c]));

    const pwrBadge = document.getElementById('door-pwr-badge');
    if (pwrBadge) {
      pwrBadge.className = `badge ${this.lastSolve.plcPowered ? 'on' : 'err'}`;
      pwrBadge.textContent = this.lastSolve.plcPowered ? 'PLC 24V ON' : 'PLC 未供电';
    }
    document.getElementById('sim-hl1')?.classList.toggle('on', !!byTag.get('HL1')?.state.energized);
    document.getElementById('sim-hl2')?.classList.toggle('on', !!byTag.get('HL2')?.state.energized);
    document.getElementById('sim-hl3')?.classList.toggle('on', !!byTag.get('HL3')?.state.energized);
    document.getElementById('sim-sb0')?.classList.toggle('estop-tripped', !!byTag.get('SB0')?.state.latched);
    const sa1Lbl = document.getElementById('sim-sa1-lbl');
    if (sa1Lbl) sa1Lbl.textContent = (byTag.get('SA1')?.state.position ?? 0) === 1 ? '自动 SA1' : '手动 SA1';

    const brkRow = document.getElementById('breaker-quick-row');
    if (brkRow) {
      const breakers = this.project.components.filter(c => {
        const s = getPartSpec(c.model);
        return s?.category === 'mccb' || s?.category === 'mcb';
      });
      brkRow.innerHTML = breakers
        .slice(0, 6)
        .map(b => `<button class="btn sm ${b.state.closed ? 'success' : 'danger'}" data-brk="${b.id}">${b.tag}:${b.state.closed ? '合' : '分'}</button>`)
        .join('');
      brkRow.querySelectorAll('[data-brk]').forEach(btn => {
        btn.addEventListener('click', () => this.handleComponentInteract((btn as HTMLElement).dataset.brk!, 'toggle'));
      });
    }

    const fieldList = document.getElementById('field-sim-list');
    if (fieldList) {
      const fr1 = byTag.get('FR1');
      const fbk = this.project.fieldDevices.find(f => f.id === 'fd_fbk');
      const sq1 = this.project.fieldDevices.find(f => f.id === 'fd_sq1');
      const di5 = fieldList.dataset.di5 || 'I0.5';
      const di6 = fieldList.dataset.di6 || 'I0.6';
      const di7 = fieldList.dataset.di7 || 'I0.7';
      fieldList.innerHTML = `
        ${fbk ? `<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">KM1 投运反馈 (${di5})</div><div class="part-meta">断开测试 5s 启动超时</div></div><button class="btn sm ${fbk.faultOpen ? 'danger' : 'success'}" id="btn-fd-fbk">${fbk.faultOpen ? '⚠ 已断开' : '正常闭合'}</button></div>` : ''}
        ${sq1 ? `<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">SQ1 现场到位 (${di7})</div><div class="part-meta">自动模式触发 KA1</div></div><button class="btn sm ${sq1.active ? 'success' : ''}" id="btn-fd-sq1">${sq1.active ? '● 触发(1)' : '○ 未触发(0)'}</button></div>` : ''}
        ${fr1 ? `<div class="signal-row"><div><div style="font-weight:600;font-size:12px;">FR1 热继保护 (${di6})</div><div class="part-meta">95-96 常闭触点</div></div><button class="btn sm ${fr1.state.tripped ? 'danger' : 'success'}" id="btn-fd-fr1">${fr1.state.tripped ? '⚠ 过载脱扣' : '正常'}</button></div>` : ''}
      `;
      document.getElementById('btn-fd-fbk')?.addEventListener('click', () => { if (fbk) { fbk.faultOpen = !fbk.faultOpen; this.stepSimulation(0); this.syncDoorPanelLive(); } });
      document.getElementById('btn-fd-sq1')?.addEventListener('click', () => { if (sq1) { sq1.active = !sq1.active; this.stepSimulation(0); this.syncDoorPanelLive(); } });
      document.getElementById('btn-fd-fr1')?.addEventListener('click', () => { if (fr1) this.handleComponentInteract(fr1.id, 'toggle'); });
    }

    const obsList = document.getElementById('output-obs-list');
    if (obsList) {
      const items = [
        { tag: 'KM1', title: `主接触器 KM1 (${obsList.dataset.dq0})`, on: !!byTag.get('KM1')?.state.energized },
        { tag: 'KA1', title: `辅助继电器 KA1 (${obsList.dataset.dq1})`, on: !!byTag.get('KA1')?.state.energized },
        { tag: 'HL1', title: `绿色运行灯 HL1 (${obsList.dataset.dq2})`, on: !!byTag.get('HL1')?.state.energized },
        { tag: 'HL2', title: `红色故障灯 HL2 (${obsList.dataset.dq3})`, on: !!byTag.get('HL2')?.state.energized },
        { tag: 'HL3', title: `黄色就绪灯 HL3 (${obsList.dataset.dq4})`, on: !!byTag.get('HL3')?.state.energized },
      ];
      obsList.innerHTML = items
        .map(it => `<div class="signal-row"><span style="font-size:12px;">${it.title}</span><span class="badge ${it.on ? (it.tag === 'HL2' ? 'err' : 'on') : 'off'}">${it.on ? '吸合 / 亮' : '释放 / 灭'}</span></div>`)
        .join('');
    }
  }

  private renderWiresAndCheckTab() {
    const chk = this.lastCheck;
    const byId = new Map(this.project.components.map(c => [c.id, c]));
    this.elLeftBody.innerHTML = `
      <div class="check-banner ${chk.allPassed ? 'pass' : 'fail'}">
        <span>${chk.allPassed ? '✅ 校线通过' : '⚠ 校线存在差异'}</span>
        <span style="font-family:var(--font-mono);">${chk.passedCount} / ${chk.totalExpected} 正确</span>
      </div>
      ${
        chk.ruleWarnings.length > 0
          ? `<div class="section-card" style="border-color:var(--red);">${chk.ruleWarnings.map(w => `<div class="section-sub" style="color:#fca5a5;">• ${w.message}</div>`).join('')}</div>`
          : ''
      }
      <div class="section-card">
        <div class="section-title"><span>已接导线清单 (${this.project.wires.length})</span><span class="part-meta">点击选中</span></div>
        ${this.project.wires
          .map(w => {
            const fc = byId.get(w.from.compId);
            const tc = byId.get(w.to.compId);
            const pot = this.lastSolve.wirePotentials.get(w.id) ?? 'FLOATING';
            return `<div class="wire-list-item ${w.id === this.selectedWireId ? 'selected' : ''}" data-wid="${w.id}">
              <span class="wire-color-bar" style="background:${w.unplugged ? '#ef4444' : w.color}"></span>
              <div class="part-info">
                <div class="part-model">${w.wireNo} · ${fc?.tag ?? '?'}:${w.from.termId} → ${tc?.tag ?? '?'}:${w.to.termId}</div>
                <div class="part-meta">${w.gauge} · ${w.lengthMm ?? '--'}mm · ${w.unplugged ? '已拔出' : pot}</div>
              </div>
            </div>`;
          })
          .join('')}
      </div>
    `;
    this.elLeftBody.querySelectorAll('[data-wid]').forEach(el => {
      el.addEventListener('click', () => {
        const wid = (el as HTMLElement).dataset.wid!;
        this.selectedWireId = wid;
        this.scene.setSelectedWire(wid);
        this.renderWireCard();
        this.renderWiresAndCheckTab();
      });
    });
  }

  private renderRightPanel() {
    if (this.ladMonitor) {
      this.ladMonitor.destroy();
      this.ladMonitor = null;
    }

    if (this.rightTab === 'lad') {
      const blocks = this.plc.getBlocks();
      const prof = getPlcProfile(this.powerState.config.plcProfileId);

      if (blocks.length === 0) {
        // Program-free hardware wiring & I/O commissioning view!
        const tags = this.plc.getTags();
        const diTags = tags.filter(t => t.address.includes('I') || t.address.startsWith('X'));
        const dqTags = tags.filter(t => t.address.includes('Q') || t.address.startsWith('Y'));

        this.elRightBody.innerHTML = `
          <div class="section-card" style="border-color:rgba(16,217,160,0.5);">
            <div class="section-title">
              <span>🔌 纯硬件接线与 I/O 查点模式（无 PLC 程序）</span>
              <span class="badge on">免程序</span>
            </div>
            <div class="section-sub">
              当前 PLC（<b>${prof.brandZh} ${prof.model}</b>）未载入任何用户程序。你可以完全自由地按所选元器件完成接线、校线，并通过下方直接点动输出点测试每个接触器 / 继电器 / 指示灯接线是否通畅；随时导入你的程序即可立即进入梯形图监控。
            </div>
            <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px;">
              <button class="btn sm primary" id="btn-empty-import">📂 导入我的 PLC 程序</button>
              <button class="btn sm" id="btn-empty-scl">✍ 编写 ST / SCL</button>
              <button class="btn sm success" id="btn-empty-sample">▶ 载入 ${prof.brandZh.split(' ')[0]} 启停示例</button>
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">📥 实时输入信号监视 (DI · 反映物理接线状态)</div>
            <div class="section-sub">合上断路器并按下柜门按钮或接通 24V 线，对应输入点会实时变绿</div>
            <div class="no-prog-grid" id="noprog-di-grid">
              ${diTags
                .map(
                  t => `<div class="io-chip-btn ${t.value ? 'on' : ''}" data-np-di="${t.address}">
                    <span>${t.address}</span>
                    <span style="font-size:10px;opacity:0.8;">${t.value ? 'ON 24V' : 'OFF'}</span>
                  </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="section-card">
            <div class="section-title">
              <span>📤 手动点动输出测线 (DO · 点击直接发 24V)</span>
              <button class="btn sm warn" id="btn-noprog-alloff">全部断开</button>
            </div>
            <div class="section-sub">无需写程序，直接点击下方任意输出端子即可给对应 3D 端子送 24V，验证 KM / KA / 指示灯接线</div>
            <div class="no-prog-grid" id="noprog-dq-grid">
              ${dqTags
                .map(
                  t => `<button class="io-chip-btn ${t.value ? 'on' : ''}" data-np-dq="${t.address}">
                    <span>${t.address}</span>
                    <span style="font-size:10px;">${t.value ? '● 输出 24V' : '○ 断开'}</span>
                  </button>`
                )
                .join('')}
            </div>
          </div>
        `;

        document.getElementById('btn-empty-import')!.onclick = () => this.fileInputPlc.click();
        document.getElementById('btn-empty-scl')!.onclick = () => {
          this.rightTab = 'scl';
          this.syncTabButtons();
          this.renderRightPanel();
        };
        document.getElementById('btn-empty-sample')!.onclick = () => {
          this.loadBrandPlcProgram(prof.brand);
          this.renderRightPanel();
          this.showToast(`▶ 已载入 ${prof.brandZh} 启停与超时报警示例程序`);
        };
        document.getElementById('btn-noprog-alloff')!.onclick = () => {
          this.plc.clearForces();
          dqTags.forEach(t => this.plc.writeBit(t.address, false));
          this.stepSimulation(0);
          this.renderRightPanel();
        };
        this.elRightBody.querySelectorAll('[data-np-dq]').forEach(btn => {
          btn.addEventListener('click', () => {
            const addr = (btn as HTMLElement).dataset.npDq!;
            const next = !this.plc.readBit(addr);
            this.plc.writeBit(addr, next);
            this.stepSimulation(0);
            this.syncNoProgramIoGrid();
          });
        });
        return;
      }

      this.elRightBody.innerHTML = `
        <div class="row" style="margin-bottom:8px;">
          <select class="select" id="lad-block-select" style="flex:1;">
            ${blocks.map(b => `<option value="${b.name}" ${b.name === this.selectedBlockName ? 'selected' : ''}>${b.type} ${b.name} (${b.language})</option>`).join('')}
          </select>
          <button class="btn sm warn" id="btn-clear-plc-2" title="清空当前程序，切回纯接线模式">清空程序</button>
          <button class="btn sm" id="btn-import-plc-2">导入程序</button>
        </div>
        <div id="lad-monitor-host"></div>
      `;
      const sel = document.getElementById('lad-block-select') as HTMLSelectElement;
      sel.onchange = () => { this.selectedBlockName = sel.value; this.ladMonitor?.setBlock(sel.value); };
      document.getElementById('btn-import-plc-2')!.onclick = () => this.fileInputPlc.click();
      document.getElementById('btn-clear-plc-2')!.onclick = () => this.clearPlcProgram();
      this.ladMonitor = renderLadMonitor(document.getElementById('lad-monitor-host')!, this.plc, this.selectedBlockName);
    } else if (this.rightTab === 'io') {
      this.renderIoWatchTable();
    } else {
      this.renderSclEditorTab();
    }
  }

  private renderIoWatchTable() {
    const tags = this.plc.getTags();
    this.elRightBody.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <span class="section-sub" style="margin:0;">实时监控与点位强制（支持西门子 I/Q、三菱/汇川 X/Y）</span>
        <button class="btn sm warn" id="btn-clear-forces">解除全部强制</button>
      </div>
      <table class="io-table">
        <thead><tr><th>符号名</th><th>地址</th><th>当前值</th><th>强制调试</th></tr></thead>
        <tbody id="io-watch-tbody">
          ${tags
            .map(
              t => `<tr data-addr="${t.address}">
                <td title="${t.comment}">${t.name}</td>
                <td style="color:#94a3b8;">${t.address}</td>
                <td class="io-val-cell"><span class="badge ${t.value ? 'on' : 'off'}">${t.value ? 'TRUE' : 'FALSE'}</span></td>
                <td>
                  <div class="row" style="gap:3px;">
                    <button class="btn sm" data-f1="${t.address}" style="height:21px;padding:0 5px;">1</button>
                    <button class="btn sm" data-f0="${t.address}" style="height:21px;padding:0 5px;">0</button>
                    <button class="btn sm ${t.forced ? 'warn' : ''}" data-fu="${t.address}" style="height:21px;padding:0 5px;">解</button>
                  </div>
                </td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table>
    `;
    document.getElementById('btn-clear-forces')!.onclick = () => { this.plc.clearForces(); this.renderIoWatchTable(); };
    this.elRightBody.querySelectorAll('[data-f1]').forEach(b => b.addEventListener('click', () => { this.plc.forceBit((b as HTMLElement).dataset.f1!, true); this.renderIoWatchTable(); }));
    this.elRightBody.querySelectorAll('[data-f0]').forEach(b => b.addEventListener('click', () => { this.plc.forceBit((b as HTMLElement).dataset.f0!, false); this.renderIoWatchTable(); }));
    this.elRightBody.querySelectorAll('[data-fu]').forEach(b => b.addEventListener('click', () => { this.plc.unforceBit((b as HTMLElement).dataset.fu!); this.renderIoWatchTable(); }));
  }

  private syncIoWatchValues() {
    if (this.rightTab !== 'io') return;
    const tbody = document.getElementById('io-watch-tbody');
    if (!tbody) return;
    const map = new Map(this.plc.getTags().map(t => [t.address, t]));
    tbody.querySelectorAll('tr[data-addr]').forEach(tr => {
      const t = map.get((tr as HTMLElement).dataset.addr!);
      const cell = tr.querySelector('.io-val-cell');
      if (t && cell) {
        cell.innerHTML = `<span class="badge ${t.value ? 'on' : 'off'}">${t.value ? 'TRUE' : 'FALSE'}</span>${t.forced ? ' <span class="badge warn">F</span>' : ''}`;
      }
    });
  }

  private renderSclEditorTab() {
    this.elRightBody.innerHTML = `
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <span class="section-sub" style="margin:0;">支持西门子 SCL / 三菱与汇川 ST 结构化文本，一键下载运行</span>
        <button class="btn sm primary" id="btn-download-scl">⬇ 下载到 PLC</button>
      </div>
      <textarea class="scl-editor" id="scl-textarea" spellcheck="false"></textarea>
      <div id="scl-diag" style="margin-top:8px;"></div>
    `;
    const ta = document.getElementById('scl-textarea') as HTMLTextAreaElement;
    ta.value = this.sclDraft;
    ta.addEventListener('input', () => { this.sclDraft = ta.value; });
    document.getElementById('btn-download-scl')!.onclick = () => {
      this.sclDraft = ta.value;
      const diags = this.plc.loadSclSource(this.sclDraft, 'Main.scl');
      const errs = diags.filter(d => d.severity === 'error');
      const diagEl = document.getElementById('scl-diag')!;
      if (errs.length > 0) {
        diagEl.innerHTML = errs.map(e => `<div class="section-sub" style="color:#fca5a5;">❌ ${e.message}</div>`).join('');
      } else {
        this.hasCustomImportedProgram = true;
        this.plc.start();
        const bs = this.plc.getBlocks();
        this.selectedBlockName = bs.find(b => b.type === 'OB')?.name ?? bs[0]?.name ?? 'Main';
        diagEl.innerHTML = `<div class="section-sub" style="color:var(--teal);">✅ 已下载并启动扫描！</div>`;
        this.showToast('✅ 已将 ST/SCL 程序下载到 PLC 并启动扫描');
      }
    };
  }

  private collectPlcOutputs(): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    for (const c of this.project.components) {
      const spec = getPartSpec(c.model);
      if (!spec || (spec.category !== 'plc' && spec.category !== 'plc_io')) continue;
      for (const t of spec.terminals) {
        if (t.role === 'dq' && t.plcAddr) out[t.plcAddr] = this.plc.readBit(t.plcAddr);
      }
    }
    return out;
  }

  private stepSimulation(dtMs: number) {
    const prevOut = this.collectPlcOutputs();
    let res = solveCircuit(this.project, prevOut, this.plc.isRunning());
    for (const [addr, val] of Object.entries(res.plcInputs)) this.plc.writeBit(addr, val);
    if (res.plcPowered && this.plc.isRunning() && !res.shortCircuit && dtMs > 0) this.plc.scan(dtMs);
    const nextOut = this.collectPlcOutputs();
    res = solveCircuit(this.project, nextOut, res.plcPowered && this.plc.isRunning());
    this.lastSolve = res;

    if (this.mainTab === 'studio3d') {
      this.scene.refreshLiveStates(res.wirePotentials, res.nodePotentials);
      this.updateStatusIndicators();
      this.ladMonitor?.update();
      this.syncNoProgramIoGrid();
      this.syncDoorPanelLive();
      this.syncIoWatchValues();
    }
  }

  private syncNoProgramIoGrid() {
    if (this.rightTab !== 'lad' || this.plc.hasProgram()) return;
    const diGrid = document.getElementById('noprog-di-grid');
    if (diGrid) {
      diGrid.querySelectorAll('[data-np-di]').forEach(el => {
        const addr = (el as HTMLElement).dataset.npDi!;
        const on = this.plc.readBit(addr);
        el.classList.toggle('on', on);
        const span = el.querySelectorAll('span')[1];
        if (span) span.textContent = on ? 'ON 24V' : 'OFF';
      });
    }
    const dqGrid = document.getElementById('noprog-dq-grid');
    if (dqGrid) {
      dqGrid.querySelectorAll('[data-np-dq]').forEach(el => {
        const addr = (el as HTMLElement).dataset.npDq!;
        const on = this.plc.readBit(addr);
        el.classList.toggle('on', on);
        const span = el.querySelectorAll('span')[1];
        if (span) span.textContent = on ? '● 输出 24V' : '○ 断开';
      });
    }
  }

  private updateStatusIndicators() {
    const pillText = document.getElementById('plc-pill-text');
    const powered = this.lastSolve.plcPowered;
    const running = this.plc.isRunning();
    const hasProg = this.plc.hasProgram();
    this.elPlcPill.classList.toggle('running', powered && running && !this.lastSolve.shortCircuit);
    this.elPlcPill.classList.toggle('nopower', !powered);
    if (pillText) {
      pillText.textContent = !powered
        ? 'CPU 断电'
        : this.lastSolve.shortCircuit
          ? 'CPU 短路'
          : !hasProg
            ? '无程序(I/O查点)'
            : running
              ? `RUN · ${this.plc.getScanCount()}`
              : 'STOP';
    }

    if (this.lastSolve.shortCircuit) {
      this.elFaultBanner.style.display = 'flex';
      this.elFaultBanner.textContent = `⚠ ${this.lastSolve.warnings[0]?.message ?? '电路短路！'}`;
    } else if (this.plc.readBit('M0.2')) {
      this.elFaultBanner.style.display = 'flex';
      this.elFaultBanner.textContent = '⚠ 启动超时报警：发出 KM1 命令 5.0s 内未收到运行反馈！请恢复反馈后按“复位 SB3”';
    } else if (this.plc.readBit('M0.3')) {
      this.elFaultBanner.style.display = 'flex';
      this.elFaultBanner.textContent = '⚠ 热过载报警：FR1 热继电器脱扣！请复位 FR1 后按“复位 SB3”';
    } else {
      this.elFaultBanner.style.display = 'none';
    }
  }

  private startSimLoop() {
    let last = performance.now();
    window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(120, Math.max(10, now - last));
      last = now;
      this.stepSimulation(dt);
    }, 50);
  }
}

new UnifiedCabinetApp();
