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

// ============================================================
// SETUP SCENE, CAMERA, RENDERER
// ============================================================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

const scene = new THREE.Scene();
scene.background = new THREE.Color('#87ceeb');
scene.fog = new THREE.Fog('#87ceeb', 34, 72);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 120);
camera.rotation.order = 'YXZ';

const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
scene.add(ambientLight);
const sunLight = new THREE.DirectionalLight(0xfff8dc, 0.85);
sunLight.position.set(28, 45, 22);
scene.add(sunLight);

// Floating clouds
const cloudGroup = new THREE.Group();
const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
for (let i = 0; i < 16; i++) {
  const c = new THREE.Mesh(new THREE.BoxGeometry(6 + Math.random() * 7, 1.2, 4 + Math.random() * 5), cloudMat);
  c.position.set((Math.random() - 0.5) * 90, 26 + Math.random() * 4, (Math.random() - 0.5) * 90);
  cloudGroup.add(c);
}
scene.add(cloudGroup);

// Highlight wireframe box
const highlightMesh = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)),
  new THREE.LineBasicMaterial({ color: 0x000000 }),
);
highlightMesh.visible = false;
scene.add(highlightMesh);

const materials = createMaterialFactory(THREE);
const geoFull = new THREE.BoxGeometry(1, 1, 1);
const geoSlab = new THREE.BoxGeometry(1, 0.5, 1);
const geoPlate = new THREE.BoxGeometry(1, 0.16, 1);
const geoFence = new THREE.BoxGeometry(0.4, 1, 0.4);
const geoCross = new THREE.PlaneGeometry(0.95, 0.95);

// ============================================================
// WORLD STATE
// ============================================================
const WORLD_HALF = 24; // 49 x 49 columns
const worldMap = new Map(); // "x,y,z" -> { id, mesh }
const editsMap = new Map(); // "x,y,z" -> id|null (for multiplayer snapshot)
const commandBlocks = new Map(); // "x,y,z" -> command string
const interactiveMeshes = [];
const meshToKey = new WeakMap();

const keyOf = (x, y, z) => `${x},${y},${z}`;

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
    p1.userData.key = keyOf(x, y, z);
    p2.userData.key = keyOf(x, y, z);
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
    bot.userData.key = keyOf(x, y, z);
    top.userData.key = keyOf(x, y, z);
    g.add(bot, top);
    mesh = g;
    mesh.position.set(x, y, z);
  } else {
    mesh = new THREE.Mesh(geoFull, mat);
    mesh.position.set(x, y, z);
  }
  mesh.userData.key = keyOf(x, y, z);
  meshToKey.set(mesh, keyOf(x, y, z));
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
  if (recordEdit) editsMap.set(k, blockId || null);
  if (sync && mp?.connected) mp.sendBlock(x, y, z, blockId || null);
}

function isSolid(x, y, z) {
  const entry = worldMap.get(keyOf(Math.floor(x), Math.floor(y), Math.floor(z)));
  if (!entry) return false;
  const def = getBlock(entry.id);
  return def ? !def.nonSolid : false;
}

// ============================================================
// PROCEDURAL BIOME WORLD GENERATOR
// ============================================================
function terrainHeight(x, z) {
  const h =
    Math.sin(x * 0.14) * Math.cos(z * 0.14) * 3.2 +
    Math.sin((x + z) * 0.08) * 2.0 +
    Math.cos((x - z) * 0.11) * 1.4;
  return Math.max(4, Math.floor(9 + h));
}

function biomeAt(x, z) {
  const v = Math.sin(x * 0.06 + 1.2) + Math.cos(z * 0.06 - 0.8);
  if (v > 1.05) return 'desert';
  if (v < -1.0) return 'snow';
  return 'plains';
}

function generateTree(x, y, z, type = 'oak') {
  const log = type === 'birch' ? 'birch_log' : type === 'spruce' ? 'spruce_log' : 'oak_log';
  const leaf = type === 'birch' ? 'birch_leaves' : type === 'spruce' ? 'spruce_leaves' : 'oak_leaves';
  const h = type === 'spruce' ? 5 : 4;
  for (let i = 1; i <= h; i++) setBlock(x, y + i, z, log, false, false);
  for (let dx = -2; dx <= 2; dx++) {
    for (let dz = -2; dz <= 2; dz++) {
      for (let dy = h - 1; dy <= h + 1; dy++) {
        if (Math.abs(dx) === 2 && Math.abs(dz) === 2 && dy === h + 1) continue;
        if (dx === 0 && dz === 0 && dy <= h) continue;
        if (!worldMap.has(keyOf(x + dx, y + dy, z + dz))) {
          setBlock(x + dx, y + dy, z + dz, leaf, false, false);
        }
      }
    }
  }
}

function generateWorld() {
  for (let x = -WORLD_HALF; x <= WORLD_HALF; x++) {
    for (let z = -WORLD_HALF; z <= WORLD_HALF; z++) {
      const h = terrainHeight(x, z);
      const biome = biomeAt(x, z);
      setBlock(x, 0, z, 'bedrock', false, false);

      // Keep top 4 layers visible + ores inside stone so digging feels awesome
      const startY = Math.max(1, h - 4);
      for (let y = startY; y <= h; y++) {
        if (y === h) {
          if (h <= 6) setBlock(x, y, z, 'sand', false, false);
          else if (biome === 'desert') setBlock(x, y, z, 'sand', false, false);
          else if (biome === 'snow') setBlock(x, y, z, 'snow_block', false, false);
          else setBlock(x, y, z, 'grass_block', false, false);
        } else if (y >= h - 1) {
          setBlock(x, y, z, biome === 'desert' ? 'sandstone' : 'dirt', false, false);
        } else {
          const r = Math.random();
          if (r < 0.04) setBlock(x, y, z, 'diamond_ore', false, false);
          else if (r < 0.09) setBlock(x, y, z, 'gold_ore', false, false);
          else if (r < 0.17) setBlock(x, y, z, 'iron_ore', false, false);
          else if (r < 0.24) setBlock(x, y, z, 'coal_ore', false, false);
          else setBlock(x, y, z, 'stone', false, false);
        }
      }

      // Ocean water fill
      for (let wy = h + 1; wy <= 7; wy++) {
        setBlock(x, wy, z, 'water', false, false);
      }

      // Trees & flowers
      if (h > 7 && Math.abs(x) > 4 && Math.abs(z) > 4) {
        const rnd = Math.random();
        if (biome === 'plains' && rnd < 0.018) {
          generateTree(x, h, z, Math.random() < 0.3 ? 'birch' : 'oak');
        } else if (biome === 'snow' && rnd < 0.015) {
          generateTree(x, h, z, 'spruce');
        } else if (biome === 'desert' && rnd < 0.012) {
          setBlock(x, h + 1, z, 'cactus', false, false);
          setBlock(x, h + 2, z, 'cactus', false, false);
        } else if (biome === 'plains' && rnd < 0.06) {
          const fl = ['poppy', 'dandelion', 'blue_orchid', 'tall_grass'][Math.floor(Math.random() * 4)];
          setBlock(x, h + 1, z, fl, false, false);
        }
      }
    }
  }

  // Starter Showcase Plaza right in front of spawn!
  const sy = terrainHeight(0, 0) + 1;
  setBlock(0, sy, -4, 'command_block', false, false);
  commandBlocks.set(keyOf(0, sy, -4), '/summon creeper ~3 ~1 ~');
  setBlock(2, sy, -4, 'crafting_table', false, false);
  setBlock(-2, sy, -4, 'tnt', false, false);
  setBlock(4, sy, -4, 'diamond_block', false, false);
  setBlock(-4, sy, -4, 'beacon', false, false);
  setBlock(0, sy, -6, 'glowstone', false, false);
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
  mobs.push({
    type,
    mesh: g,
    x,
    y,
    z,
    yaw: Math.random() * Math.PI * 2,
    timer: Math.random() * 3,
  });
}

function updateMobs(dt) {
  for (const m of mobs) {
    m.timer -= dt;
    if (m.timer <= 0) {
      m.timer = 1.5 + Math.random() * 2.5;
      m.yaw += (Math.random() - 0.5) * 2.4;
    }
    const nx = m.x + Math.sin(m.yaw) * dt * 1.4;
    const nz = m.z + Math.cos(m.yaw) * dt * 1.4;
    if (Math.abs(nx) < WORLD_HALF - 2 && Math.abs(nz) < WORLD_HALF - 2) {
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
  y: 16,
  z: 2,
  vy: 0,
  yaw: 0,
  pitch: 0,
  onGround: false,
  flying: false,
  health: 20,
  mode: 'creative',
  name: 'Steve',
};

const hotbar = [
  'grass_block',
  'cobblestone',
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
let worldTime = 0.28; // 0.25 morning, 0.5 noon, 0.0 night
let weather = 'clear';
let lastSpaceMs = 0;
let editingCmdKey = null;
const keys = new Set();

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
  },
  setTime: (t) => { worldTime = t; },
  setWeather: (w) => { weather = w; },
  setGameMode: (m) => {
    player.mode = m;
    if (m === 'survival') player.flying = false;
    document.getElementById('hearts-bar').classList.toggle('hidden', m === 'creative');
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
  onRemoteBlock: (x, y, z, id) => setBlock(x, y, z, id, false, false),
  onRemoteMove: (id, data) => updateRemoteAvatar(id, data),
  onPlayerLeave: (id) => {
    const rp = remotePlayers.get(id);
    if (rp) {
      scene.remove(rp.mesh);
      remotePlayers.delete(id);
    }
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
// UI: HOTBAR, INVENTORY (800+ BLOCKS), COMMAND BLOCK, MP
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
  for (const b of filtered.slice(0, 320)) {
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
  if (!gameStarted || uiOpen) return;
  if (document.pointerLockElement !== canvas) {
    canvas.requestPointerLock?.();
    return;
  }
  const hit = getLookHit();
  if (!hit) return;

  if (e.button === 0) {
    // Left click: Break block
    const entry = worldMap.get(hit.key);
    if (entry && (!getBlock(entry.id)?.unbreakable || player.mode === 'creative')) {
      setBlock(hit.x, hit.y, hit.z, null, true);
    }
  } else if (e.button === 2) {
    // Right click: Interact with Command Block / TNT OR place block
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
  if (!gameStarted) return;
  if (e.code === 'Escape') {
    closeAllModals();
    return;
  }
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
// UI BUTTON WIRING
// ============================================================
function startGame(mode) {
  player.name = document.getElementById('player-name').value.trim() || 'Steve';
  player.mode = mode;
  player.y = terrainHeight(0, 2) + 2.5;
  gameStarted = true;
  document.getElementById('title-screen').classList.add('hidden');
  ['crosshair', 'hud-top', 'hud-bottom', 'chat-box'].forEach((id) =>
    document.getElementById(id).classList.remove('hidden'),
  );
  document.getElementById('hearts-bar').classList.toggle('hidden', mode === 'creative');
  renderHotbar();
  addChat('Minecraft', `Willkommen! ${BLOCK_LIST.length} Blöcke geladen. Tippe /help für Commands.`, '#ffe57f');
  canvas.requestPointerLock?.();
}

document.getElementById('btn-play-creative').onclick = () => startGame('creative');
document.getElementById('btn-play-survival').onclick = () => startGame('survival');
document.getElementById('btn-open-mp-title').onclick = () => {
  startGame('creative');
  openModal('mp-modal');
};
document.getElementById('btn-inv').onclick = () => { renderInventory(); openModal('inv-modal'); };
document.getElementById('btn-close-inv').onclick = closeAllModals;
document.getElementById('inv-search').oninput = renderInventory;
document.getElementById('btn-cmd').onclick = () => openCommandBlock(null);
document.getElementById('btn-cmd-close').onclick = closeAllModals;
document.getElementById('btn-cmd-save').onclick = () => {
  const val = document.getElementById('cmd-input').value.trim();
  if (editingCmdKey) commandBlocks.set(editingCmdKey, val);
  document.getElementById('cmd-output').textContent = 'Befehl gespeichert!';
};
document.getElementById('btn-cmd-run').onclick = () => {
  const val = document.getElementById('cmd-input').value.trim();
  let origin = null;
  if (editingCmdKey) {
    commandBlocks.set(editingCmdKey, val);
    const [x, y, z] = editingCmdKey.split(',').map(Number);
    origin = { x, y, z };
  }
  const res = executeCommand(val, cmdApi, origin);
  document.getElementById('cmd-output').textContent = res.msg;
  addChat('Befehlsblock', res.msg, res.ok ? '#88ff88' : '#ff6666');
};
document.getElementById('btn-mp').onclick = () => openModal('mp-modal');
document.getElementById('btn-mp-close').onclick = closeAllModals;
document.getElementById('btn-mp-host').onclick = () => mp.host(player.name);
document.getElementById('btn-mp-join').onclick = () => {
  const code = document.getElementById('mp-code').value;
  mp.join(code, player.name);
};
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
// INIT WORLD & GAME LOOP
// ============================================================
generateWorld();
['cow', 'pig', 'sheep', 'zombie', 'creeper'].forEach((mob, i) => {
  const mx = (i - 2) * 5 + 3;
  const mz = -9 - (i % 2) * 4;
  spawnMob(mob, mx, terrainHeight(mx, mz) + 0.5, mz);
});

let lastT = performance.now();
let mpTimer = 0;

function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;

  // Day/night sky
  worldTime = (worldTime + dt * 0.004) % 1;
  const sunAngle = worldTime * Math.PI * 2;
  const daylight = Math.max(0.15, Math.sin(sunAngle) * 0.5 + 0.55);
  const skyColor = new THREE.Color().setHSL(0.57, weather === 'rain' ? 0.25 : 0.6, daylight * 0.68);
  scene.background = skyColor;
  scene.fog.color = skyColor;
  sunLight.intensity = daylight * 0.9;
  ambientLight.intensity = 0.25 + daylight * 0.55;
  cloudGroup.position.x = ((cloudGroup.position.x + dt * 0.6) % 60) - 30;

  if (gameStarted && !uiOpen) {
    const speed = keys.has('ShiftLeft') ? 9.5 : 5.8;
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

    if (player.flying) {
      const vy = ((keys.has('Space') ? 1 : 0) - (keys.has('ControlLeft') ? 1 : 0)) * 7.5;
      player.y += vy * dt;
      player.vy = 0;
    } else {
      player.vy -= 22 * dt;
      if (keys.has('Space') && player.onGround) {
        player.vy = 8.4;
        player.onGround = false;
      }
      const nextY = player.y + player.vy * dt;
      if (player.vy < 0 && isSolid(player.x, nextY - 1.6, player.z)) {
        player.vy = 0;
        player.onGround = true;
      } else {
        player.y = nextY;
        player.onGround = false;
      }
    }

    if (player.y < 1) { player.y = 20; player.vy = 0; }

    camera.position.set(player.x, player.y, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);

    const hit = getLookHit();
    if (hit) {
      highlightMesh.visible = true;
      highlightMesh.position.set(hit.x, hit.y, hit.z);
    } else {
      highlightMesh.visible = false;
    }

    document.getElementById('hud-info').textContent =
      `XYZ: ${Math.floor(player.x)} / ${Math.floor(player.y)} / ${Math.floor(player.z)} · ${player.mode}${player.flying ? ' (Fliegen)' : ''} · ${BLOCK_LIST.length} Blöcke`;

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
