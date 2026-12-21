import * as THREE from 'https://unpkg.com/three@0.168.0/build/three.module.js';
import {
  BLOCK_CATEGORIES,
  BLOCK_LIST,
  createMaterialFactory,
  getBlock,
  getBlockIconUrl,
} from './blocks.js';
import { executeCommand } from './commands.js';
import { MinecraftMultiplayer } from './multiplayer.js';
import { MinecraftAudio } from './audio.js';
import { loadWorldFromIndexedDb, saveWorldToIndexedDb } from './storage.js';

// ============================================================
// SETUP SCENE, CAMERA, RENDERER, SKY & LIGHTING
// ============================================================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

const scene = new THREE.Scene();
scene.background = new THREE.Color('#8ec8ff');
scene.fog = new THREE.Fog('#8ec8ff', 28, 62);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 140);
camera.rotation.order = 'YXZ';
scene.add(camera);

const ambientLight = new THREE.AmbientLight(0xdcebff, 0.62);
scene.add(ambientLight);
const hemiLight = new THREE.HemisphereLight(0xcbe6ff, 0x5c6e45, 0.52);
scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(0xfff5d1, 0.95);
sunLight.position.set(35, 55, 25);
scene.add(sunLight);

// Visible Minecraft Square Sun & Moon!
const sunMesh = new THREE.Mesh(
  new THREE.BoxGeometry(7, 7, 1),
  new THREE.MeshBasicMaterial({ color: 0xfff08a, fog: false }),
);
const moonMesh = new THREE.Mesh(
  new THREE.BoxGeometry(5.5, 5.5, 1),
  new THREE.MeshBasicMaterial({ color: 0xdbe6ff, fog: false }),
);
scene.add(sunMesh, moonMesh);

// Floating blocky clouds
const cloudGroup = new THREE.Group();
const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, fog: true });
for (let i = 0; i < 24; i++) {
  const c = new THREE.Mesh(new THREE.BoxGeometry(7 + Math.random() * 10, 1.1, 5 + Math.random() * 7), cloudMat);
  c.position.set((Math.random() - 0.5) * 140, 29 + Math.random() * 5, (Math.random() - 0.5) * 140);
  cloudGroup.add(c);
}
scene.add(cloudGroup);

// First-person held block / hand attached to camera!
const handPivot = new THREE.Group();
handPivot.position.set(0.56, -0.46, -0.78);
handPivot.rotation.set(0.18, -0.62, 0.12);
const heldBlockMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.34, 0.34, 0.34),
  new THREE.MeshLambertMaterial({ color: 0x5ea832 }),
);
const bareArmMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.52, 0.22),
  new THREE.MeshLambertMaterial({ color: 0xd9a77e }),
);
bareArmMesh.position.set(0.06, -0.18, 0.08);
bareArmMesh.rotation.x = 0.55;
bareArmMesh.visible = false;
handPivot.add(heldBlockMesh, bareArmMesh);
camera.add(handPivot);

// Highlight wireframe box
const highlightMesh = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.015, 1.015, 1.015)),
  new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.85 }),
);
highlightMesh.visible = false;
scene.add(highlightMesh);

const audio = new MinecraftAudio();
const materials = createMaterialFactory(THREE);
const geoFull = new THREE.BoxGeometry(1, 1, 1);
const geoSlab = new THREE.BoxGeometry(1, 0.5, 1);
const geoPlate = new THREE.BoxGeometry(1, 0.16, 1);
const geoFence = new THREE.BoxGeometry(0.4, 1, 0.4);
const geoCross = new THREE.PlaneGeometry(0.95, 0.95);

// ============================================================
// INFINITE-FEELING CHUNKED WORLD STATE
// ============================================================
const CHUNK_SIZE = 12;
const VIEW_RADIUS = 3; // 7x7 chunks around player = 84x84 active + infinite streaming!
const loadedChunks = new Map(); // "cx,cz" -> Set<key>
const worldMap = new Map(); // "x,y,z" -> { id, mesh }
const editsMap = new Map(); // "x,y,z" -> id|null (saved in IndexedDB & synced via MP!)
const commandBlocks = new Map(); // "x,y,z" -> command string
const interactiveMeshes = [];

const keyOf = (x, y, z) => `${x},${y},${z}`;
const chunkKeyOf = (cx, cz) => `${cx},${cz}`;

function updateHeldItemVisual(blockId) {
  const def = blockId ? getBlock(blockId) : null;
  if (!def) {
    heldBlockMesh.visible = false;
    bareArmMesh.visible = true;
    return;
  }
  heldBlockMesh.visible = true;
  bareArmMesh.visible = false;
  heldBlockMesh.material = materials.get(blockId);
  heldBlockMesh.scale.set(
    def.cross ? 0.8 : 1,
    def.shape === 'slab' ? 0.5 : def.shape === 'plate' ? 0.2 : 1,
    def.cross ? 0.15 : 1,
  );
}

function buildMeshForBlock(blockId, x, y, z) {
  const def = getBlock(blockId);
  if (!def) return null;
  const mat = materials.get(blockId);
  let mesh;
  if (def.cross) {
    const g = new THREE.Group();
    const p1 = new THREE.Mesh(geoCross, mat);
    const p2 = new THREE.Mesh(geoCross, mat);
    p2.rotation.y = Math.PI / 2;
    g.add(p1, p2);
    mesh = g;
    mesh.position.set(x, y, z);
  } else if (def.shape === 'slab') {
    mesh = new THREE.Mesh(geoSlab, mat);
    mesh.position.set(x, y - 0.25, z);
  } else if (def.shape === 'plate') {
    mesh = new THREE.Mesh(geoPlate, mat);
    mesh.position.set(x, y - 0.42, z);
  } else if (def.shape === 'fence') {
    mesh = new THREE.Mesh(geoFence, mat);
    mesh.position.set(x, y, z);
  } else if (def.shape === 'stairs') {
    const g = new THREE.Group();
    const bot = new THREE.Mesh(geoSlab, mat);
    bot.position.set(0, -0.25, 0);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 0.5), mat);
    top.position.set(0, 0.25, -0.25);
    g.add(bot, top);
    mesh = g;
    mesh.position.set(x, y, z);
  } else {
    mesh = new THREE.Mesh(geoFull, mat);
    mesh.position.set(x, y, z);
  }
  mesh.userData.key = keyOf(x, y, z);
  return mesh;
}

function registerRaycastMesh(mesh, k) {
  if (mesh.isGroup) {
    mesh.children.forEach((c) => {
      c.userData.key = k;
      interactiveMeshes.push(c);
    });
  } else {
    interactiveMeshes.push(mesh);
  }
}

function unregisterRaycastMesh(mesh) {
  const removeOne = (m) => {
    const i = interactiveMeshes.indexOf(m);
    if (i !== -1) interactiveMeshes.splice(i, 1);
  };
  if (mesh.isGroup) mesh.children.forEach(removeOne);
  else removeOne(mesh);
}

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = window.setTimeout(() => {
    saveTimer = null;
    const edits = [];
    for (const [k, id] of editsMap.entries()) {
      const [x, y, z] = k.split(',').map(Number);
      edits.push([x, y, z, id]);
    }
    const cmds = Array.from(commandBlocks.entries());
    saveWorldToIndexedDb({ edits, cmds, player: { x: player.x, y: player.y, z: player.z, mode: player.mode } });
  }, 800);
}

function setBlock(x, y, z, blockId, sync = false, recordEdit = true) {
  x = Math.floor(x); y = Math.floor(y); z = Math.floor(z);
  if (y < 0 || y > 60) return;
  const k = keyOf(x, y, z);
  const existing = worldMap.get(k);
  if (existing) {
    scene.remove(existing.mesh);
    unregisterRaycastMesh(existing.mesh);
    worldMap.delete(k);
  }
  if (blockId && getBlock(blockId)) {
    const mesh = buildMeshForBlock(blockId, x, y, z);
    if (mesh) {
      scene.add(mesh);
      registerRaycastMesh(mesh, k);
      worldMap.set(k, { id: blockId, mesh });
    }
  }
  const cx = Math.floor(x / CHUNK_SIZE);
  const cz = Math.floor(z / CHUNK_SIZE);
  const ck = chunkKeyOf(cx, cz);
  if (!loadedChunks.has(ck)) loadedChunks.set(ck, new Set());
  if (blockId) loadedChunks.get(ck).add(k);
  else loadedChunks.get(ck).delete(k);

  if (recordEdit) {
    editsMap.set(k, blockId || null);
    scheduleSave();
  }
  if (sync && mp?.connected) mp.sendBlock(x, y, z, blockId || null);
}

function isSolid(x, y, z) {
  const entry = worldMap.get(keyOf(Math.floor(x), Math.floor(y), Math.floor(z)));
  if (!entry) return false;
  const def = getBlock(entry.id);
  return def ? !def.nonSolid : false;
}

function isInWater(x, y, z) {
  const entry = worldMap.get(keyOf(Math.floor(x), Math.floor(y), Math.floor(z)));
  return entry?.id === 'water';
}

// ============================================================
// DETERMINISTIC NOISE, BIOMES & FLAT SPAWN PLAZA
// ============================================================
function hash2(x, z, seed = 1337) {
  const n = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function terrainHeight(x, z) {
  // Smooth flat spawn plaza around (0, -4) so NO starter block ever sinks!
  const dSpawn = Math.hypot(x, z + 2);
  if (dSpawn < 8.5) return 9;
  const raw =
    9 +
    Math.sin(x * 0.09) * Math.cos(z * 0.09) * 3.8 +
    Math.sin((x + z) * 0.05) * 2.2 +
    Math.cos((x - z) * 0.07) * 1.4;
  if (dSpawn < 15) {
    const t = (dSpawn - 8.5) / 6.5;
    return Math.max(4, Math.floor(9 * (1 - t) + raw * t));
  }
  return Math.max(4, Math.floor(raw));
}

function biomeAt(x, z) {
  if (Math.hypot(x, z + 2) < 16) return 'plains';
  const v = Math.sin(x * 0.035 + 1.1) + Math.cos(z * 0.035 - 0.7);
  if (v > 1.1) return 'desert';
  if (v < -1.1) return 'snow';
  return 'plains';
}

function addChunkBlock(x, y, z, id, ckSet) {
  const k = keyOf(x, y, z);
  const effectiveId = editsMap.has(k) ? editsMap.get(k) : id;
  if (!effectiveId || !getBlock(effectiveId)) return;
  const mesh = buildMeshForBlock(effectiveId, x, y, z);
  if (mesh) {
    scene.add(mesh);
    registerRaycastMesh(mesh, k);
    worldMap.set(k, { id: effectiveId, mesh });
    ckSet.add(k);
  }
}

function generateChunk(cx, cz) {
  const ck = chunkKeyOf(cx, cz);
  if (loadedChunks.has(ck)) return;
  const ckSet = new Set();
  loadedChunks.set(ck, ckSet);

  const x0 = cx * CHUNK_SIZE;
  const z0 = cz * CHUNK_SIZE;

  for (let dx = 0; dx < CHUNK_SIZE; dx++) {
    for (let dz = 0; dz < CHUNK_SIZE; dz++) {
      const x = x0 + dx;
      const z = z0 + dz;
      const h = terrainHeight(x, z);
      const biome = biomeAt(x, z);

      addChunkBlock(x, 0, z, 'bedrock', ckSet);

      // Visible top shell + ores underneath
      const startY = Math.max(1, h - 2);
      for (let y = startY; y <= h; y++) {
        if (y === h) {
          if (h <= 6) addChunkBlock(x, y, z, 'sand', ckSet);
          else if (biome === 'desert') addChunkBlock(x, y, z, 'sand', ckSet);
          else if (biome === 'snow') addChunkBlock(x, y, z, 'snow_block', ckSet);
          else addChunkBlock(x, y, z, 'grass_block', ckSet);
        } else {
          const r = hash2(x, z, y + 7);
          if (y === h - 2 && r < 0.06) addChunkBlock(x, y, z, 'diamond_ore', ckSet);
          else if (y === h - 2 && r < 0.14) addChunkBlock(x, y, z, 'iron_ore', ckSet);
          else addChunkBlock(x, y, z, biome === 'desert' ? 'sandstone' : 'dirt', ckSet);
        }
      }

      // Ocean water level at y = 7
      for (let wy = h + 1; wy <= 7; wy++) {
        addChunkBlock(x, wy, z, 'water', ckSet);
      }

      // Trees & flowers (outside flat spawn plaza)
      if (h > 7 && Math.hypot(x, z + 2) > 9.5) {
        const rnd = hash2(x, z, 99);
        if (biome === 'plains' && rnd < 0.014) {
          const log = hash2(x, z, 42) < 0.3 ? 'birch_log' : 'oak_log';
          const leaf = log === 'birch_log' ? 'birch_leaves' : 'oak_leaves';
          for (let i = 1; i <= 4; i++) addChunkBlock(x, h + i, z, log, ckSet);
          for (let lx = -2; lx <= 2; lx++) {
            for (let lz = -2; lz <= 2; lz++) {
              for (let ly = 3; ly <= 5; ly++) {
                if (Math.abs(lx) === 2 && Math.abs(lz) === 2 && ly === 5) continue;
                if (lx === 0 && lz === 0 && ly <= 4) continue;
                if (!worldMap.has(keyOf(x + lx, h + ly, z + lz))) {
                  addChunkBlock(x + lx, h + ly, z + lz, leaf, ckSet);
                }
              }
            }
          }
        } else if (biome === 'snow' && rnd < 0.012) {
          for (let i = 1; i <= 5; i++) addChunkBlock(x, h + i, z, 'spruce_log', ckSet);
          for (let lx = -1; lx <= 1; lx++) {
            for (let lz = -1; lz <= 1; lz++) {
              for (let ly = 3; ly <= 5; ly++) {
                if (lx === 0 && lz === 0 && ly <= 5) continue;
                addChunkBlock(x + lx, h + ly, z + lz, 'spruce_leaves', ckSet);
              }
            }
          }
        } else if (biome === 'desert' && rnd < 0.01) {
          addChunkBlock(x, h + 1, z, 'cactus', ckSet);
          addChunkBlock(x, h + 2, z, 'cactus', ckSet);
        } else if (biome === 'plains' && rnd < 0.055) {
          const fl = ['poppy', 'dandelion', 'blue_orchid', 'tall_grass'][Math.floor(hash2(x, z, 11) * 4)];
          addChunkBlock(x, h + 1, z, fl, ckSet);
        }
      }
    }
  }

  // Apply any player edits inside this chunk
  for (const [k, id] of editsMap.entries()) {
    const [ex, ey, ez] = k.split(',').map(Number);
    if (Math.floor(ex / CHUNK_SIZE) === cx && Math.floor(ez / CHUNK_SIZE) === cz) {
      if (id && !worldMap.has(k)) setBlock(ex, ey, ez, id, false, false);
    }
  }
}

function unloadFarChunks(pcx, pcz) {
  for (const [ck, keysSet] of loadedChunks.entries()) {
    const [cx, cz] = ck.split(',').map(Number);
    if (Math.abs(cx - pcx) > VIEW_RADIUS + 1 || Math.abs(cz - pcz) > VIEW_RADIUS + 1) {
      for (const k of keysSet) {
        const entry = worldMap.get(k);
        if (entry) {
          scene.remove(entry.mesh);
          unregisterRaycastMesh(entry.mesh);
          worldMap.delete(k);
        }
      }
      loadedChunks.delete(ck);
    }
  }
}

function updateChunks() {
  const pcx = Math.floor(player.x / CHUNK_SIZE);
  const pcz = Math.floor(player.z / CHUNK_SIZE);
  for (let dx = -VIEW_RADIUS; dx <= VIEW_RADIUS; dx++) {
    for (let dz = -VIEW_RADIUS; dz <= VIEW_RADIUS; dz++) {
      generateChunk(pcx + dx, pcz + dz);
    }
  }
  unloadFarChunks(pcx, pcz);
}

function buildSpawnPlaza() {
  // Clean stone-brick starter platform at y = 9 with every showcase block sitting cleanly ON TOP at y = 10!
  for (let x = -5; x <= 5; x++) {
    for (let z = -7; z <= -2; z++) {
      setBlock(x, 9, z, (x + z) % 2 === 0 ? 'stone_bricks' : 'polished_andesite', false, false);
    }
  }
  // Glowstone corner lanterns
  setBlock(-5, 10, -7, 'lantern', false, false);
  setBlock(5, 10, -7, 'lantern', false, false);
  setBlock(-5, 10, -2, 'lantern', false, false);
  setBlock(5, 10, -2, 'lantern', false, false);

  // Clean row of interactive showcase blocks sitting squarely at y = 10!
  setBlock(0, 10, -5, 'command_block', false, false);
  commandBlocks.set(keyOf(0, 10, -5), '/summon creeper ~3 ~1 ~');
  setBlock(-2, 10, -5, 'repeating_command_block', false, false);
  commandBlocks.set(keyOf(-2, 10, -5), '/say Wiederhol-Befehlsblock aktiv!');
  setBlock(2, 10, -5, 'crafting_table', false, false);
  setBlock(-4, 10, -5, 'tnt', false, false);
  setBlock(4, 10, -5, 'beacon', false, false);
  setBlock(0, 10, -6, 'diamond_block', false, false);
}

// ============================================================
// MOBS (Cow, Pig, Sheep, Zombie, Creeper)
// ============================================================
const mobs = [];
const MOB_COLORS = {
  cow: { body: 0x5c3d2e, head: 0x3b261c },
  pig: { body: 0xf2a2a8, head: 0xe68a91 },
  sheep: { body: 0xf2f2f2, head: 0xd9c7b2 },
  zombie: { body: 0x3d6e8f, head: 0x528f48 },
  creeper: { body: 0x4fb53e, head: 0x3e992f },
};

function spawnMob(type, x, y, z) {
  const c = MOB_COLORS[type] || MOB_COLORS.cow;
  const g = new THREE.Group();
  const isTall = type === 'zombie' || type === 'creeper';
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(isTall ? 0.65 : 0.85, isTall ? 1.1 : 0.6, isTall ? 0.45 : 1.1),
    new THREE.MeshLambertMaterial({ color: c.body }),
  );
  body.position.y = isTall ? 0.95 : 0.6;
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.55, 0.55),
    new THREE.MeshLambertMaterial({ color: c.head }),
  );
  head.position.set(0, isTall ? 1.78 : 0.95, isTall ? 0 : 0.65);
  g.add(body, head);
  g.position.set(x, y, z);
  scene.add(g);
  mobs.push({ type, mesh: g, x, y, z, yaw: Math.random() * Math.PI * 2, timer: Math.random() * 3 });
}

function updateMobs(dt) {
  for (const m of mobs) {
    m.timer -= dt;
    if (m.timer <= 0) {
      m.timer = 1.6 + Math.random() * 2.5;
      m.yaw += (Math.random() - 0.5) * 2.2;
    }
    const nx = m.x + Math.sin(m.yaw) * dt * 1.4;
    const nz = m.z + Math.cos(m.yaw) * dt * 1.4;
    if (Math.hypot(nx - player.x, nz - player.z) < 38) {
      m.x = nx;
      m.z = nz;
    } else {
      m.yaw += Math.PI;
    }
    const groundY = terrainHeight(Math.round(m.x), Math.round(m.z)) + 0.5;
    m.y += (groundY - m.y) * Math.min(1, dt * 6);
    m.mesh.position.set(m.x, m.y, m.z);
    m.mesh.rotation.y = m.yaw;
  }
}

// ============================================================
// PLAYER, CONTROLS & PHYSICS
// ============================================================
const player = {
  x: 0,
  y: 12.2,
  z: 2.5,
  vy: 0,
  yaw: 0,
  pitch: -0.1,
  onGround: false,
  flying: false,
  health: 20,
  mode: 'creative',
  name: 'Steve',
};

const hotbar = [
  'grass_block',
  'stone_bricks',
  'oak_planks',
  'diamond_block',
  'command_block',
  'tnt',
  'glass',
  'glowstone',
  'water',
];
let activeSlot = 0;

let gameStarted = false;
let uiOpen = false;
let worldTime = 0.28;
let weather = 'clear';
let lastSpaceMs = 0;
let editingCmdKey = null;
let swingAnim = 0;
let stepAccum = 0;
let lastRepeatCmd = 0;
const keys = new Set();

function updateHearts() {
  const full = Math.max(0, Math.ceil(player.health / 2));
  document.getElementById('hearts-bar').textContent = '❤️'.repeat(full) + '🖤'.repeat(10 - full);
}

// Remote multiplayer avatars
const remotePlayers = new Map();
function updateRemoteAvatar(id, data) {
  let rp = remotePlayers.get(id);
  if (!rp) {
    const g = new THREE.Group();
    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.9, 0.35),
      new THREE.MeshLambertMaterial({ color: 0x00a8c6 }),
    );
    torso.position.y = 0.95;
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.MeshLambertMaterial({ color: 0xd9a77e }),
    );
    head.position.y = 1.65;
    g.add(torso, head);
    scene.add(g);
    rp = { mesh: g };
    remotePlayers.set(id, rp);
  }
  rp.mesh.position.set(data.x, data.y - 1.5, data.z);
  rp.mesh.rotation.y = data.yaw || 0;
}

// ============================================================
// CHAT & COMMAND API
// ============================================================
const chatLog = document.getElementById('chat-log');
const chatInput = document.getElementById('chat-input');

function addChat(sender, text, color = '#ffffff') {
  const line = document.createElement('div');
  line.className = 'chat-line';
  line.style.color = color;
  line.textContent = sender ? `<${sender}> ${text}` : text;
  chatLog.appendChild(line);
  while (chatLog.children.length > 10) chatLog.removeChild(chatLog.firstChild);
}

function explodeAt(cx, cy, cz, r = 3) {
  cx = Math.floor(cx); cy = Math.floor(cy); cz = Math.floor(cz);
  audio.playExplosion();
  for (let dx = -r; dx <= r; dx++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dy * dy + dz * dz <= r * r) {
          const entry = worldMap.get(keyOf(cx + dx, cy + dy, cz + dz));
          if (entry && !getBlock(entry.id)?.unbreakable) {
            setBlock(cx + dx, cy + dy, cz + dz, null, true);
          }
        }
      }
    }
  }
  addChat('TNT', `BOOM! Explosion bei ${cx} ${cy} ${cz}!`, '#ff884d');
}

const cmdApi = {
  player,
  get playerName() { return player.name; },
  setBlock: (x, y, z, id, sync) => setBlock(x, y, z, id, sync),
  giveBlock: (id) => {
    hotbar[activeSlot] = id;
    renderHotbar();
  },
  teleport: (x, y, z) => {
    player.x = x; player.y = y; player.z = z; player.vy = 0;
    updateChunks();
  },
  setTime: (t) => { worldTime = t; },
  setWeather: (w) => { weather = w; },
  setGameMode: (m) => {
    player.mode = m;
    if (m === 'survival') player.flying = false;
    document.getElementById('hearts-bar').classList.toggle('hidden', m === 'creative');
    updateHearts();
  },
  summonMob: (type, x, y, z) => spawnMob(type, x, y, z),
  explode: explodeAt,
  clearHotbar: () => {
    for (let i = 0; i < 9; i++) hotbar[i] = 'air';
    renderHotbar();
  },
  addChat,
};

// ============================================================
// MULTIPLAYER (PeerJS)
// ============================================================
const mp = new MinecraftMultiplayer({
  onStatus: (msg, ok, code) => {
    document.getElementById('mp-status').textContent = `Status: ${msg}`;
    addChat('MP', msg, ok ? '#66ff88' : '#ff6666');
    if (code) document.getElementById('mp-code').value = code;
  },
  onSystemMsg: (msg) => addChat('MP', msg, '#66d9ff'),
  onRemoteBlock: (x, y, z, id) => setBlock(x, y, z, id, false, true),
  onRemoteMove: (id, data) => updateRemoteAvatar(id, data),
  onPlayerLeave: (id) => {
    const rp = remotePlayers.get(id);
    if (rp) { scene.remove(rp.mesh); remotePlayers.delete(id); }
  },
  onChat: (sender, text) => addChat(sender, text, '#d9f2ff'),
  getWorldEdits: () => {
    const arr = [];
    for (const [k, id] of editsMap.entries()) {
      const [x, y, z] = k.split(',').map(Number);
      arr.push([x, y, z, id]);
    }
    return arr;
  },
});

// ============================================================
// UI: HOTBAR, INVENTORY (922 BLOCKS), COMMAND BLOCK, MP
// ============================================================
document.getElementById('block-count-badge').textContent =
  `${BLOCK_LIST.length} Blöcke · Command Block · Multiplayer`;
document.getElementById('inv-title').textContent =
  `Kreativ-Inventar (${BLOCK_LIST.length} Blöcke)`;

function renderHotbar() {
  const el = document.getElementById('hotbar');
  el.innerHTML = '';
  hotbar.forEach((id, i) => {
    const slot = document.createElement('div');
    slot.className = 'hotbar-slot' + (i === activeSlot ? ' active' : '');
    slot.innerHTML = `<span class="slot-num">${i + 1}</span>`;
    if (id && getBlock(id)) {
      const img = document.createElement('img');
      img.src = getBlockIconUrl(id);
      slot.appendChild(img);
    }
    slot.onclick = () => { activeSlot = i; renderHotbar(); };
    el.appendChild(slot);
  });
  const activeDef = getBlock(hotbar[activeSlot]);
  document.getElementById('selected-label').textContent = activeDef ? activeDef.name : 'Leer';
  updateHeldItemVisual(activeDef ? activeDef.id : null);
}

let activeCat = 'all';
function renderInventory() {
  const tabsEl = document.getElementById('inv-tabs');
  tabsEl.innerHTML = '';
  BLOCK_CATEGORIES.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'inv-tab' + (activeCat === c.id ? ' active' : '');
    b.textContent = c.label;
    b.onclick = () => { activeCat = c.id; renderInventory(); };
    tabsEl.appendChild(b);
  });

  const q = document.getElementById('inv-search').value.trim().toLowerCase();
  const grid = document.getElementById('inv-grid');
  grid.innerHTML = '';

  const filtered = BLOCK_LIST.filter((b) => {
    if (activeCat !== 'all' && b.cat !== activeCat) return false;
    if (q && !b.name.toLowerCase().includes(q) && !b.id.toLowerCase().includes(q)) return false;
    return true;
  });

  const frag = document.createDocumentFragment();
  for (const b of filtered.slice(0, 360)) {
    const item = document.createElement('div');
    item.className = 'inv-item';
    item.title = `${b.name} (${b.id})`;
    const img = document.createElement('img');
    img.src = getBlockIconUrl(b.id);
    const label = document.createElement('span');
    label.textContent = b.name;
    item.append(img, label);
    item.onclick = () => {
      hotbar[activeSlot] = b.id;
      renderHotbar();
      closeAllModals();
    };
    frag.appendChild(item);
  }
  grid.appendChild(frag);
}

function openModal(id) {
  uiOpen = true;
  document.exitPointerLock?.();
  document.getElementById(id).classList.remove('hidden');
}

function closeAllModals() {
  uiOpen = false;
  ['inv-modal', 'cmd-modal', 'mp-modal'].forEach((id) =>
    document.getElementById(id).classList.add('hidden'),
  );
  chatInput.classList.add('hidden');
  if (gameStarted) canvas.requestPointerLock?.();
}

function openCommandBlock(k = null) {
  editingCmdKey = k;
  document.getElementById('cmd-input').value =
    (k && commandBlocks.get(k)) || '/fill ~-2 ~ ~-2 ~2 ~ ~2 diamond_block';
  document.getElementById('cmd-output').textContent = 'Bereit.';
  openModal('cmd-modal');
}

// ============================================================
// RAYCAST BREAK / PLACE / INTERACT
// ============================================================
const raycaster = new THREE.Raycaster();
raycaster.far = 7;

function getLookHit() {
  raycaster.setFromCamera({ x: 0, y: 0 }, camera);
  const hits = raycaster.intersectObjects(interactiveMeshes, false);
  if (!hits.length) return null;
  const hit = hits[0];
  const k = hit.object.userData?.key;
  if (!k) return null;
  const [x, y, z] = k.split(',').map(Number);
  return { x, y, z, key: k, normal: hit.face?.normal };
}

canvas.addEventListener('mousedown', (e) => {
  audio.init();
  if (!gameStarted || uiOpen) return;
  if (document.pointerLockElement !== canvas) {
    canvas.requestPointerLock?.();
    return;
  }
  const hit = getLookHit();
  if (!hit) return;

  if (e.button === 0) {
    swingAnim = 1;
    const entry = worldMap.get(hit.key);
    if (entry && (!getBlock(entry.id)?.unbreakable || player.mode === 'creative')) {
      setBlock(hit.x, hit.y, hit.z, null, true);
      audio.playBreak();
    }
  } else if (e.button === 2) {
    swingAnim = 1;
    const entry = worldMap.get(hit.key);
    const def = entry ? getBlock(entry.id) : null;
    if (def?.interactive === 'command_block') {
      openCommandBlock(hit.key);
      return;
    }
    if (def?.interactive === 'tnt') {
      explodeAt(hit.x, hit.y, hit.z, 3);
      return;
    }
    if (def?.interactive === 'crafting') {
      renderInventory();
      openModal('inv-modal');
      return;
    }
    if (!hit.normal) return;
    const nx = hit.x + Math.round(hit.normal.x);
    const ny = hit.y + Math.round(hit.normal.y);
    const nz = hit.z + Math.round(hit.normal.z);
    const sel = hotbar[activeSlot];
    if (sel && getBlock(sel)) {
      setBlock(nx, ny, nz, sel, true);
      audio.playPlace();
    }
  }
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement !== canvas || uiOpen) return;
  player.yaw -= e.movementX * 0.0022;
  player.pitch = Math.max(-1.5, Math.min(1.5, player.pitch - e.movementY * 0.0022));
});

window.addEventListener('wheel', (e) => {
  if (!gameStarted || uiOpen) return;
  activeSlot = (activeSlot + (e.deltaY > 0 ? 1 : -1) + 9) % 9;
  renderHotbar();
});

window.addEventListener('keydown', (e) => {
  audio.init();
  if (!gameStarted) return;
  if (e.code === 'Escape') { closeAllModals(); return; }
  if (document.activeElement === chatInput) {
    if (e.code === 'Enter') {
      const txt = chatInput.value.trim();
      chatInput.value = '';
      chatInput.classList.add('hidden');
      uiOpen = false;
      canvas.requestPointerLock?.();
      if (!txt) return;
      if (txt.startsWith('/')) {
        const res = executeCommand(txt, cmdApi);
        audio.playCommand();
        addChat('System', res.msg, res.ok ? '#88ff88' : '#ff6666');
      } else {
        addChat(player.name, txt);
        mp.sendChat(player.name, txt);
      }
    }
    return;
  }
  if (e.code === 'KeyT' && !uiOpen) {
    e.preventDefault();
    uiOpen = true;
    document.exitPointerLock?.();
    chatInput.classList.remove('hidden');
    chatInput.focus();
    return;
  }
  if (e.code === 'KeyE' && !uiOpen) {
    e.preventDefault();
    renderInventory();
    openModal('inv-modal');
    return;
  }
  if (e.code.startsWith('Digit') && !uiOpen) {
    const d = parseInt(e.code.replace('Digit', ''), 10);
    if (d >= 1 && d <= 9) { activeSlot = d - 1; renderHotbar(); }
  }
  if (e.code === 'Space' && !uiOpen && player.mode === 'creative') {
    const now = performance.now();
    if (now - lastSpaceMs < 300) {
      player.flying = !player.flying;
      addChat('System', player.flying ? 'Flugmodus AN' : 'Flugmodus AUS', '#ffe57f');
    }
    lastSpaceMs = now;
  }
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

// ============================================================
// UI BUTTONS & INIT
// ============================================================
async function startGame(mode) {
  audio.init();
  player.name = document.getElementById('player-name').value.trim() || 'Steve';
  player.mode = mode;

  // Load saved world from IndexedDB (just like Eaglercraft!)
  const saved = await loadWorldFromIndexedDb();
  if (saved?.edits?.length) {
    for (const [x, y, z, id] of saved.edits) {
      editsMap.set(keyOf(x, y, z), id);
      setBlock(x, y, z, id, false, false);
    }
    if (Array.isArray(saved.cmds)) {
      for (const [k, v] of saved.cmds) commandBlocks.set(k, v);
    }
    addChat('Speicher', `Gespeicherte Welt geladen (${saved.edits.length} Änderungen).`, '#66d9ff');
  }

  gameStarted = true;
  document.getElementById('title-screen').classList.add('hidden');
  ['crosshair', 'hud-top', 'hud-bottom', 'chat-box'].forEach((id) =>
    document.getElementById(id).classList.remove('hidden'),
  );
  document.getElementById('hearts-bar').classList.toggle('hidden', mode === 'creative');
  updateHearts();
  renderHotbar();
  addChat('Minecraft', `Willkommen! ${BLOCK_LIST.length} Blöcke · Auto-Save (IndexedDB) aktiv.`, '#ffe57f');
  canvas.requestPointerLock?.();
}

document.getElementById('btn-play-creative').onclick = () => startGame('creative');
document.getElementById('btn-play-survival').onclick = () => startGame('survival');
document.getElementById('btn-open-mp-title').onclick = async () => {
  await startGame('creative');
  openModal('mp-modal');
};
document.getElementById('btn-inv').onclick = () => { renderInventory(); openModal('inv-modal'); };
document.getElementById('btn-close-inv').onclick = closeAllModals;
document.getElementById('inv-search').oninput = renderInventory;
document.getElementById('btn-cmd').onclick = () => openCommandBlock(null);
document.getElementById('btn-cmd-close').onclick = closeAllModals;
document.getElementById('btn-cmd-save').onclick = () => {
  const val = document.getElementById('cmd-input').value.trim();
  if (editingCmdKey) {
    commandBlocks.set(editingCmdKey, val);
    scheduleSave();
  }
  document.getElementById('cmd-output').textContent = 'Befehl gespeichert (IndexedDB)!';
};
document.getElementById('btn-cmd-run').onclick = () => {
  const val = document.getElementById('cmd-input').value.trim();
  let origin = null;
  if (editingCmdKey) {
    commandBlocks.set(editingCmdKey, val);
    scheduleSave();
    const [x, y, z] = editingCmdKey.split(',').map(Number);
    origin = { x, y, z };
  }
  const res = executeCommand(val, cmdApi, origin);
  audio.playCommand();
  document.getElementById('cmd-output').textContent = res.msg;
  addChat('Befehlsblock', res.msg, res.ok ? '#88ff88' : '#ff6666');
};
document.getElementById('btn-mp').onclick = () => openModal('mp-modal');
document.getElementById('btn-mp-close').onclick = closeAllModals;
document.getElementById('btn-mp-host').onclick = () => mp.host(player.name);
document.getElementById('btn-mp-join').onclick = () => mp.join(document.getElementById('mp-code').value, player.name);
document.getElementById('btn-mode').onclick = () => {
  cmdApi.setGameMode(player.mode === 'creative' ? 'survival' : 'creative');
  addChat('System', `Modus gewechselt zu ${player.mode}`, '#ffe57f');
};

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================
// INIT CHUNKS, PLAZA, MOBS & GAME LOOP
// ============================================================
updateChunks();
buildSpawnPlaza();
['cow', 'pig', 'sheep', 'zombie', 'creeper'].forEach((mob, i) => {
  const mx = (i - 2) * 5 + 3;
  const mz = -12 - (i % 2) * 4;
  spawnMob(mob, mx, terrainHeight(mx, mz) + 0.5, mz);
});

let lastT = performance.now();
let mpTimer = 0;

function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;

  // Day/Night sky + Sun & Moon orbit
  worldTime = (worldTime + dt * 0.0035) % 1;
  const sunAngle = worldTime * Math.PI * 2;
  const daylight = Math.max(0.14, Math.sin(sunAngle) * 0.5 + 0.55);
  const skyColor = new THREE.Color().setHSL(0.57, weather === 'rain' ? 0.22 : 0.62, daylight * 0.66);
  scene.background = skyColor;
  scene.fog.color = skyColor;
  sunLight.intensity = daylight * 0.95;
  ambientLight.intensity = 0.28 + daylight * 0.5;
  sunMesh.position.set(player.x + Math.cos(sunAngle) * 65, player.y + Math.sin(sunAngle) * 55, player.z - 55);
  sunMesh.lookAt(camera.position);
  moonMesh.position.set(player.x - Math.cos(sunAngle) * 65, player.y - Math.sin(sunAngle) * 55, player.z - 55);
  moonMesh.lookAt(camera.position);
  cloudGroup.position.x = ((cloudGroup.position.x + dt * 0.65) % 80) - 40;

  if (gameStarted && !uiOpen) {
    const inWater = isInWater(player.x, player.y - 0.8, player.z);
    const speed = keys.has('ShiftLeft') ? 9.5 : inWater ? 3.8 : 5.8;
    const forward = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
    const strafe = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
    const sinY = Math.sin(player.yaw);
    const cosY = Math.cos(player.yaw);
    const dx = (-sinY * forward + cosY * strafe) * speed * dt;
    const dz = (-cosY * forward - sinY * strafe) * speed * dt;

    if (!isSolid(player.x + dx, player.y - 1.2, player.z) && !isSolid(player.x + dx, player.y - 0.3, player.z)) {
      player.x += dx;
    }
    if (!isSolid(player.x, player.y - 1.2, player.z + dz) && !isSolid(player.x, player.y - 0.3, player.z + dz)) {
      player.z += dz;
    }

    const moving = Math.hypot(dx, dz) > 0.01 && player.onGround;
    if (moving) {
      stepAccum += dt;
      if (stepAccum > 0.36) { stepAccum = 0; audio.playStep(); }
    }

    if (player.flying) {
      const vy = ((keys.has('Space') ? 1 : 0) - (keys.has('ControlLeft') ? 1 : 0)) * 7.8;
      player.y += vy * dt;
      player.vy = 0;
    } else if (inWater) {
      player.vy = keys.has('Space') ? 3.8 : -1.4;
      player.y += player.vy * dt;
      player.onGround = false;
    } else {
      const prevVy = player.vy;
      player.vy -= 22 * dt;
      if (keys.has('Space') && player.onGround) {
        player.vy = 8.4;
        player.onGround = false;
      }
      const nextY = player.y + player.vy * dt;
      if (player.vy < 0 && isSolid(player.x, nextY - 1.6, player.z)) {
        if (player.mode === 'survival' && prevVy < -14) {
          player.health = Math.max(0, player.health - Math.floor((-prevVy - 12) * 1.4));
          audio.playHurt();
          updateHearts();
          if (player.health <= 0) {
            player.health = 20;
            player.x = 0; player.y = 12.2; player.z = 2.5;
            updateHearts();
            addChat('System', 'Du bist gefallen! Respawn am Startpunkt.', '#ff6666');
          }
        }
        player.vy = 0;
        player.onGround = true;
      } else {
        player.y = nextY;
        player.onGround = false;
      }
    }

    if (player.y < 1) { player.y = 18; player.vy = 0; }

    // Stream infinite chunks around player!
    updateChunks();

    camera.position.set(player.x, player.y, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);

    // First-person held block bob + swing animation
    swingAnim = Math.max(0, swingAnim - dt * 5.2);
    const bob = moving ? Math.sin(now * 0.012) * 0.03 : 0;
    handPivot.position.set(0.56, -0.46 + bob - Math.sin(swingAnim * Math.PI) * 0.14, -0.78 - Math.sin(swingAnim * Math.PI) * 0.1);
    handPivot.rotation.set(0.18 - Math.sin(swingAnim * Math.PI) * 0.7, -0.62, 0.12);

    const hit = getLookHit();
    if (hit) {
      highlightMesh.visible = true;
      highlightMesh.position.set(hit.x, hit.y, hit.z);
    } else {
      highlightMesh.visible = false;
    }

    document.getElementById('hud-info').textContent =
      `XYZ: ${Math.floor(player.x)} / ${Math.floor(player.y)} / ${Math.floor(player.z)} · ${player.mode}${player.flying ? ' (Fliegen)' : ''} · ${BLOCK_LIST.length} Blöcke`;

    // Repeating Command Block loop (every 2.5s when triggered)
    if (now - lastRepeatCmd > 2500) {
      lastRepeatCmd = now;
      for (const [k, cmd] of commandBlocks.entries()) {
        const entry = worldMap.get(k);
        if (entry?.id === 'repeating_command_block' && cmd && !cmd.includes('/say')) {
          const [cx, cy, cz] = k.split(',').map(Number);
          executeCommand(cmd, cmdApi, { x: cx, y: cy, z: cz });
        }
      }
    }

    mpTimer += dt;
    if (mpTimer > 0.08 && mp.connected) {
      mpTimer = 0;
      mp.sendMove(player.x, player.y, player.z, player.yaw, player.name);
    }
  }

  updateMobs(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(tick);
