import * as THREE from 'three';
import { CabinetConfig, PlacedComponent, TerminalDef } from '../types';
import { getPartSpec } from '../catalog/partsCatalog';

export interface TerminalWorldPos {
  pos: THREE.Vector3; // in cabinet local space (mm, centered on backplate X, Y from bottom=0, Z out from backplate=0)
  exitSide: TerminalDef['side'];
  isDoor: boolean;
}

/**
 * Convert component + terminal local offset into backplate-space mm coordinates:
 *  X: 0 at center of backplate (-W/2 .. +W/2)
 *  Y: 0 at bottom of backplate (0 .. H)
 *  Z: 0 at front surface of backplate (+Z points forward toward viewer)
 */
export function getTerminalCabinetCoords(
  cab: CabinetConfig,
  comp: PlacedComponent,
  term: TerminalDef,
  doorAngleRad: number
): TerminalWorldPos {
  const halfW = cab.plateWidth / 2;
  if (comp.mount !== 'door') {
    const cx = comp.x - halfW;
    const cy = comp.y;
    const baseZ = comp.mount === 'rail' ? 8 : 0; // DIN rail thickness 8mm
    return {
      pos: new THREE.Vector3(cx + term.rx, cy + term.ry, baseZ + term.rz),
      exitSide: term.side,
      isDoor: false,
    };
  }

  // Door hinges on left edge: X = -halfW - 18, Z = cab.depth
  const hingeX = -halfW - 18;
  const hingeZ = cab.depth;
  // Local offset on door from hinge (door extends +X when closed)
  const localX = comp.x + 18 + term.rx;
  const localY = comp.y + term.ry;
  const localZ = term.rz; // negative rz points into cabinet interior

  // Rotate around hinge Y axis by -doorAngleRad (opening door swings left edge out toward viewer)
  const cos = Math.cos(-doorAngleRad);
  const sin = Math.sin(-doorAngleRad);
  const wx = hingeX + localX * cos + localZ * sin;
  const wz = hingeZ - localX * sin + localZ * cos;

  return {
    pos: new THREE.Vector3(wx, localY, wz),
    exitSide: 'back',
    isDoor: true,
  };
}

interface DuctGraphNode {
  id: string;
  x: number; // centered X (-W/2 .. +W/2)
  y: number; // 0..H
  z: number;
}

/**
 * Compute neat 3D duct-routed wire waypoints (in mm, cabinet local space)
 * using horizontal & vertical slotted wire ducts, with deterministic lane offset
 * so parallel wires sit neatly side-by-side inside the duct like a real panel!
 */
export function routeWireInDucts(
  cab: CabinetConfig,
  start: TerminalWorldPos,
  end: TerminalWorldPos,
  laneIndex: number
): { points: THREE.Vector3[]; lengthMm: number } {
  const halfW = cab.plateWidth / 2;
  // Small lane offset (-10..+10mm) inside 36mm duct so wires never overlap into 1 line
  const laneOffset = ((laneIndex % 7) - 3) * 3.0;
  const ductZ = 22 + ((laneIndex % 3) - 1) * 3.5;

  const hDucts = cab.ducts.filter(d => d.orientation === 'h');
  const vDucts = cab.ducts.filter(d => d.orientation === 'v');

  const nearestHDuctY = (y: number, side: TerminalDef['side']): number => {
    if (hDucts.length === 0) return y + (side === 'top' ? 35 : -35);
    // Prefer duct above for 'top' terminals, below for 'bottom' terminals
    let best = hDucts[0].y1;
    let bestScore = Infinity;
    for (const d of hDucts) {
      const dy = d.y1 - y;
      let score = Math.abs(dy);
      if (side === 'top' && dy < -5) score += 200;
      if (side === 'bottom' && dy > 5) score += 200;
      if (score < bestScore) {
        bestScore = score;
        best = d.y1;
      }
    }
    return best;
  };

  const leftDuctX = vDucts.length > 0 ? Math.min(...vDucts.map(d => d.x1)) - halfW : -halfW + 32;
  const rightDuctX = vDucts.length > 0 ? Math.max(...vDucts.map(d => d.x1)) - halfW : halfW - 32;

  const pts: THREE.Vector3[] = [];
  pts.push(start.pos.clone());

  // Special case: both endpoints on cabinet door (daisy-chain along door back)
  if (start.isDoor && end.isDoor) {
    const midZ = (start.pos.z + end.pos.z) / 2 - 14 - (laneIndex % 3) * 3;
    pts.push(new THREE.Vector3(start.pos.x, start.pos.y, midZ));
    pts.push(new THREE.Vector3(end.pos.x, start.pos.y, midZ));
    pts.push(new THREE.Vector3(end.pos.x, end.pos.y, midZ));
    pts.push(end.pos.clone());
    return finalizeRoute(pts);
  }

  // Handle door-to-backplate jumper via left hinge harness!
  const hingeTrunkX = leftDuctX;
  const entryPoint = (ep: TerminalWorldPos, isStart: boolean): THREE.Vector3 => {
    if (ep.isDoor) {
      // Pull off back of door device, route horizontally toward left hinge, then drop to backplate left duct
      const backZ = ep.pos.z - 16;
      const hingeY = ep.pos.y;
      const p1 = new THREE.Vector3(ep.pos.x, hingeY, backZ);
      const p2 = new THREE.Vector3(-halfW - 4, hingeY, cab.depth - 24);
      const p3 = new THREE.Vector3(hingeTrunkX + laneOffset * 0.4, hingeY, ductZ);
      if (isStart) {
        pts.push(p1, p2, p3);
      }
      return p3;
    }

    const hy = nearestHDuctY(ep.pos.y, ep.exitSide) + laneOffset * 0.6;
    const outDist = ep.exitSide === 'top' ? 14 : ep.exitSide === 'bottom' ? -14 : 0;
    const pStub = new THREE.Vector3(ep.pos.x, ep.pos.y + outDist, ep.pos.z);
    const pDuct = new THREE.Vector3(ep.pos.x, hy, ductZ);
    if (isStart) {
      pts.push(pStub, pDuct);
    }
    return pDuct;
  };

  const pA = entryPoint(start, true);
  const pB = end.isDoor
    ? new THREE.Vector3(hingeTrunkX + laneOffset * 0.4, end.pos.y, ductZ)
    : new THREE.Vector3(end.pos.x, nearestHDuctY(end.pos.y, end.exitSide) + laneOffset * 0.6, ductZ);

  // Route from pA to pB inside the duct network (H-V-H or direct H if same duct!)
  if (Math.abs(pA.y - pB.y) < 18) {
    // Same horizontal duct!
    pts.push(new THREE.Vector3(pB.x, pA.y, ductZ));
  } else {
    // Pick left or right vertical trunking duct giving shorter Manhattan length
    const costLeft = Math.abs(pA.x - leftDuctX) + Math.abs(pB.x - leftDuctX);
    const costRight = Math.abs(pA.x - rightDuctX) + Math.abs(pB.x - rightDuctX);
    const vx = (costLeft <= costRight ? leftDuctX : rightDuctX) + laneOffset * 0.7;

    // Also allow direct short vertical hop if terminals are horizontally close and adjacent rows?
    // Real industrial cabinets ALWAYS route through the vertical side trunking ducts!
    pts.push(new THREE.Vector3(vx, pA.y, ductZ));
    pts.push(new THREE.Vector3(vx, pB.y, ductZ));
    pts.push(new THREE.Vector3(pB.x, pB.y, ductZ));
  }

  // Exit into end terminal
  if (end.isDoor) {
    pts.push(new THREE.Vector3(-halfW - 4, end.pos.y, cab.depth - 24));
    pts.push(new THREE.Vector3(end.pos.x, end.pos.y, end.pos.z - 16));
  } else {
    const outDist = end.exitSide === 'top' ? 14 : end.exitSide === 'bottom' ? -14 : 0;
    pts.push(new THREE.Vector3(end.pos.x, end.pos.y + outDist, end.pos.z));
  }
  pts.push(end.pos.clone());

  return finalizeRoute(pts);
}

/**
 * Deduplicate near-coincident points, apply subtle corner fillets so tubes bend
 * cleanly like real copper insulated wire, and compute exact length in mm.
 */
function finalizeRoute(raw: THREE.Vector3[]): { points: THREE.Vector3[]; lengthMm: number } {
  const dedup: THREE.Vector3[] = [];
  for (const p of raw) {
    if (dedup.length === 0 || dedup[dedup.length - 1].distanceTo(p) > 2.5) {
      dedup.push(p);
    }
  }
  if (dedup.length < 2) {
    return { points: raw, lengthMm: 0 };
  }

  // Round sharp 90-degree corners with 8mm bevel
  const smooth: THREE.Vector3[] = [dedup[0]];
  for (let i = 1; i < dedup.length - 1; i++) {
    const prev = dedup[i - 1];
    const curr = dedup[i];
    const next = dedup[i + 1];
    const v1 = new THREE.Vector3().subVectors(prev, curr);
    const v2 = new THREE.Vector3().subVectors(next, curr);
    const l1 = v1.length();
    const l2 = v2.length();
    const r = Math.min(9, l1 * 0.35, l2 * 0.35);
    if (r > 1.5) {
      const pBefore = curr.clone().addScaledVector(v1.normalize(), r);
      const pAfter = curr.clone().addScaledVector(v2.normalize(), r);
      const pMid = curr.clone().lerp(pBefore.clone().add(pAfter).multiplyScalar(0.5), 0.35);
      smooth.push(pBefore, pMid, pAfter);
    } else {
      smooth.push(curr);
    }
  }
  smooth.push(dedup[dedup.length - 1]);

  let lengthMm = 0;
  for (let i = 1; i < smooth.length; i++) {
    lengthMm += smooth[i - 1].distanceTo(smooth[i]);
  }
  return { points: smooth, lengthMm: Math.round(lengthMm) };
}

/** Helper to look up terminal def on a placed component */
export function findTerminalDef(comp: PlacedComponent, termId: string): TerminalDef | undefined {
  const spec = getPartSpec(comp.model);
  return spec?.terminals.find(t => t.id === termId);
}
