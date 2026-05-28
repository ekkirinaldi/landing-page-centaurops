import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

interface Props {
  scores: Record<string, number>;
  position: [number, number, number] | null;
  presence: boolean;
  roomWidth?: number;
  roomDepth?: number;
  roomHeight?: number;
  nodes?: Record<string, [number, number, number]>;
}

const CYAN = 0x22d3ee;
const AMBER = 0xfbbf24;
const GRID = 0x1e293b;

/** Map room (x, y floor, z height) → Three.js (x, y-up, z depth). */
function roomToWorld(x: number, y: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(x, z, y);
}

/** Scale visual sizes from room footprint (reference layout is 4 m). */
function roomVisualScale(width: number, depth: number, height: number): number {
  const footprint = Math.max(Math.min(width, depth), 0.25);
  return Math.max(0.35, Math.min(footprint / 4, height / 2.5));
}

function roomDiagonal(width: number, depth: number, height: number): number {
  return Math.hypot(width, depth, height);
}

function clampHeight(z: number, roomHeight: number): number {
  const maxZ = Math.max(0.05, roomHeight * 0.95);
  return Math.min(Math.max(z, 0.05), maxZ);
}

function nodesFromRoom(
  width: number,
  depth: number,
  height: number,
): Record<string, [number, number, number]> {
  const z = clampHeight(height * 0.6, height);
  return {
    tx: [width / 2, depth / 2, z],
    rx_1: [0, 0, z],
    rx_2: [width, 0, z],
    rx_3: [width, depth, z],
    rx_4: [0, depth, z],
  };
}

function resolveNodes(
  nodes: Record<string, [number, number, number]> | undefined,
  width: number,
  depth: number,
  height: number,
): Record<string, [number, number, number]> {
  const fallback = nodesFromRoom(width, depth, height);
  if (!nodes || Object.keys(nodes).length === 0) return fallback;
  const resolved: Record<string, [number, number, number]> = { ...fallback };
  for (const [id, [x, y, z]] of Object.entries(nodes)) {
    resolved[id] = [x, y, clampHeight(z, height)];
  }
  return resolved;
}

function formatNodeLabel(id: string): string {
  return id.toUpperCase();
}

function makePresenceFigure(height: number): {
  group: THREE.Group;
  material: THREE.MeshStandardMaterial;
  geometries: THREE.BufferGeometry[];
} {
  const material = new THREE.MeshStandardMaterial({
    color: AMBER,
    emissive: AMBER,
    emissiveIntensity: 0.45,
    metalness: 0.12,
    roughness: 0.5,
    transparent: true,
    opacity: 0.94,
  });
  const geometries: THREE.BufferGeometry[] = [];
  const group = new THREE.Group();

  const addPart = (geo: THREE.BufferGeometry, x: number, y: number, z: number, rotZ = 0) => {
    geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.z = rotZ;
    group.add(mesh);
  };

  const headR = height * 0.085;
  const torsoR = height * 0.105;
  const legR = height * 0.052;
  const armR = height * 0.038;
  const legH = height * 0.44;
  const torsoLen = height * 0.24;
  const armLen = height * 0.14;
  const shoulderY = legH + height * 0.3;
  const headY = shoulderY + height * 0.11 + headR;

  addPart(new THREE.CylinderGeometry(legR, legR * 0.88, legH, 10), -torsoR * 0.38, legH / 2, 0);
  addPart(new THREE.CylinderGeometry(legR, legR * 0.88, legH, 10), torsoR * 0.38, legH / 2, 0);
  addPart(new THREE.CapsuleGeometry(torsoR, torsoLen, 6, 12), 0, legH + torsoLen / 2 + torsoR, 0);
  addPart(new THREE.SphereGeometry(headR, 14, 14), 0, headY, 0);
  addPart(new THREE.CapsuleGeometry(armR, armLen, 4, 8), -(torsoR + armR + 0.02), shoulderY, 0, 0.35);
  addPart(new THREE.CapsuleGeometry(armR, armLen, 4, 8), torsoR + armR + 0.02, shoulderY, 0, -0.35);

  return { group, material, geometries };
}

function makeNodeLabel(text: string, color: string, lift: number): CSS2DObject {
  const el = document.createElement('div');
  el.textContent = text;
  el.style.color = color;
  el.style.fontFamily = 'var(--font-mono, monospace)';
  el.style.fontSize = '10px';
  el.style.fontWeight = '600';
  el.style.letterSpacing = '0.06em';
  el.style.whiteSpace = 'nowrap';
  el.style.pointerEvents = 'none';
  el.style.userSelect = 'none';
  el.style.textShadow = '0 0 6px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.8)';
  const label = new CSS2DObject(el);
  label.position.set(0, lift, 0);
  return label;
}

export default function SpaceReaderRoom({
  scores,
  position,
  presence,
  roomWidth = 4,
  roomDepth = 4,
  roomHeight = 2.5,
  nodes,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ scores, position, presence });
  propsRef.current = { scores, position, presence };

  const resolvedNodes = resolveNodes(nodes, roomWidth, roomDepth, roomHeight);
  const geomKey = `${roomWidth}:${roomDepth}:${roomHeight}:${JSON.stringify(resolvedNodes)}`;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;

    const vis = roomVisualScale(roomWidth, roomDepth, roomHeight);
    const diag = roomDiagonal(roomWidth, roomDepth, roomHeight);
    const nodeRadius = 0.09 * vis;
    const nodeGlowRadius = 0.22 * vis;
    const roomSize = Math.min(roomWidth, roomDepth);
    const presenceFigureHeight = Math.min(roomHeight * 0.88, Math.max(1.4, roomSize * 0.42));
    const labelLift = 0.28 * vis;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050810);
    scene.fog = new THREE.Fog(0x050810, diag * 1.2, diag * 3.5);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const camDist = diag * 1.15;
    camera.position.set(
      roomWidth / 2 + camDist * 0.65,
      camDist * 0.75,
      roomDepth / 2 + camDist * 0.65,
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050810);
    container.appendChild(renderer.domElement);

    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(container.clientWidth, 300);
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.inset = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    container.appendChild(labelRenderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(roomWidth / 2, roomHeight * 0.35, roomDepth / 2);
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minDistance = diag * 0.45;
    controls.maxDistance = diag * 2.8;
    controls.update();

    scene.add(new THREE.AmbientLight(0x334155, 0.9));
    const key = new THREE.DirectionalLight(0x22d3ee, 0.35);
    key.position.set(roomWidth, roomHeight * 2, roomDepth);
    scene.add(key);

    const gridDivisions = Math.max(4, Math.round(Math.max(roomWidth, roomDepth)));
    const grid = new THREE.GridHelper(
      Math.max(roomWidth, roomDepth),
      gridDivisions,
      GRID,
      GRID,
    );
    grid.position.set(roomWidth / 2, 0.01, roomDepth / 2);
    scene.add(grid);

    const roomGeo = new THREE.BoxGeometry(roomWidth, roomHeight, roomDepth);
    const roomEdges = new THREE.EdgesGeometry(roomGeo);
    const roomLines = new THREE.LineSegments(
      roomEdges,
      new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.55 }),
    );
    roomLines.position.set(roomWidth / 2, roomHeight / 2, roomDepth / 2);
    scene.add(roomLines);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(roomWidth, roomDepth),
      new THREE.MeshBasicMaterial({ color: 0x0a1628, transparent: true, opacity: 0.55 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(roomWidth / 2, 0, roomDepth / 2);
    scene.add(floor);

    const nodeMeshes: Record<string, THREE.Mesh> = {};
    const nodeGlows: Record<string, THREE.Mesh> = {};
    for (const [id, [nx, ny, nz]] of Object.entries(resolvedNodes)) {
      const pos = roomToWorld(nx, ny, nz);
      const isTx = id === 'tx';
      const nodeColor = isTx ? '#4ade80' : '#22d3ee';
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(nodeGlowRadius, 16, 16),
        new THREE.MeshBasicMaterial({
          color: isTx ? 0x4ade80 : CYAN,
          transparent: true,
          opacity: 0.12,
        }),
      );
      glow.position.copy(pos);
      scene.add(glow);
      nodeGlows[id] = glow;

      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(nodeRadius, 12, 12),
        new THREE.MeshStandardMaterial({
          color: isTx ? 0x4ade80 : CYAN,
          emissive: isTx ? 0x4ade80 : CYAN,
          emissiveIntensity: 0.35,
          metalness: 0.2,
          roughness: 0.4,
        }),
      );
      mesh.position.copy(pos);
      mesh.add(makeNodeLabel(formatNodeLabel(id), nodeColor, labelLift));
      scene.add(mesh);
      nodeMeshes[id] = mesh;
    }

    const {
      group: presenceFigure,
      material: presenceMaterial,
      geometries: presenceGeometries,
    } = makePresenceFigure(presenceFigureHeight);
    presenceFigure.visible = false;
    scene.add(presenceFigure);

    const resize = () => {
      const w = container.clientWidth;
      const h = 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      labelRenderer.setSize(w, h);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = () => {
      if (disposed) return;
      frameId = requestAnimationFrame(animate);
      timer.update();
      const t = timer.getElapsed();

      const { scores: s, position: p, presence: pr } = propsRef.current;

      for (const [id, mesh] of Object.entries(nodeMeshes)) {
        const score = s[id] ?? 0;
        const intensity = Math.min(1, score / 3);
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.25 + intensity * 0.75;
        const glow = nodeGlows[id];
        glow.scale.setScalar(1 + intensity * 0.6);
        (glow.material as THREE.MeshBasicMaterial).opacity = 0.08 + intensity * 0.25;
      }

      if (pr && p) {
        const world = roomToWorld(p[0], p[1], 0);
        presenceFigure.visible = true;
        const bob = Math.sin(t * 3) * 0.015;
        presenceFigure.position.set(world.x, world.y + bob, world.z);
        const pulse = 0.75 + Math.sin(t * 4) * 0.1;
        presenceMaterial.opacity = pulse;
        presenceMaterial.emissiveIntensity = 0.35 + pulse * 0.25;
      } else {
        presenceFigure.visible = false;
      }

      controls.update();
      renderer.render(scene, camera);
      labelRenderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      timer.disconnect();
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      roomGeo.dispose();
      roomEdges.dispose();
      presenceMaterial.dispose();
      for (const geo of presenceGeometries) geo.dispose();
      container.removeChild(renderer.domElement);
      container.removeChild(labelRenderer.domElement);
    };
  }, [geomKey, roomWidth, roomDepth, roomHeight]);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: 300, display: 'block', cursor: 'grab' }}
      aria-label="3D room view — drag to orbit"
    />
  );
}
