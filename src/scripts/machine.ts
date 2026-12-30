// Stroj z ôsmich dielov, kreslený ako technický výkres (len hrany, skryté čiary zakryté plochou vo farbe papiera).
import {
  BufferGeometry,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Path,
  Scene,
  Shape,
  Vector3,
  WebGLRenderer,
} from 'three';

const INK = 0x0f0f0f;
const PAPER = 0xf0f0f0;
export const PART_COUNT = 8;
/** Ktorý diel stroja patrí službe s daným poradím. Diely sú v stroji zdola nahor, služby zhora nadol. */
export const partFor = (service: number) => PART_COUNT - 1 - service;

type Hole = [radius: number, x: number, y: number];
type Part = { group: Group; material: LineBasicMaterial };

const hole = ([r, x, y]: Hole) => new Path().absarc(x, y, r, 0, Math.PI * 2, true);

function gear(radius: number, teeth: number, bore: number) {
  const shape = new Shape();
  const steps = teeth * 4;
  const depth = radius * 0.11;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = i % 4 < 2 ? radius : radius - depth;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i) shape.lineTo(x, y);
    else shape.moveTo(x, y);
  }
  shape.closePath();
  shape.holes.push(hole([bore, 0, 0]));
  return shape;
}

function disc(radius: number, holes: Hole[]) {
  const shape = new Shape().absarc(0, 0, radius, 0, Math.PI * 2, false);
  shape.holes.push(...holes.map(hole));
  return shape;
}

function polygon(radius: number, sides: number, holes: Hole[]) {
  const shape = new Shape();
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i) shape.lineTo(x, y);
    else shape.moveTo(x, y);
  }
  shape.closePath();
  shape.holes.push(...holes.map(hole));
  return shape;
}

function around(distance: number, count: number, radius: number): Hole[] {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + (count === 4 ? Math.PI / 4 : 0);
    return [radius, Math.cos(a) * distance, Math.sin(a) * distance] as Hole;
  });
}

// Stroj sa stavia odspodu: prvý diel je základ, posledný je navrchu. Je to opačné poradie
// než majú služby v src/data/services.ts, prevod robí partFor().
type Blueprint = [shape: Shape, depth: number];
const SCALE = 1;
const GYRO = 6;
const CORE = 7;
const BLUEPRINTS: Blueprint[] = [
  [polygon(1.95, 4, [[0.85, 0, 0], ...around(1.55, 4, 0.12)]), 0.16], // Brand: základová doska
  [disc(1.78, [[1.5, 0, 0]]), 0.1], // AI: číselník so stupnicou
  [gear(1.55, 26, 0.42), 0.16], // Procesy: hnacie koleso
  [disc(1.32, [[0.3, 0, 0], ...around(0.78, 3, 0.36)]), 0.12], // Automatizácia a omnichannel: tri kanály
  [polygon(1.5, 6, [[0.5, 0, 0], ...around(1.05, 6, 0.13)]), 0.14], // Kampane: príruba
  [disc(1.18, [[1.02, 0, 0]]), 0.42], // Tracking: puzdro
  // GYRO: Bezpečnosť webu, tri obrúče okolo jadra (buildGyro)
  // CORE: Tvorba a správa webu, jadro (dvadsaťsten)
];
/** Rýchlosť otáčania dielov v rad/s. */
const SPIN = [0, 0, 0.35, 0.2, 0, 0, 0, 0.6];
/** Obrúče gyroskopu od vonkajšej: [vonkajší polomer, vnútorný polomer, hrúbka]. */
const RINGS = [
  [1.12, 1.01, 0.12],
  [0.98, 0.88, 0.1],
  [0.85, 0.76, 0.09],
];
/** Menšie koleso pre dvojicu na stránke O nás. V stroji nie je. */
const PAIR_GEAR: Blueprint = [gear(1.05, 16, 0.3), 0.2];

const inkMaterial = () => new LineBasicMaterial({ color: INK, transparent: true, opacity: 1 });

function extrude([shape, depth]: Blueprint) {
  const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 28 });
  geometry.translate(0, 0, -depth / 2);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

/** Plocha vo farbe papiera zakryje skryté čiary, hrany sa kreslia navrch. */
function addSolid(group: Group, geometry: BufferGeometry, material: LineBasicMaterial, edgeAngle = 24) {
  const fill = new Mesh(
    geometry,
    new MeshBasicMaterial({ color: PAPER, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
  );
  group.add(fill, new LineSegments(new EdgesGeometry(geometry, edgeAngle), material));
}

function buildSolid(blueprint: Blueprint): Part {
  const group = new Group();
  const material = inkMaterial();
  addSolid(group, extrude(blueprint), material);
  return { group, material };
}

/** Diel stroja podľa indexu zdola, okrem gyroskopu. */
function buildPart(index: number): Part {
  if (index === CORE) {
    const group = new Group();
    const material = inkMaterial();
    addSolid(group, new IcosahedronGeometry(0.62, 0), material, 1);
    return { group, material };
  }
  const part = buildSolid(BLUEPRINTS[index]);
  if (index === SCALE) {
    const points: Vector3[] = [];
    for (let k = 0; k < 60; k++) {
      const a = (k / 60) * Math.PI * 2;
      const outer = k % 5 ? 1.64 : 1.72;
      points.push(new Vector3(Math.cos(a) * 1.56, 0.051, Math.sin(a) * 1.56));
      points.push(new Vector3(Math.cos(a) * outer, 0.051, Math.sin(a) * outer));
    }
    part.group.add(new LineSegments(new BufferGeometry().setFromPoints(points), part.material));
  }
  return part;
}

type Gyro = Part & {
  /** `open` 0 = obrúče ležia naplocho v sebe, 1 = stoja kolmo. `orb` je uhol krúženia. */
  pose: (open: number, orb: number) => void;
};

function buildGyro(): Gyro {
  const group = new Group();
  const material = inkMaterial();
  // Vonkajšia skupina sa otáča okolo Y, vnútorná sa v nej sklápa okolo X.
  const [, middle, small] = RINGS.map(([outer, inner, depth]) => {
    const turn = new Group();
    const tip = new Group();
    addSolid(tip, extrude([disc(outer, [[inner, 0, 0]]), depth]), material);
    turn.add(tip);
    group.add(turn);
    return { turn, tip };
  });
  const pose = (open: number, orb: number) => {
    middle.tip.rotation.x = small.tip.rotation.x = (open * Math.PI) / 2;
    middle.turn.rotation.y = orb + 0.2;
    small.turn.rotation.y = -orb + 0.2 + Math.PI / 2;
  };
  pose(0, 0);
  return { group, material, pose };
}

type Stage = {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: OrthographicCamera;
  root: Group;
  size: { w: number; h: number };
  yaw: number;
  tilt: number;
  dragging: boolean;
};

function createStage(canvas: HTMLCanvasElement, host: HTMLElement, halfHeight: number, minHalfWidth: number): Stage | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -50, 50);
  camera.position.set(6, 4.6, 6);
  camera.lookAt(0, 0, 0);
  const root = new Group();
  scene.add(root);
  const stage: Stage = { renderer, scene, camera, root, size: { w: 0, h: 0 }, yaw: 0, tilt: 0, dragging: false };

  const resize = () => {
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    stage.size = { w: rect.width, h: rect.height };
    renderer.setSize(rect.width, rect.height, false);
    let halfH = halfHeight;
    let halfW = (halfH * rect.width) / rect.height;
    if (halfW < minHalfWidth) {
      halfH *= minHalfWidth / halfW;
      halfW = minHalfWidth;
    }
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);

  let start: { x: number; y: number; yaw: number; tilt: number } | null = null;
  host.addEventListener('pointerdown', (e) => {
    start = { x: e.clientX, y: e.clientY, yaw: stage.yaw, tilt: stage.tilt };
    stage.dragging = true;
    host.style.cursor = 'grabbing';
  });
  window.addEventListener('pointermove', (e) => {
    if (!start) return;
    stage.yaw = start.yaw + (e.clientX - start.x) * 0.008;
    stage.tilt = Math.max(-0.5, Math.min(0.5, start.tilt + (e.clientY - start.y) * 0.004));
  });
  for (const name of ['pointerup', 'pointercancel']) {
    window.addEventListener(name, () => {
      start = null;
      stage.dragging = false;
      host.style.cursor = 'grab';
    });
  }
  return stage;
}

// Kreslí len vtedy, keď je plátno v zábere.
// `dt` je čas od predošlej snímky; po pauze sa zastropuje, aby diely neposkočili.
function loop(host: HTMLElement, frame: (dt: number) => void) {
  let visible = true;
  let running = false;
  let previous = performance.now();
  const tick = (now: number) => {
    if (!visible) {
      running = false;
      return;
    }
    frame(Math.max(0, Math.min(0.1, (now - previous) / 1000)));
    previous = now;
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }).observe(host);
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Kam sa pozerá kamera pri danej službe (index dielu). Gyroskop vystúpi k jadru, preto má jeho výšku. */
const focusLevel = (service: number) => (partFor(service) === GYRO ? CORE : partFor(service));

/** Ako dlho sa gyroskop roztvára okolo webu. */
const LOCK_SECONDS = 1.1;

export type AssemblyOptions = {
  canvas: HTMLCanvasElement;
  host: HTMLElement;
  /** Postup 0–1 cez celú sekciu. */
  progress: () => number;
  /** -1 úvod, 0–7 diel, 8 záver. */
  onStep: (step: number) => void;
  /** Poloha aktívneho dielu na plátne v pixeloch, alebo null. */
  onAnchor: (point: { x: number; y: number } | null, step: number) => void;
  /** Priblíženie zloženého stroja v úvode (1 = bez priblíženia). */
  introZoom?: number;
  /** Posun stroja nahor v jednotkách scény, napr. aby nebol pod textom. */
  lift?: number;
  /** Posun stroja v úvode, keď je zložený (predvolene rovnaký ako `lift`). */
  introLift?: number;
  /** Ako veľmi sa kamera posunie k aktívnemu dielu (0 = vôbec, 1 = diel v strede). */
  track?: number;
};

export function mountAssembly({
  canvas,
  host,
  progress,
  onStep,
  onAnchor,
  introZoom = 1,
  lift = 0,
  introLift = lift,
  track = 0,
}: AssemblyOptions) {
  const stage = createStage(canvas, host, 5.2, 2.9);
  if (!stage) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gyro = buildGyro();
  const parts = Array.from({ length: PART_COUNT }, (_, i) => (i === GYRO ? gyro : buildPart(i)));
  parts.forEach((p) => stage.root.add(p.group));

  const axisMaterial = new LineDashedMaterial({ color: INK, dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: 0.2 });
  const axis = new Line(
    new BufferGeometry().setFromPoints([new Vector3(0, -4.6, 0), new Vector3(0, 4.6, 0)]),
    axisMaterial,
  );
  axis.computeLineDistances();
  stage.root.add(axis);

  let explode = 0;
  let last = -2;
  const heights: number[] = [];
  // Gyroskop: `lock` 1 = obrúče stoja roztvorené okolo webu, `orb` = uhol krúženia, `rest` = kde zastanú.
  let lock = 0;
  let orb = 0;
  let rest: number | null = null;
  // S obmedzeným pohybom sa nič nedoťahuje, hneď platí cieľový stav.
  const ease = (from: number, to: number, k: number) => (reduce ? to : from + (to - from) * k);
  const point = new Vector3();
  let zoom = introZoom;
  let shift = introLift;

  loop(host, (dt) => {
    const p = progress();
    const target = smooth(0.01, 0.08, p) * (1 - smooth(0.93, 0.995, p));
    const step = p < 0.08 ? -1 : p > 0.92 ? PART_COUNT : Math.min(PART_COUNT - 1, Math.floor(((p - 0.08) / 0.84) * PART_COUNT));
    if (step !== last) {
      last = step;
      onStep(step);
    }
    explode = ease(explode, target, 0.12);
    const gap = 0.17 + explode * 0.86;
    if (!stage.dragging && !reduce) stage.yaw += 0.0016;
    stage.root.rotation.y = stage.yaw;
    stage.root.rotation.x = stage.tilt * 0.6;

    const single = step >= 0 && step < PART_COUNT;
    // Služby idú zhora nadol: prvá je najvyšší diel, aby sa stroj pri skrolovaní hýbal s prstom.
    const active = single ? partFor(step) : -1;
    const secured = active === GYRO;

    const locking = secured && explode > 0.8;
    if (reduce) lock = locking ? 1 : 0;
    else lock = Math.max(0, Math.min(1, lock + (locking ? dt : -dt) / LOCK_SECONDS));
    if (!reduce) {
      orb += 0.35 * (1 - lock) * dt;
      if (!locking) rest = null;
      else {
        rest ??= Math.round(orb / (Math.PI / 2)) * (Math.PI / 2);
        orb += (rest - orb) * (1 - Math.exp(-6 * lock * dt));
      }
    }
    // Najprv vystúpiť, potom roztvoriť, inak by obrúče preťali jadro.
    const u = Math.max(1 - explode, lock);
    const rise = smooth(0, 0.6, u);
    gyro.pose(smooth(0.35, 1, u), orb);

    parts.forEach((part, i) => {
      const y = i === CORE ? 3.5 * gap + 0.555 * (1 - explode) : (i - 3.5) * gap;
      heights[i] = heights[i] === undefined ? y : ease(heights[i], y, 0.18);
      part.group.position.y = heights[i];
      if (!reduce) part.group.rotation.y += SPIN[i] * (1 - explode * 0.7) * (i === CORE ? 1 - lock : 1) * dt;
      const opacity = !single || i === active || (secured && i === CORE) ? 1 : 0.2;
      part.material.opacity = ease(part.material.opacity, opacity, 0.14);
      const scale = ease(part.group.scale.x, i === active ? 1.06 : 1, 0.14);
      // Obrúče stoja aj zvislo, preto sa gyroskop zväčšuje rovnomerne.
      part.group.scale.set(scale, i === GYRO ? scale : 1, scale);
    });
    gyro.group.position.y = heights[GYRO] + (heights[CORE] - heights[GYRO]) * rise;
    axisMaterial.opacity = 0.15 + explode * 0.4;

    // Kamera sa počíta priamo zo skrolovania, nie z krokov, aby nikde neskočila.
    // Medzi dielmi prechádza plynule a pri každom chvíľu postojí.
    const at = Math.max(0, Math.min(PART_COUNT, ((p - 0.08) / 0.84) * PART_COUNT)) - 0.5;
    const base = Math.max(0, Math.min(PART_COUNT - 1, Math.floor(at)));
    const from = focusLevel(base);
    const to = focusLevel(Math.min(PART_COUNT - 1, base + 1));
    const focusY = (from + (to - from) * smooth(0.3, 0.7, at - base) - 3.5) * gap;
    const zoomTarget = introZoom + (1 - introZoom) * explode;
    const shiftTarget = introLift + (lift - focusY * track - introLift) * explode;
    zoom = ease(zoom, zoomTarget, 0.12);
    shift = ease(shift, shiftTarget, 0.12);
    if (Math.abs(stage.camera.zoom - zoom) > 1e-4) {
      stage.camera.zoom = zoom;
      stage.camera.updateProjectionMatrix();
    }
    stage.root.position.y = shift;
    stage.renderer.render(stage.scene, stage.camera);

    if (single && explode > 0.6) {
      parts[active].group.getWorldPosition(point);
      point.project(stage.camera);
      onAnchor({ x: (point.x * 0.5 + 0.5) * stage.size.w, y: (-point.y * 0.5 + 0.5) * stage.size.h }, step);
    } else {
      onAnchor(null, step);
    }
  });
  return true;
}

/** Jeden diel, pomaly sa otáča. Pre stránku služby. Gyroskop je roztvorený a chráni jadro. */
export function mountPart(canvas: HTMLCanvasElement, host: HTMLElement, index: number) {
  const stage = createStage(canvas, host, 1.85, 2.35);
  if (!stage) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (partFor(index) === GYRO) {
    const gyro = buildGyro();
    gyro.pose(1, 0);
    stage.root.add(gyro.group, buildPart(CORE).group);
  } else {
    stage.root.add(buildPart(partFor(index)).group);
  }
  loop(host, () => {
    if (!stage.dragging && !reduce) stage.yaw += 0.004;
    stage.root.rotation.y = stage.yaw;
    stage.root.rotation.x = stage.tilt * 0.6;
    stage.renderer.render(stage.scene, stage.camera);
  });
  return true;
}

/** Dve rovnaké kolesá, ktoré do seba zapadajú. Pre stránku O nás. */
export function mountPair(canvas: HTMLCanvasElement, host: HTMLElement) {
  const stage = createStage(canvas, host, 1.75, 2.55);
  if (!stage) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const distance = 1.05 * 2 - 1.05 * 0.11;
  const pair = [buildSolid(PAIR_GEAR), buildSolid(PAIR_GEAR)];
  pair.forEach((part, i) => {
    part.group.position.x = (i ? 1 : -1) * (distance / 2);
    stage.root.add(part.group);
  });
  // Os kolies je kolmo na pohľad, aby stáli vedľa seba.
  stage.yaw = Math.PI / 4;
  const offset = (Math.PI * 2) / 64;
  let angle = 0;
  loop(host, (dt) => {
    if (!reduce) angle += 0.45 * dt;
    pair[0].group.rotation.y = angle;
    pair[1].group.rotation.y = -angle + offset;
    stage.root.rotation.y = stage.yaw;
    stage.root.rotation.x = stage.tilt * 0.6;
    stage.renderer.render(stage.scene, stage.camera);
  });
  return true;
}
