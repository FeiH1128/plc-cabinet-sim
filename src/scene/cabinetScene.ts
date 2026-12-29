import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  PlacedComponent,
  PotentialType,
  ProjectData,
  TerminalDef,
  Wire,
  WireEndpoint,
} from '../types';
import { getPartSpec } from '../catalog/partsCatalog';
import {
  createLegendPlateTexture,
  createWireLabelTexture,
  getComponentFaceTexture,
} from '../catalog/textures';
import {
  findTerminalDef,
  getTerminalCabinetCoords,
  routeWireInDucts,
} from './wireRouter';

export type SceneMode = 'wire' | 'pan' | 'layout';
export type CameraPreset = 'front' | 'door' | 'iso' | 'plc';

const MM = 0.01; // 100 mm = 1 Three.js unit

export interface SceneCallbacks {
  onTerminalConnect: (from: WireEndpoint, to: WireEndpoint) => void;
  onWireSelect: (wireId: string | null) => void;
  onComponentSelect: (compId: string | null) => void;
  onComponentInteract: (compId: string, action: 'toggle' | 'press' | 'release') => void;
  onComponentMove: (compId: string, x: number, y: number) => void;
  onHoverInfo: (info: string | null) => void;
}

interface CompVisual {
  group: THREE.Group;
  frontMat?: THREE.MeshStandardMaterial;
  lampMat?: THREE.MeshStandardMaterial;
  handleMesh?: THREE.Object3D;
  estopCap?: THREE.Object3D;
  selectorKnob?: THREE.Object3D;
  terminalMeshes: Map<string, THREE.Mesh>;
}

interface WireVisual {
  group: THREE.Group;
  tubeMesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
}

export class CabinetScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();

  private rootGroup = new THREE.Group();
  private enclosureGroup = new THREE.Group();
  private doorPivot = new THREE.Group();
  private plateCompGroup = new THREE.Group();
  private doorCompGroup = new THREE.Group();
  private wiresGroup = new THREE.Group();
  private previewGroup = new THREE.Group();
  private dimensionGroup = new THREE.Group();
  private showDimensions = true;

  private compVisuals = new Map<string, CompVisual>();
  private wireVisuals = new Map<string, WireVisual>();
  private terminalHitTargets: THREE.Mesh[] = [];
  private componentHitTargets: THREE.Object3D[] = [];
  private wireHitTargets: THREE.Mesh[] = [];

  private project: ProjectData;
  private callbacks: SceneCallbacks;
  private mode: SceneMode = 'wire';

  private doorTargetAngle = (108 * Math.PI) / 180; // open by default for wiring
  private doorCurrentAngle = (108 * Math.PI) / 180;
  private pendingStart: WireEndpoint | null = null;
  private hoveredTerminal: WireEndpoint | null = null;
  private selectedWireId: string | null = null;
  private selectedCompId: string | null = null;
  private showLiveVoltage = true;
  private lastWirePotentials = new Map<string, PotentialType>();
  private lastNodePotentials = new Map<string, Set<PotentialType>>();

  // Dragging in layout mode
  private draggingCompId: string | null = null;
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private pressedCompId: string | null = null;
  private pointerDownPos = new THREE.Vector2();
  private animFrameId = 0;
  private disposed = false;
  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, project: ProjectData, callbacks: SceneCallbacks) {
    this.container = container;
    this.project = project;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c121b');

    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 300);
    this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 120);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.panSpeed = 1.25;
    this.controls.minDistance = 1.5;
    this.controls.maxDistance = 60;
    // CAD-friendly controls: Middle drag & Right drag both pan smoothly up/down/left/right!
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.PAN,
      RIGHT: THREE.MOUSE.PAN,
    };
    this.renderer.domElement.addEventListener('contextmenu', ev => ev.preventDefault());

    this.setupLighting();
    this.setupEnvironment();

    this.rootGroup.add(this.enclosureGroup);
    this.rootGroup.add(this.plateCompGroup);
    this.rootGroup.add(this.doorPivot);
    this.doorPivot.add(this.doorCompGroup);
    this.rootGroup.add(this.wiresGroup);
    this.rootGroup.add(this.previewGroup);
    this.rootGroup.add(this.dimensionGroup);
    this.scene.add(this.rootGroup);

    this.rebuildAll();
    this.setCameraPreset('front');

    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(container);
    this.animate();
  }

  private setupLighting() {
    const hemi = new THREE.HemisphereLight('#dbeafe', '#1e293b', 0.95);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#ffffff', 1.45);
    key.position.set(6, 10, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 40;
    const d = 10;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight('#93c5fd', 0.55);
    fill.position.set(-10, 4, 8);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight('#38bdf8', 0.3);
    rim.position.set(0, 8, -10);
    this.scene.add(rim);
  }

  private setupEnvironment() {
    // Subtle dark workshop floor grid below cabinet
    const grid = new THREE.GridHelper(32, 32, '#1e3a5f', '#152232');
    grid.position.y = -0.6;
    this.scene.add(grid);
  }

  public setProject(project: ProjectData) {
    this.project = project;
    this.pendingStart = null;
    this.clearPreview();
    this.rebuildAll();
  }

  public setMode(mode: SceneMode) {
    this.mode = mode;
    this.pendingStart = null;
    this.clearPreview();
    this.draggingCompId = null;
    this.controls.enabled = true;
    this.controls.mouseButtons = {
      LEFT: mode === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.PAN,
      RIGHT: THREE.MOUSE.PAN,
    };
    this.renderer.domElement.style.cursor = mode === 'pan' ? 'grab' : mode === 'layout' ? 'move' : 'default';
  }

  public setDoorOpen(open: boolean) {
    this.doorTargetAngle = open ? (108 * Math.PI) / 180 : 0;
  }

  public isDoorOpen(): boolean {
    return this.doorTargetAngle > 0.2;
  }

  public setShowLiveVoltage(show: boolean) {
    this.showLiveVoltage = show;
    this.refreshLiveStates(this.lastWirePotentials, this.lastNodePotentials);
  }

  public setShowDimensions(show: boolean) {
    this.showDimensions = show;
    this.dimensionGroup.visible = show;
  }

  public isShowingDimensions(): boolean {
    return this.showDimensions;
  }

  public setSelectedWire(wireId: string | null) {
    this.selectedWireId = wireId;
    this.refreshWireHighlights();
  }

  public setSelectedComp(compId: string | null) {
    this.selectedCompId = compId;
  }

  public setCameraPreset(preset: CameraPreset) {
    const W = this.project.cabinet.plateWidth * MM;
    const H = this.project.cabinet.plateHeight * MM;
    const D = this.project.cabinet.depth * MM;
    const midY = H / 2;

    if (preset === 'front') {
      this.setDoorOpen(true);
      this.controls.target.set(0.35, midY + 0.15, 0.3);
      this.camera.position.set(0.35, midY + 0.15, Math.max(W * 1.15, H) * 1.72 + D * 0.45);
    } else if (preset === 'door') {
      this.setDoorOpen(false);
      this.controls.target.set(0, midY, D);
      this.camera.position.set(0, midY, D + Math.max(W, H) * 1.48);
    } else if (preset === 'iso') {
      this.controls.target.set(0, midY, D * 0.4);
      this.camera.position.set(W * 1.15, midY + H * 0.28, Math.max(W, H) * 1.55);
    } else if (preset === 'plc') {
      this.setDoorOpen(true);
      const plc = this.project.components.find(c => getPartSpec(c.model)?.category === 'plc');
      if (plc) {
        const px = (plc.x - this.project.cabinet.plateWidth / 2) * MM;
        const py = plc.y * MM;
        this.controls.target.set(px + 0.5, py, 0.4);
        this.camera.position.set(px + 0.5, py + 0.2, 4.6);
      } else {
        this.setCameraPreset('front');
      }
    }
    this.controls.update();
  }

  public rebuildAll() {
    this.buildEnclosure();
    this.buildDimensionRulers();
    this.buildComponents();
    this.rebuildWires();
  }

  private createDimLabelSprite(text: string, bgColor = '#0f172a', textColor = '#38bdf8'): THREE.Sprite {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 84;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(4, 4, 504, 76, 12);
    ctx.fill();
    ctx.strokeStyle = textColor;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 44);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.3, 0.38, 1);
    return sp;
  }

  private buildDimensionRulers() {
    this.clearGroup(this.dimensionGroup);
    this.dimensionGroup.visible = this.showDimensions;
    const cab = this.project.cabinet;
    const W = cab.plateWidth * MM;
    const H = cab.plateHeight * MM;
    const D = cab.depth * MM;
    const outerW = (cab.outerWidth ?? cab.plateWidth + 80);
    const outerH = (cab.outerHeight ?? cab.plateHeight + 80);
    const pad = 0.24;
    const ow = W + pad * 2;
    const oh = H + pad * 2;

    const lineMat = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85 });
    const addLine = (p1: THREE.Vector3, p2: THREE.Vector3) => {
      const geo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      this.dimensionGroup.add(new THREE.Line(geo, lineMat));
    };

    // Top width dimension bar
    const topY = H + pad + 0.38;
    addLine(new THREE.Vector3(-ow / 2, topY, 0), new THREE.Vector3(ow / 2, topY, 0));
    addLine(new THREE.Vector3(-ow / 2, H + pad + 0.06, 0), new THREE.Vector3(-ow / 2, topY + 0.12, 0));
    addLine(new THREE.Vector3(ow / 2, H + pad + 0.06, 0), new THREE.Vector3(ow / 2, topY + 0.12, 0));
    const topLbl = this.createDimLabelSprite(`外柜宽 ${outerW} mm · 内板 ${cab.plateWidth} mm`);
    topLbl.position.set(0, topY + 0.28, 0.1);
    this.dimensionGroup.add(topLbl);

    // Right height dimension bar
    const rightX = ow / 2 + 0.38;
    addLine(new THREE.Vector3(rightX, -pad, 0), new THREE.Vector3(rightX, H + pad, 0));
    addLine(new THREE.Vector3(ow / 2 + 0.06, -pad, 0), new THREE.Vector3(rightX + 0.12, -pad, 0));
    addLine(new THREE.Vector3(ow / 2 + 0.06, H + pad, 0), new THREE.Vector3(rightX + 0.12, H + pad, 0));
    const rightLbl = this.createDimLabelSprite(`高 ${outerH} mm (内板 ${cab.plateHeight})`);
    rightLbl.position.set(rightX + 1.15, H / 2, 0.1);
    this.dimensionGroup.add(rightLbl);

    // Right-bottom depth dimension bar
    const depY = -pad - 0.18;
    addLine(new THREE.Vector3(ow / 2 + 0.15, depY, -0.18), new THREE.Vector3(ow / 2 + 0.15, depY, D));
    const depLbl = this.createDimLabelSprite(`柜深 ${cab.depth} mm`, '#0f172a', '#10d9a0');
    depLbl.scale.set(1.5, 0.32, 1);
    depLbl.position.set(ow / 2 + 0.95, depY - 0.1, D / 2);
    this.dimensionGroup.add(depLbl);
  }

  private clearGroup(g: THREE.Group) {
    while (g.children.length > 0) {
      g.remove(g.children[0]);
    }
  }

  private buildEnclosure() {
    this.clearGroup(this.enclosureGroup);
    // Keep doorCompGroup inside doorPivot, only remove non-doorCompGroup children from doorPivot
    for (let i = this.doorPivot.children.length - 1; i >= 0; i--) {
      if (this.doorPivot.children[i] !== this.doorCompGroup) {
        this.doorPivot.remove(this.doorPivot.children[i]);
      }
    }

    const cab = this.project.cabinet;
    const W = cab.plateWidth * MM;
    const H = cab.plateHeight * MM;
    const D = cab.depth * MM;
    const pad = 0.24; // 24mm clearance around backplate
    const outerW = W + pad * 2;
    const outerH = H + pad * 2;
    const wall = 0.08;

    const shellMat = new THREE.MeshStandardMaterial({
      color: '#aeb6bf', // RAL 7035 industrial light grey
      roughness: 0.52,
      metalness: 0.25,
    });
    const darkInteriorMat = new THREE.MeshStandardMaterial({
      color: '#7f8a96',
      roughness: 0.6,
      metalness: 0.2,
    });
    const plateMat = new THREE.MeshStandardMaterial({
      color: '#cfd6de', // Galvanized steel mounting backplate
      roughness: 0.42,
      metalness: 0.48,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: '#d4dce5',
      roughness: 0.3,
      metalness: 0.85,
    });
    const ductMat = new THREE.MeshStandardMaterial({
      color: '#8896a6', // Industrial PVC grey wire duct
      roughness: 0.62,
      metalness: 0.08,
    });
    const ductSlotMat = new THREE.MeshStandardMaterial({
      color: '#3b4654',
      roughness: 0.85,
      metalness: 0.05,
    });

    // Outer cabinet box walls (back, top, bottom, left, right)
    const addBox = (
      parent: THREE.Object3D,
      bw: number,
      bh: number,
      bd: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      cast = true
    ) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    const midY = H / 2;
    // Rear cabinet wall
    addBox(this.enclosureGroup, outerW, outerH, wall, 0, midY, -0.18, shellMat);
    // Left wall
    addBox(this.enclosureGroup, wall, outerH, D + 0.18, -outerW / 2 + wall / 2, midY, D / 2 - 0.09, shellMat);
    // Right wall
    addBox(this.enclosureGroup, wall, outerH, D + 0.18, outerW / 2 - wall / 2, midY, D / 2 - 0.09, shellMat);
    // Top roof
    addBox(this.enclosureGroup, outerW, wall, D + 0.18, 0, H + pad - wall / 2, D / 2 - 0.09, shellMat);
    // Bottom floor
    addBox(this.enclosureGroup, outerW, wall, D + 0.18, 0, -pad + wall / 2, D / 2 - 0.09, shellMat);
    // Base plinth
    addBox(this.enclosureGroup, outerW - 0.1, 0.36, D, 0, -pad - 0.18, D / 2 - 0.06, darkInteriorMat);

    // Galvanized Inner Backplate (surface sits at Z = 0)
    addBox(this.enclosureGroup, W, H, 0.06, 0, midY, -0.03, plateMat, false);

    // Subtle mounting dimension stencil border on backplate
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(W - 0.04, H - 0.04, 0.02));
    const borderLine = new THREE.LineSegments(
      borderGeo,
      new THREE.LineBasicMaterial({ color: '#64748b', transparent: true, opacity: 0.45 })
    );
    borderLine.position.set(0, midY, 0.005);
    this.enclosureGroup.add(borderLine);

    // DIN-35 Rails
    for (const rail of cab.rails) {
      const len = (rail.xEnd - rail.xStart) * MM;
      const cx = ((rail.xStart + rail.xEnd) / 2 - cab.plateWidth / 2) * MM;
      const cy = rail.y * MM;
      // Top/bottom flanges + central recess of TS35 rail
      addBox(this.enclosureGroup, len, 0.35, 0.08, cx, cy, 0.04, railMat);
      addBox(this.enclosureGroup, len, 0.18, 0.03, cx, cy, 0.085, darkInteriorMat, false);
    }

    // Slotted PVC Wire Ducts (open-front U-channel so wires visibly run inside!)
    for (const d of cab.ducts) {
      const dw = d.width * MM;
      const dd = d.depth * MM;
      if (d.orientation === 'h') {
        const len = Math.abs(d.x2 - d.x1) * MM;
        const cx = ((d.x1 + d.x2) / 2 - cab.plateWidth / 2) * MM;
        const cy = d.y1 * MM;
        // Duct back base
        addBox(this.enclosureGroup, len, dw, 0.05, cx, cy, 0.025, ductMat, false);
        // Top & bottom slotted teeth walls
        addBox(this.enclosureGroup, len, 0.045, dd, cx, cy + dw / 2 - 0.02, dd / 2, ductMat);
        addBox(this.enclosureGroup, len, 0.045, dd, cx, cy - dw / 2 + 0.02, dd / 2, ductMat);
        // Dark slot grooves along wall for authentic slotted duct look
        const slotCount = Math.floor(len / 0.18);
        for (let s = 0; s < slotCount; s++) {
          const sx = cx - len / 2 + 0.1 + s * 0.18;
          addBox(this.enclosureGroup, 0.05, 0.052, dd * 0.72, sx, cy + dw / 2 - 0.02, dd * 0.62, ductSlotMat, false);
          addBox(this.enclosureGroup, 0.05, 0.052, dd * 0.72, sx, cy - dw / 2 + 0.02, dd * 0.62, ductSlotMat, false);
        }
      } else {
        const len = Math.abs(d.y2 - d.y1) * MM + dw;
        const cx = (d.x1 - cab.plateWidth / 2) * MM;
        const cy = ((d.y1 + d.y2) / 2) * MM;
        addBox(this.enclosureGroup, dw, len, 0.05, cx, cy, 0.025, ductMat, false);
        addBox(this.enclosureGroup, 0.045, len, dd, cx - dw / 2 + 0.02, cy, dd / 2, ductMat);
        addBox(this.enclosureGroup, 0.045, len, dd, cx + dw / 2 - 0.02, cy, dd / 2, ductMat);
      }
    }

    // Hinged Front Cabinet Door
    const hingeX = -outerW / 2 + wall * 0.5;
    this.doorPivot.position.set(hingeX, 0, D);
    this.doorPivot.rotation.y = -this.doorCurrentAngle;

    const doorThick = 0.08;
    const doorPanel = addBox(
      this.doorPivot,
      outerW - wall,
      outerH - 0.04,
      doorThick,
      (outerW - wall) / 2,
      midY,
      doorThick / 2,
      shellMat
    );
    doorPanel.name = 'door_panel';

    // Door handle & lock on right edge
    const handleMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4, metalness: 0.5 });
    addBox(this.doorPivot, 0.14, 0.9, 0.12, outerW - wall - 0.35, midY, doorThick + 0.06, handleMat);
    // Louver vent at bottom of door
    addBox(this.doorPivot, 1.4, 0.95, 0.05, outerW / 2 - 0.05, 0.95, doorThick + 0.02, darkInteriorMat, false);
  }

  public buildComponents() {
    this.clearGroup(this.plateCompGroup);
    this.clearGroup(this.doorCompGroup);
    this.compVisuals.clear();
    this.terminalHitTargets = [];
    this.componentHitTargets = [];

    const cab = this.project.cabinet;
    const halfW = cab.plateWidth / 2;

    for (const comp of this.project.components) {
      const spec = getPartSpec(comp.model);
      if (!spec) continue;

      const group = new THREE.Group();
      const bw = spec.widthMm * MM;
      const bh = spec.heightMm * MM;
      const bd = spec.depthMm * MM;

      const visual: CompVisual = {
        group,
        terminalMeshes: new Map(),
      };

      if (comp.mount !== 'door') {
        const cx = (comp.x - halfW) * MM;
        const cy = comp.y * MM;
        const baseZ = (comp.mount === 'rail' ? 8 : 0) * MM;
        group.position.set(cx, cy, baseZ);

        // Main 3D component body with high-DPI procedural faceplate on +Z face
        const faceTex = getComponentFaceTexture(spec, comp.tag, comp.label, comp.state);
        const sideMat = new THREE.MeshStandardMaterial({
          color: spec.bodyColor,
          roughness: 0.52,
          metalness: spec.category === 'psu' ? 0.55 : 0.15,
        });
        const frontMat = new THREE.MeshStandardMaterial({
          map: faceTex,
          roughness: 0.38,
          metalness: 0.1,
        });
        visual.frontMat = frontMat;

        const bodyMesh = new THREE.Mesh(
          new THREE.BoxGeometry(bw, bh, bd),
          [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat]
        );
        bodyMesh.position.z = bd / 2;
        bodyMesh.castShadow = true;
        bodyMesh.receiveShadow = true;
        bodyMesh.userData = { kind: 'component', compId: comp.id };
        group.add(bodyMesh);
        this.componentHitTargets.push(bodyMesh);

        // Add 3D physical breaker toggle lever protruding from front face!
        if (spec.category === 'mccb' || spec.category === 'mcb') {
          const leverPivot = new THREE.Group();
          leverPivot.position.set(0, spec.category === 'mccb' ? 0.12 : -0.08, bd + 0.02);
          const leverW = spec.category === 'mccb' ? bw * 0.24 : bw * 0.72;
          const leverH = spec.category === 'mccb' ? 0.26 : 0.12;
          const leverD = spec.category === 'mccb' ? 0.24 : 0.16;
          const leverMesh = new THREE.Mesh(
            new THREE.BoxGeometry(leverW, leverH, leverD),
            new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.2 })
          );
          leverMesh.position.z = leverD / 2;
          leverMesh.userData = { kind: 'component', compId: comp.id };
          leverPivot.add(leverMesh);
          leverPivot.rotation.x = comp.state.closed ? -0.45 : 0.45;
          group.add(leverPivot);
          visual.handleMesh = leverPivot;
          this.componentHitTargets.push(leverMesh);
        }

        // Terminal brass screws / clickable connection hotspots
        for (const t of spec.terminals) {
          const tm = this.createTerminalMesh(comp.id, t);
          tm.position.set(t.rx * MM, t.ry * MM, t.rz * MM);
          group.add(tm);
          visual.terminalMeshes.set(t.id, tm);
          this.terminalHitTargets.push(tm);
        }

        this.plateCompGroup.add(group);
      } else {
        // Door-mounted component! Local X from left hinge = comp.x + 18mm
        const lx = (comp.x + 18) * MM;
        const ly = comp.y * MM;
        const doorFrontZ = 0.08;
        group.position.set(lx, ly, doorFrontZ);

        if (spec.category === 'door_hmi') {
          const faceTex = getComponentFaceTexture(spec, comp.tag, comp.label, comp.state);
          const sideMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.4, metalness: 0.4 });
          const frontMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.25, metalness: 0.05 });
          visual.frontMat = frontMat;
          const hmi = new THREE.Mesh(
            new THREE.BoxGeometry(bw, bh, 0.14),
            [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat]
          );
          hmi.position.z = 0.07;
          hmi.userData = { kind: 'component', compId: comp.id };
          group.add(hmi);
          this.componentHitTargets.push(hmi);
        } else if (spec.category === 'door_lamp') {
          const bezel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.16, 0.08, 24),
            new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4, metalness: 0.5 })
          );
          bezel.rotation.x = Math.PI / 2;
          bezel.position.z = 0.04;
          group.add(bezel);

          const lampColor = spec.lampColor ?? '#22c55e';
          const lampMat = new THREE.MeshStandardMaterial({
            color: lampColor,
            emissive: lampColor,
            emissiveIntensity: comp.state.energized ? 2.2 : 0.08,
            roughness: 0.2,
            metalness: 0.05,
          });
          visual.lampMat = lampMat;
          const lens = new THREE.Mesh(new THREE.SphereGeometry(0.125, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), lampMat);
          lens.rotation.x = Math.PI / 2;
          lens.position.z = 0.06;
          lens.userData = { kind: 'component', compId: comp.id };
          group.add(lens);
          this.componentHitTargets.push(lens);
        } else if (spec.category === 'door_estop') {
          // Yellow warning collar
          const collar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.28, 0.03, 28),
            new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 })
          );
          collar.rotation.x = Math.PI / 2;
          collar.position.z = 0.015;
          group.add(collar);

          const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.20, 0.17, 0.18, 24),
            new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.3 })
          );
          cap.rotation.x = Math.PI / 2;
          cap.position.z = comp.state.latched ? 0.09 : 0.16;
          cap.userData = { kind: 'component', compId: comp.id };
          group.add(cap);
          visual.estopCap = cap;
          this.componentHitTargets.push(cap);
        } else if (spec.category === 'door_selector') {
          const bezel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.17, 0.08, 24),
            new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.4, metalness: 0.4 })
          );
          bezel.rotation.x = Math.PI / 2;
          bezel.position.z = 0.04;
          group.add(bezel);

          const knob = new THREE.Group();
          knob.position.z = 0.12;
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(0.065, 0.26, 0.12),
            new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.35 })
          );
          const stripe = new THREE.Mesh(
            new THREE.BoxGeometry(0.025, 0.24, 0.02),
            new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.2 })
          );
          stripe.position.z = 0.06;
          bar.userData = { kind: 'component', compId: comp.id };
          knob.add(bar, stripe);
          knob.rotation.z = (comp.state.position ?? 0) === 1 ? -0.65 : 0.65;
          group.add(knob);
          visual.selectorKnob = knob;
          this.componentHitTargets.push(bar);
        } else {
          // Door Pushbutton (Start / Stop / Reset)
          const bezel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.17, 0.08, 24),
            new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.35, metalness: 0.6 })
          );
          bezel.rotation.x = Math.PI / 2;
          bezel.position.z = 0.04;
          group.add(bezel);

          const btn = new THREE.Mesh(
            new THREE.CylinderGeometry(0.125, 0.125, 0.1, 24),
            new THREE.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.3 })
          );
          btn.rotation.x = Math.PI / 2;
          btn.position.z = 0.09;
          btn.userData = { kind: 'component', compId: comp.id };
          group.add(btn);
          visual.handleMesh = btn;
          this.componentHitTargets.push(btn);
        }

        // Rear contact block on back of door + clickable rear terminals!
        if (spec.terminals.length > 0) {
          const backBlock = new THREE.Mesh(
            new THREE.BoxGeometry(0.28, 0.26, 0.22),
            new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5 })
          );
          backBlock.position.z = -0.15;
          group.add(backBlock);

          for (const t of spec.terminals) {
            const tm = this.createTerminalMesh(comp.id, t);
            tm.position.set(t.rx * MM, t.ry * MM, t.rz * MM - 0.08);
            group.add(tm);
            visual.terminalMeshes.set(t.id, tm);
            this.terminalHitTargets.push(tm);
          }
        }

        // Engraved legend nameplate below door device
        if (spec.category !== 'door_hmi') {
          const plateTex = createLegendPlateTexture(comp.label || comp.tag, comp.tag);
          const plate = new THREE.Mesh(
            new THREE.PlaneGeometry(0.48, 0.15),
            new THREE.MeshBasicMaterial({ map: plateTex })
          );
          plate.position.set(0, spec.category === 'door_estop' ? -0.37 : -0.26, 0.015);
          group.add(plate);
        }

        this.doorCompGroup.add(group);
      }

      this.compVisuals.set(comp.id, visual);
    }
  }

  private createTerminalMesh(compId: string, term: TerminalDef): THREE.Mesh {
    const geo = new THREE.SphereGeometry(0.048, 12, 12);
    const mat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      emissive: '#a16207',
      emissiveIntensity: 0.25,
      roughness: 0.3,
      metalness: 0.75,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { kind: 'terminal', compId, termId: term.id };
    return mesh;
  }

  public rebuildWires() {
    this.clearGroup(this.wiresGroup);
    this.wireVisuals.clear();
    this.wireHitTargets = [];

    const byId = new Map(this.project.components.map(c => [c.id, c]));

    this.project.wires.forEach((w, idx) => {
      const fc = byId.get(w.from.compId);
      const tc = byId.get(w.to.compId);
      if (!fc || !tc) return;
      const ft = findTerminalDef(fc, w.from.termId);
      const tt = findTerminalDef(tc, w.to.termId);
      if (!ft || !tt) return;

      const pStart = getTerminalCabinetCoords(this.project.cabinet, fc, ft, this.doorCurrentAngle);
      const pEnd = getTerminalCabinetCoords(this.project.cabinet, tc, tt, this.doorCurrentAngle);

      // If unplugged (fault injected), pull the target end outward slightly and render translucent dashed look
      if (w.unplugged) {
        pEnd.pos.z += 28;
        pEnd.pos.y += 12;
      }

      const routed = routeWireInDucts(this.project.cabinet, pStart, pEnd, idx);
      w.lengthMm = routed.lengthMm;

      const scaledPts = routed.points.map(p => p.clone().multiplyScalar(MM));
      const curve = new THREE.CatmullRomCurve3(scaledPts, false, 'catmullrom', 0.12);
      const mm2 = parseFloat(w.gauge) || 0.75;
      const radius =
        mm2 >= 16 ? 0.044 : mm2 >= 10 ? 0.038 : mm2 >= 6 ? 0.033 : mm2 >= 4 ? 0.029 : mm2 >= 2.5 ? 0.025 : mm2 >= 1.5 ? 0.021 : 0.017;
      const tubularSegs = Math.min(90, Math.max(16, scaledPts.length * 7));
      const geo = new THREE.TubeGeometry(curve, tubularSegs, radius, 7, false);

      const mat = new THREE.MeshStandardMaterial({
        color: w.unplugged ? '#ef4444' : w.color,
        roughness: 0.42,
        metalness: 0.08,
        transparent: !!w.unplugged,
        opacity: w.unplugged ? 0.48 : 1.0,
      });

      const tubeMesh = new THREE.Mesh(geo, mat);
      tubeMesh.userData = { kind: 'wire', wireId: w.id };
      tubeMesh.castShadow = true;

      const wg = new THREE.Group();
      wg.add(tubeMesh);

      // Add crisp white 3D wire-number ferrules (线号套管) near both ends!
      if (scaledPts.length >= 2 && w.wireNo) {
        const ferruleTex = createWireLabelTexture(w.wireNo);
        const ferruleMat = new THREE.MeshBasicMaterial({ map: ferruleTex, side: THREE.DoubleSide });
        const addFerrule = (t: number) => {
          const pos = curve.getPoint(t);
          const f = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.055), ferruleMat);
          f.position.copy(pos).add(new THREE.Vector3(0, 0, 0.032));
          f.userData = { kind: 'wire', wireId: w.id };
          wg.add(f);
        };
        addFerrule(0.05);
        addFerrule(0.95);
      }

      this.wiresGroup.add(wg);
      this.wireVisuals.set(w.id, { group: wg, tubeMesh, mat });
      this.wireHitTargets.push(tubeMesh);
    });

    this.refreshWireHighlights();
  }

  private clearPreview() {
    this.clearGroup(this.previewGroup);
  }

  private renderWirePreview(from: WireEndpoint, to: WireEndpoint) {
    this.clearPreview();
    if (from.compId === to.compId && from.termId === to.termId) return;

    const byId = new Map(this.project.components.map(c => [c.id, c]));
    const fc = byId.get(from.compId);
    const tc = byId.get(to.compId);
    if (!fc || !tc) return;
    const ft = findTerminalDef(fc, from.termId);
    const tt = findTerminalDef(tc, to.termId);
    if (!ft || !tt) return;

    const pStart = getTerminalCabinetCoords(this.project.cabinet, fc, ft, this.doorCurrentAngle);
    const pEnd = getTerminalCabinetCoords(this.project.cabinet, tc, tt, this.doorCurrentAngle);
    const routed = routeWireInDucts(this.project.cabinet, pStart, pEnd, this.project.wires.length);

    const scaledPts = routed.points.map(p => p.clone().multiplyScalar(MM));
    const curve = new THREE.CatmullRomCurve3(scaledPts, false, 'catmullrom', 0.12);
    const geo = new THREE.TubeGeometry(curve, Math.max(16, scaledPts.length * 6), 0.027, 8, false);
    const mat = new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.92 });
    const mesh = new THREE.Mesh(geo, mat);
    this.previewGroup.add(mesh);
  }

  private refreshWireHighlights() {
    for (const w of this.project.wires) {
      const vis = this.wireVisuals.get(w.id);
      if (!vis) continue;
      const isSelected = w.id === this.selectedWireId;
      if (isSelected) {
        vis.mat.color.set('#f59e0b');
        vis.mat.emissive.set('#f59e0b');
        vis.mat.emissiveIntensity = 0.75;
      } else if (w.unplugged) {
        vis.mat.color.set('#ef4444');
        vis.mat.emissive.set('#7f1d1d');
        vis.mat.emissiveIntensity = 0.4;
      } else {
        vis.mat.color.set(w.color);
        const pot = this.lastWirePotentials.get(w.id);
        if (this.showLiveVoltage && (pot === 'DC24' || pot === 'AC_L')) {
          vis.mat.emissive.set(pot === 'AC_L' ? '#f59e0b' : '#0ea5e9');
          vis.mat.emissiveIntensity = 0.28;
        } else {
          vis.mat.emissive.set('#000000');
          vis.mat.emissiveIntensity = 0;
        }
      }
    }
  }

  /**
   * Synchronize live electrical & PLC states onto 3D component textures, handles,
   * door lamps, and wire glow.
   */
  public refreshLiveStates(
    wirePotentials: Map<string, PotentialType>,
    nodePotentials: Map<string, Set<PotentialType>>
  ) {
    this.lastWirePotentials = wirePotentials;
    this.lastNodePotentials = nodePotentials;

    for (const comp of this.project.components) {
      const spec = getPartSpec(comp.model);
      const vis = this.compVisuals.get(comp.id);
      if (!spec || !vis) continue;

      if (vis.frontMat) {
        const nextTex = getComponentFaceTexture(spec, comp.tag, comp.label, comp.state);
        if (vis.frontMat.map !== nextTex) {
          vis.frontMat.map = nextTex;
          vis.frontMat.needsUpdate = true;
        }
      }
      if (vis.handleMesh && (spec.category === 'mccb' || spec.category === 'mcb')) {
        vis.handleMesh.rotation.x = comp.state.closed ? -0.45 : 0.45;
      }
      if (vis.handleMesh && spec.category === 'door_button') {
        vis.handleMesh.position.z = comp.state.pressed ? 0.055 : 0.09;
      }
      if (vis.estopCap) {
        vis.estopCap.position.z = comp.state.latched ? 0.085 : 0.16;
      }
      if (vis.selectorKnob) {
        vis.selectorKnob.rotation.z = (comp.state.position ?? 0) === 1 ? -0.65 : 0.65;
      }
      if (vis.lampMat) {
        vis.lampMat.emissiveIntensity = comp.state.energized ? 2.4 : 0.07;
      }

      // Highlight energized terminals subtly
      for (const [tid, tMesh] of vis.terminalMeshes.entries()) {
        const tMat = tMesh.material as THREE.MeshStandardMaterial;
        const isPending = this.pendingStart?.compId === comp.id && this.pendingStart?.termId === tid;
        const isHover = this.hoveredTerminal?.compId === comp.id && this.hoveredTerminal?.termId === tid;
        if (isPending || isHover) {
          tMat.color.set('#fbbf24');
          tMat.emissive.set('#f59e0b');
          tMat.emissiveIntensity = 1.4;
          tMesh.scale.setScalar(1.45);
        } else {
          const pots = nodePotentials.get(`${comp.id}::${tid}`);
          if (this.showLiveVoltage && pots?.has('DC24')) {
            tMat.color.set('#38bdf8');
            tMat.emissive.set('#0284c7');
            tMat.emissiveIntensity = 0.65;
          } else if (this.showLiveVoltage && pots?.has('AC_L')) {
            tMat.color.set('#fb923c');
            tMat.emissive.set('#ea580c');
            tMat.emissiveIntensity = 0.65;
          } else {
            tMat.color.set('#eab308');
            tMat.emissive.set('#713f12');
            tMat.emissiveIntensity = 0.2;
          }
          tMesh.scale.setScalar(1.0);
        }
      }
    }

    this.refreshWireHighlights();
  }

  private updateRaycaster(ev: PointerEvent) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }

  private bindEvents() {
    const dom = this.renderer.domElement;

    const onPointerMove = (ev: PointerEvent) => {
      this.updateRaycaster(ev);

      // Layout mode dragging
      if (this.mode === 'layout' && this.draggingCompId) {
        const hit = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.dragPlane, hit)) {
          const cab = this.project.cabinet;
          const comp = this.project.components.find(c => c.id === this.draggingCompId);
          if (comp) {
            let nx = Math.round(hit.x / MM + cab.plateWidth / 2);
            let ny = Math.round(hit.y / MM);
            if (comp.mount === 'rail' && cab.rails.length > 0) {
              let best = cab.rails[0];
              for (const r of cab.rails) {
                if (Math.abs(r.y - ny) < Math.abs(best.y - ny)) best = r;
              }
              ny = best.y;
              nx = Math.max(best.xStart + 22, Math.min(best.xEnd - 22, nx));
            } else {
              nx = Math.max(40, Math.min(cab.plateWidth - 40, nx));
              ny = Math.max(40, Math.min(cab.plateHeight - 40, ny));
            }
            if (nx !== comp.x || ny !== comp.y) {
              this.callbacks.onComponentMove(comp.id, nx, ny);
            }
          }
        }
        return;
      }

      // 1. Check terminal hover
      const tHits = this.raycaster.intersectObjects(this.terminalHitTargets, false);
      if (tHits.length > 0 && this.mode === 'wire') {
        const { compId, termId } = tHits[0].object.userData;
        this.hoveredTerminal = { compId, termId };
        dom.style.cursor = 'crosshair';
        const comp = this.project.components.find(c => c.id === compId);
        const tDef = comp ? findTerminalDef(comp, termId) : undefined;
        const pots = this.lastNodePotentials.get(`${compId}::${termId}`);
        const potStr = pots && pots.size > 0 ? Array.from(pots).join('/') : '悬空';
        this.callbacks.onHoverInfo(
          comp && tDef
            ? `端子 ${comp.tag}:${tDef.id} (${tDef.label}) · 电位: ${potStr}${this.pendingStart ? ' · 点击完成接线' : ' · 点击作为起点'}`
            : null
        );
        if (this.pendingStart) {
          this.renderWirePreview(this.pendingStart, this.hoveredTerminal);
        }
        this.refreshLiveStates(this.lastWirePotentials, this.lastNodePotentials);
        return;
      }

      if (this.hoveredTerminal) {
        this.hoveredTerminal = null;
        this.clearPreview();
        this.refreshLiveStates(this.lastWirePotentials, this.lastNodePotentials);
      }

      // 2. Check wire hover
      const wHits = this.raycaster.intersectObjects(this.wireHitTargets, false);
      if (wHits.length > 0 && this.mode === 'wire') {
        const wireId = wHits[0].object.userData.wireId as string;
        const w = this.project.wires.find(x => x.id === wireId);
        dom.style.cursor = 'pointer';
        if (w) {
          const pot = this.lastWirePotentials.get(w.id) ?? 'FLOATING';
          this.callbacks.onHoverInfo(
            `导线 ${w.wireNo} (${w.gauge}) · 状态: ${w.unplugged ? '已拔出(断开)' : pot} · 点击查看属性/拔线`
          );
        }
        return;
      }

      // 3. Check component hover
      const cHits = this.raycaster.intersectObjects(this.componentHitTargets, false);
      if (cHits.length > 0) {
        const compId = cHits[0].object.userData.compId as string;
        const comp = this.project.components.find(c => c.id === compId);
        const spec = comp ? getPartSpec(comp.model) : undefined;
        dom.style.cursor = this.mode === 'layout' ? 'grab' : 'pointer';
        if (comp && spec) {
          const hint =
            this.mode === 'layout'
              ? '按住拖动移动位置'
              : spec.category === 'mccb' || spec.category === 'mcb'
                ? '点击分/合断路器'
                : spec.category === 'door_button'
                  ? '按住操作按钮'
                  : spec.category === 'door_estop'
                    ? '点击拍下/旋出急停'
                    : spec.category === 'door_selector'
                      ? '点击切换手动/自动'
                      : spec.category === 'thermal'
                        ? '点击模拟过载脱扣/复位'
                        : '点击选中器件';
          this.callbacks.onHoverInfo(`${comp.tag} [${spec.brand} ${spec.model}] ${spec.nameZh} · ${hint}`);
        }
        return;
      }

      dom.style.cursor = this.mode === 'layout' ? 'default' : 'default';
      this.callbacks.onHoverInfo(null);
    };

    const onPointerDown = (ev: PointerEvent) => {
      if (ev.button !== 0) return;
      this.pointerDownPos.set(ev.clientX, ev.clientY);
      this.updateRaycaster(ev);

      if (this.mode === 'layout') {
        const cHits = this.raycaster.intersectObjects(this.componentHitTargets, false);
        if (cHits.length > 0) {
          const compId = cHits[0].object.userData.compId as string;
          const comp = this.project.components.find(c => c.id === compId);
          if (comp && comp.mount !== 'door') {
            this.draggingCompId = compId;
            this.controls.enabled = false;
            this.dragPlane.set(new THREE.Vector3(0, 0, 1), -0.4);
            this.callbacks.onComponentSelect(compId);
          }
        }
        return;
      }

      // Check momentary door buttons immediately on pointerdown!
      const tHits = this.raycaster.intersectObjects(this.terminalHitTargets, false);
      if (tHits.length > 0) return; // terminal click handled on pointerup

      const cHits = this.raycaster.intersectObjects(this.componentHitTargets, false);
      if (cHits.length > 0) {
        const compId = cHits[0].object.userData.compId as string;
        const comp = this.project.components.find(c => c.id === compId);
        const spec = comp ? getPartSpec(comp.model) : undefined;
        if (spec?.category === 'door_button') {
          this.pressedCompId = compId;
          this.controls.enabled = false;
          this.callbacks.onComponentInteract(compId, 'press');
        }
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      if (this.draggingCompId) {
        this.draggingCompId = null;
        this.controls.enabled = true;
        return;
      }
      if (this.pressedCompId) {
        const cid = this.pressedCompId;
        this.pressedCompId = null;
        this.controls.enabled = true;
        // Keep momentary button pressed slightly longer on quick click so PLC scan always catches it
        setTimeout(() => this.callbacks.onComponentInteract(cid, 'release'), 180);
        return;
      }
      if (ev.button !== 0) return;
      // Ignore orbit drag releases
      if (this.pointerDownPos.distanceTo(new THREE.Vector2(ev.clientX, ev.clientY)) > 6) return;

      this.updateRaycaster(ev);

      if (this.mode === 'wire') {
        // 1. Terminal click -> start or complete wire!
        const tHits = this.raycaster.intersectObjects(this.terminalHitTargets, false);
        if (tHits.length > 0) {
          const ep: WireEndpoint = {
            compId: tHits[0].object.userData.compId,
            termId: tHits[0].object.userData.termId,
          };
          if (!this.pendingStart) {
            this.pendingStart = ep;
            this.callbacks.onWireSelect(null);
          } else {
            if (this.pendingStart.compId !== ep.compId || this.pendingStart.termId !== ep.termId) {
              this.callbacks.onTerminalConnect(this.pendingStart, ep);
            }
            this.pendingStart = null;
            this.clearPreview();
          }
          this.refreshLiveStates(this.lastWirePotentials, this.lastNodePotentials);
          return;
        }

        // 2. Wire click -> select wire properties
        const wHits = this.raycaster.intersectObjects(this.wireHitTargets, false);
        if (wHits.length > 0) {
          const wireId = wHits[0].object.userData.wireId as string;
          this.pendingStart = null;
          this.clearPreview();
          this.callbacks.onWireSelect(wireId);
          return;
        }

        // 3. Component click -> toggle breaker / estop / selector / thermal or select
        const cHits = this.raycaster.intersectObjects(this.componentHitTargets, false);
        if (cHits.length > 0) {
          const compId = cHits[0].object.userData.compId as string;
          const comp = this.project.components.find(c => c.id === compId);
          const spec = comp ? getPartSpec(comp.model) : undefined;
          this.callbacks.onComponentSelect(compId);
          if (
            spec &&
            (spec.category === 'mccb' ||
              spec.category === 'mcb' ||
              spec.category === 'door_estop' ||
              spec.category === 'door_selector' ||
              spec.category === 'thermal')
          ) {
            this.callbacks.onComponentInteract(compId, 'toggle');
          }
          return;
        }

        // Empty background click cancels pending wire & deselects
        this.pendingStart = null;
        this.clearPreview();
        this.callbacks.onWireSelect(null);
      }
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      // Ignore keys when typing in inputs/textareas
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (ev.key === 'Escape' && this.pendingStart) {
        this.pendingStart = null;
        this.clearPreview();
        this.refreshLiveStates(this.lastWirePotentials, this.lastNodePotentials);
        return;
      }

      // Keyboard arrow / WASD pan up/down/left/right
      const step = Math.max(0.25, this.camera.position.distanceTo(this.controls.target) * 0.06);
      const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 0).normalize();
      const up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 1).normalize();
      const delta = new THREE.Vector3();
      if (ev.key === 'ArrowUp' || ev.key === 'w' || ev.key === 'W') delta.addScaledVector(up, step);
      else if (ev.key === 'ArrowDown' || ev.key === 's' || ev.key === 'S') delta.addScaledVector(up, -step);
      else if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') delta.addScaledVector(right, -step);
      else if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') delta.addScaledVector(right, step);
      else return;

      ev.preventDefault();
      this.camera.position.add(delta);
      this.controls.target.add(delta);
      this.controls.update();
    };

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
  }

  public forceResize() {
    this.onResize();
  }

  private onResize() {
    if (this.disposed) return;
    const w = Math.max(this.container.clientWidth, 100);
    const h = Math.max(this.container.clientHeight, 100);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private animate = () => {
    if (this.disposed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    // Smoothly animate cabinet door angle & update door-harness wires while swinging
    const diff = this.doorTargetAngle - this.doorCurrentAngle;
    if (Math.abs(diff) > 0.004) {
      this.doorCurrentAngle += diff * 0.14;
      this.doorPivot.rotation.y = -this.doorCurrentAngle;
      if (Math.abs(diff) < 0.025) {
        this.doorCurrentAngle = this.doorTargetAngle;
        this.doorPivot.rotation.y = -this.doorCurrentAngle;
        this.rebuildWires();
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.animFrameId);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
