// ============================================================
// MINECRAFT WEB EDITION — Command Engine (Command Blocks + Chat)
// Supports: /setblock, /fill, /give, /tp, /time, /weather,
//           /gamemode, /summon, /clear, /say, /explode, /help
// ============================================================

import { BLOCK_LIST, getBlock } from './blocks.js';

function parseCoord(token, current) {
  if (token === '~') return Math.floor(current);
  if (token.startsWith('~')) {
    const off = parseFloat(token.slice(1));
    return Math.floor(current + (Number.isFinite(off) ? off : 0));
  }
  const n = parseFloat(token);
  return Number.isFinite(n) ? Math.floor(n) : Math.floor(current);
}

function resolveBlockId(raw) {
  if (!raw) return null;
  const clean = raw.toLowerCase().replace(/^minecraft:/, '');
  if (getBlock(clean)) return clean;
  const alias = {
    grass: 'grass_block',
    wood: 'oak_planks',
    planks: 'oak_planks',
    log: 'oak_log',
    wool: 'white_wool',
    concrete: 'white_concrete',
    leaves: 'oak_leaves',
    bricks: 'brick',
    commandblock: 'command_block',
  }[clean];
  return alias && getBlock(alias) ? alias : null;
}

export function executeCommand(rawInput, api, origin = null) {
  const input = (rawInput || '').trim();
  if (!input) return { ok: false, msg: 'Leerer Befehl.' };
  const cmdLine = input.startsWith('/') ? input.slice(1) : input;
  const parts = cmdLine.split(/\s+/);
  const cmd = (parts[0] || '').toLowerCase();
  const args = parts.slice(1);

  const ox = origin ? origin.x : api.player.x;
  const oy = origin ? origin.y : api.player.y;
  const oz = origin ? origin.z : api.player.z;

  switch (cmd) {
    case 'help':
      return {
        ok: true,
        msg: 'Befehle: /setblock x y z <block>, /fill x1 y1 z1 x2 y2 z2 <block>, /give <block>, /tp x y z, /time set day|night|noon|sunset, /weather clear|rain, /gamemode creative|survival, /summon cow|pig|sheep|zombie|creeper [x y z], /explode [x y z] [r], /clear, /say <text>, /blocks',
      };

    case 'blocks':
      return { ok: true, msg: `Aktuell geladen: ${BLOCK_LIST.length} verschiedene Minecraft-Blöcke!` };

    case 'say':
      api.addChat(origin ? '[Befehlsblock]' : `[${api.playerName}]`, args.join(' ') || 'Hallo!', '#ffe57f');
      return { ok: true, msg: 'Nachricht gesendet.' };

    case 'setblock': {
      if (args.length < 4) return { ok: false, msg: 'Syntax: /setblock <x> <y> <z> <block|air>' };
      const x = parseCoord(args[0], ox);
      const y = parseCoord(args[1], oy);
      const z = parseCoord(args[2], oz);
      const rawBlock = args[3].toLowerCase().replace(/^minecraft:/, '');
      if (rawBlock === 'air') {
        api.setBlock(x, y, z, null, true);
        return { ok: true, msg: `Block bei ${x} ${y} ${z} entfernt (air).` };
      }
      const blockId = resolveBlockId(rawBlock);
      if (!blockId) return { ok: false, msg: `Unbekannter Block: ${args[3]}` };
      api.setBlock(x, y, z, blockId, true);
      return { ok: true, msg: `Setze ${blockId} bei ${x} ${y} ${z}.` };
    }

    case 'fill': {
      if (args.length < 7) return { ok: false, msg: 'Syntax: /fill x1 y1 z1 x2 y2 z2 <block|air>' };
      const x1 = parseCoord(args[0], ox);
      const y1 = parseCoord(args[1], oy);
      const z1 = parseCoord(args[2], oz);
      const x2 = parseCoord(args[3], ox);
      const y2 = parseCoord(args[4], oy);
      const z2 = parseCoord(args[5], oz);
      const rawBlock = args[6].toLowerCase().replace(/^minecraft:/, '');
      const isAir = rawBlock === 'air';
      const blockId = isAir ? null : resolveBlockId(rawBlock);
      if (!isAir && !blockId) return { ok: false, msg: `Unbekannter Block: ${args[6]}` };

      const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
      const minY = Math.max(0, Math.min(y1, y2)), maxY = Math.min(60, Math.max(y1, y2));
      const minZ = Math.min(z1, z2), maxZ = Math.max(z1, z2);
      const volume = (maxX - minX + 1) * (maxY - minY + 1) * (maxZ - minZ + 1);
      if (volume > 4000) return { ok: false, msg: `Zu groß (${volume} Blöcke). Max: 4000.` };

      let count = 0;
      for (let x = minX; x <= maxX; x++) {
        for (let y = minY; y <= maxY; y++) {
          for (let z = minZ; z <= maxZ; z++) {
            api.setBlock(x, y, z, blockId, true);
            count++;
          }
        }
      }
      return { ok: true, msg: `${count} Blöcke mit ${isAir ? 'air' : blockId} gefüllt!` };
    }

    case 'give': {
      // Allow /give <block> OR /give @p <block>
      const target = args[0]?.startsWith('@') ? args[1] : args[0];
      const blockId = resolveBlockId(target);
      if (!blockId) return { ok: false, msg: `Unbekannter Block: ${target || ''}` };
      api.giveBlock(blockId);
      return { ok: true, msg: `${blockId} in die Hotbar gelegt!` };
    }

    case 'tp': {
      // /tp x y z  OR /tp @p x y z
      const start = args[0]?.startsWith('@') ? 1 : 0;
      if (args.length < start + 3) return { ok: false, msg: 'Syntax: /tp <x> <y> <z>' };
      const tx = parseCoord(args[start], ox);
      const ty = parseCoord(args[start + 1], oy);
      const tz = parseCoord(args[start + 2], oz);
      api.teleport(tx, ty, tz);
      return { ok: true, msg: `Teleportiert nach ${tx} ${ty} ${tz}!` };
    }

    case 'time': {
      const sub = (args[0] || '').toLowerCase();
      const val = (args[1] || sub).toLowerCase();
      if (val === 'day' || val === 'morning') api.setTime(0.25);
      else if (val === 'noon') api.setTime(0.5);
      else if (val === 'sunset' || val === 'dusk') api.setTime(0.76);
      else if (val === 'night' || val === 'midnight') api.setTime(0.0);
      else if (!Number.isNaN(Number(val))) api.setTime((Number(val) % 24000) / 24000);
      else return { ok: false, msg: 'Syntax: /time set day|noon|sunset|night|<ticks>' };
      return { ok: true, msg: `Zeit auf "${val}" gesetzt.` };
    }

    case 'weather': {
      const mode = (args[0] || '').toLowerCase();
      if (mode === 'clear' || mode === 'sun') api.setWeather('clear');
      else if (mode === 'rain' || mode === 'thunder') api.setWeather('rain');
      else return { ok: false, msg: 'Syntax: /weather clear|rain' };
      return { ok: true, msg: `Wetter auf "${mode}" gesetzt.` };
    }

    case 'gamemode': {
      const mode = (args[0] || '').toLowerCase();
      if (mode === 'creative' || mode === 'c' || mode === '1') {
        api.setGameMode('creative');
        return { ok: true, msg: 'Spielmodus: Kreativ (Fliegen mit Doppel-Leertaste)' };
      }
      if (mode === 'survival' || mode === 's' || mode === '0') {
        api.setGameMode('survival');
        return { ok: true, msg: 'Spielmodus: Überleben' };
      }
      return { ok: false, msg: 'Syntax: /gamemode creative|survival' };
    }

    case 'summon': {
      const mob = (args[0] || 'cow').toLowerCase().replace(/^minecraft:/, '');
      const allowed = ['cow', 'pig', 'sheep', 'zombie', 'creeper'];
      if (!allowed.includes(mob)) {
        return { ok: false, msg: `Mobs: ${allowed.join(', ')}` };
      }
      const x = args[1] !== undefined ? parseCoord(args[1], ox) : ox + 2;
      const y = args[2] !== undefined ? parseCoord(args[2], oy) : oy + 1;
      const z = args[3] !== undefined ? parseCoord(args[3], oz) : oz + 2;
      api.summonMob(mob, x, y, z);
      return { ok: true, msg: `${mob} bei ${Math.round(x)} ${Math.round(y)} ${Math.round(z)} beschworen!` };
    }

    case 'explode': {
      const x = args[0] !== undefined ? parseCoord(args[0], ox) : ox;
      const y = args[1] !== undefined ? parseCoord(args[1], oy) : oy;
      const z = args[2] !== undefined ? parseCoord(args[2], oz) : oz;
      const r = args[3] !== undefined ? Math.min(7, Math.max(1, parseInt(args[3], 10) || 3)) : 3;
      api.explode(x, y, z, r);
      return { ok: true, msg: `BOOM! Explosion (Radius ${r}) bei ${x} ${y} ${z}!` };
    }

    case 'clear':
      api.clearHotbar();
      return { ok: true, msg: 'Hotbar geleert.' };

    default:
      return { ok: false, msg: `Unbekannter Befehl "/${cmd}". Tippe /help` };
  }
}
