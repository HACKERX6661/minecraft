// ============================================================
// MINECRAFT WEB EDITION — Vollständiger Block-Katalog (800+ Blöcke!)
// Prozedural generierte 16x16 Pixel-Art-Texturen (0 externe Dateien!)
// ============================================================

export const BLOCK_CATEGORIES = [
  { id: 'all', label: 'Alle' },
  { id: 'nature', label: 'Natur' },
  { id: 'stone', label: 'Stein & Erze' },
  { id: 'wood', label: 'Holz' },
  { id: 'building', label: 'Bauen' },
  { id: 'color', label: 'Farben' },
  { id: 'nether', label: 'Nether & End' },
  { id: 'utility', label: 'Technik & Redstone' },
  { id: 'variants', label: 'Treppen/Stufen' },
];

const DYE_COLORS = [
  ['white', 'Weiß', '#ededed'],
  ['orange', 'Orange', '#e57c24'],
  ['magenta', 'Magenta', '#bd4ac2'],
  ['light_blue', 'Hellblau', '#4fa9de'],
  ['yellow', 'Gelb', '#f2cf2c'],
  ['lime', 'Hellgrün', '#74c425'],
  ['pink', 'Rosa', '#ed8db0'],
  ['gray', 'Grau', '#4c5156'],
  ['light_gray', 'Hellgrau', '#969994'],
  ['cyan', 'Türkis', '#1b898c'],
  ['purple', 'Violett', '#7b32a8'],
  ['blue', 'Blau', '#3248a8'],
  ['brown', 'Braun', '#6e492c'],
  ['green', 'Grün', '#4d6f24'],
  ['red', 'Rot', '#a82c2c'],
  ['black', 'Schwarz', '#1c1d22'],
];

const WOOD_TYPES = [
  { id: 'oak', name: 'Eichen', plank: '#a88753', bark: '#6b5130', leaf: '#4d8a2a', cat: 'wood' },
  { id: 'spruce', name: 'Fichten', plank: '#735634', bark: '#3c2a17', leaf: '#39613a', cat: 'wood' },
  { id: 'birch', name: 'Birken', plank: '#c4b37e', bark: '#e4e2dc', leaf: '#648f3d', cat: 'wood', isBirch: true },
  { id: 'jungle', name: 'Tropen', plank: '#9d714f', bark: '#584426', leaf: '#3f7d24', cat: 'wood' },
  { id: 'acacia', name: 'Akazien', plank: '#a85a32', bark: '#66615a', leaf: '#5c8a2a', cat: 'wood' },
  { id: 'dark_oak', name: 'Schwarzeichen', plank: '#472f19', bark: '#2f1e10', leaf: '#376120', cat: 'wood' },
  { id: 'mangrove', name: 'Mangroven', plank: '#7a3531', bark: '#543c2c', leaf: '#4d7a2b', cat: 'wood' },
  { id: 'cherry', name: 'Kirsch', plank: '#e2b2b0', bark: '#3d282c', leaf: '#f2a2c4', cat: 'wood' },
  { id: 'bamboo', name: 'Bambus', plank: '#c4b154', bark: '#83a83e', leaf: '#6fa334', cat: 'wood' },
  { id: 'crimson', name: 'Karmesin', plank: '#6e304c', bark: '#5c1f35', leaf: '#8c2828', cat: 'nether', stem: true },
  { id: 'warped', name: 'Wirr', plank: '#2b736c', bark: '#1e5252', leaf: '#2b8f7f', cat: 'nether', stem: true },
];

const STONE_FAMILIES = [
  { id: 'stone', name: 'Stein', color: '#7e7e7e', pat: 'noise', cat: 'stone' },
  { id: 'cobblestone', name: 'Bruchstein', color: '#767676', pat: 'cobble', cat: 'stone' },
  { id: 'mossy_cobblestone', name: 'Bemooster Bruchstein', color: '#6b7a62', pat: 'mossy_cobble', cat: 'stone' },
  { id: 'stone_brick', name: 'Steinziegel', color: '#7a7a7a', pat: 'bricks', cat: 'stone' },
  { id: 'mossy_stone_brick', name: 'Bemooster Steinziegel', color: '#6a7a62', pat: 'mossy_cobble', cat: 'stone' },
  { id: 'cracked_stone_brick', name: 'Rissiger Steinziegel', color: '#6f6f6f', pat: 'bricks', cat: 'stone' },
  { id: 'chiseled_stone_brick', name: 'Gemeißelter Steinziegel', color: '#7f7f7f', pat: 'metal', cat: 'stone' },
  { id: 'smooth_stone', name: 'Glatter Stein', color: '#9c9c9c', pat: 'metal', cat: 'stone' },
  { id: 'granite', name: 'Granit', color: '#9c6c5a', pat: 'noise', cat: 'stone' },
  { id: 'polished_granite', name: 'Polierter Granit', color: '#a87663', pat: 'metal', cat: 'stone' },
  { id: 'diorite', name: 'Diorit', color: '#bcbcbc', pat: 'pebble', cat: 'stone' },
  { id: 'polished_diorite', name: 'Polierter Diorit', color: '#d0d0d0', pat: 'metal', cat: 'stone' },
  { id: 'andesite', name: 'Andesit', color: '#888a89', pat: 'noise', cat: 'stone' },
  { id: 'polished_andesite', name: 'Polierter Andesit', color: '#989a99', pat: 'metal', cat: 'stone' },
  { id: 'cobbled_deepslate', name: 'Bruch-Tiefenschiefer', color: '#4d4d54', pat: 'cobble', cat: 'stone' },
  { id: 'polished_deepslate', name: 'Polierter Tiefenschiefer', color: '#4a4a52', pat: 'metal', cat: 'stone' },
  { id: 'deepslate_brick', name: 'Tiefenschieferziegel', color: '#46464d', pat: 'bricks', cat: 'stone' },
  { id: 'deepslate_tile', name: 'Tiefenschieferfliesen', color: '#3b3b42', pat: 'bricks', cat: 'stone' },
  { id: 'sandstone', name: 'Sandstein', color: '#dfd19e', pat: 'sand', cat: 'building' },
  { id: 'smooth_sandstone', name: 'Glatter Sandstein', color: '#e2d6a6', pat: 'noise', cat: 'building' },
  { id: 'cut_sandstone', name: 'Geschnittener Sandstein', color: '#e6d9aa', pat: 'metal', cat: 'building' },
  { id: 'chiseled_sandstone', name: 'Gemeißelter Sandstein', color: '#dacb96', pat: 'metal', cat: 'building' },
  { id: 'red_sandstone', name: 'Roter Sandstein', color: '#b56129', pat: 'sand', cat: 'building' },
  { id: 'smooth_red_sandstone', name: 'Glatter Roter Sandstein', color: '#be6a30', pat: 'noise', cat: 'building' },
  { id: 'brick', name: 'Ziegel', color: '#9c4e3e', pat: 'bricks', cat: 'building' },
  { id: 'mud_brick', name: 'Schlammziegel', color: '#8f6c53', pat: 'bricks', cat: 'building' },
  { id: 'prismarine', name: 'Prismarin', color: '#619991', pat: 'pebble', cat: 'building' },
  { id: 'prismarine_brick', name: 'Prismarinziegel', color: '#63a39b', pat: 'bricks', cat: 'building' },
  { id: 'dark_prismarine', name: 'Dunkler Prismarin', color: '#355c56', pat: 'bricks', cat: 'building' },
  { id: 'quartz', name: 'Quarz', color: '#ebe7e1', pat: 'metal', cat: 'building' },
  { id: 'smooth_quartz', name: 'Glatter Quarz', color: '#f0ece6', pat: 'noise', cat: 'building' },
  { id: 'nether_brick', name: 'Netherziegel', color: '#331c21', pat: 'bricks', cat: 'nether' },
  { id: 'red_nether_brick', name: 'Roter Netherziegel', color: '#541418', pat: 'bricks', cat: 'nether' },
  { id: 'blackstone', name: 'Schwarzstein', color: '#2b272d', pat: 'noise', cat: 'nether' },
  { id: 'polished_blackstone', name: 'Polierter Schwarzstein', color: '#353139', pat: 'metal', cat: 'nether' },
  { id: 'polished_blackstone_brick', name: 'Schwarzsteinziegel', color: '#322e36', pat: 'bricks', cat: 'nether' },
  { id: 'end_stone_brick', name: 'Endsteinziegel', color: '#dedea2', pat: 'bricks', cat: 'nether' },
  { id: 'purpur', name: 'Purpur', color: '#a878a8', pat: 'metal', cat: 'nether' },
  { id: 'tuff', name: 'Tuff', color: '#6c6e68', pat: 'noise', cat: 'stone' },
  { id: 'polished_tuff', name: 'Polierter Tuff', color: '#747670', pat: 'metal', cat: 'stone' },
  { id: 'tuff_brick', name: 'Tuffziegel', color: '#6a6c66', pat: 'bricks', cat: 'stone' },
  { id: 'copper', name: 'Kupfer', color: '#be6a48', pat: 'metal', cat: 'building' },
  { id: 'exposed_copper', name: 'Angelaufenes Kupfer', color: '#9c7861', pat: 'metal', cat: 'building' },
  { id: 'weathered_copper', name: 'Verwittertes Kupfer', color: '#6c9c78', pat: 'metal', cat: 'building' },
  { id: 'oxidized_copper', name: 'Oxidiertes Kupfer', color: '#52a386', pat: 'metal', cat: 'building' },
  { id: 'cut_copper', name: 'Geschnittenes Kupfer', color: '#bf6c4a', pat: 'bricks', cat: 'building' },
  { id: 'exposed_cut_copper', name: 'Angelauf. Schnittkupfer', color: '#9e7a63', pat: 'bricks', cat: 'building' },
  { id: 'weathered_cut_copper', name: 'Verwittert. Schnittkupfer', color: '#6e9e7a', pat: 'bricks', cat: 'building' },
  { id: 'oxidized_cut_copper', name: 'Oxidiert. Schnittkupfer', color: '#54a588', pat: 'bricks', cat: 'building' },
];

const RAW_BLOCKS = [
  // --- NATUR & BIOME ---
  { id: 'grass_block', name: 'Grasblock', cat: 'nature', top: '#5ea832', side: '#8b6239', bottom: '#8b6239', pattern: 'grass_side', hardness: 0.6 },
  { id: 'dirt', name: 'Erde', cat: 'nature', color: '#8b6239', pattern: 'noise', hardness: 0.5 },
  { id: 'coarse_dirt', name: 'Grobe Erde', cat: 'nature', color: '#775333', pattern: 'pebble', hardness: 0.5 },
  { id: 'rooted_dirt', name: 'Wurzelerde', cat: 'nature', color: '#825c38', pattern: 'pebble', hardness: 0.5 },
  { id: 'dirt_path', name: 'Trampelpfad', cat: 'nature', top: '#94783e', side: '#8b6239', bottom: '#8b6239', pattern: 'grass_side', hardness: 0.5 },
  { id: 'farmland', name: 'Ackerboden', cat: 'nature', top: '#5e3d1e', side: '#8b6239', bottom: '#8b6239', pattern: 'grass_side', hardness: 0.5 },
  { id: 'podzol', name: 'Podsol', cat: 'nature', top: '#6d4b2b', side: '#8b6239', bottom: '#8b6239', pattern: 'grass_side', hardness: 0.5 },
  { id: 'mycelium', name: 'Myzel', cat: 'nature', top: '#7a6277', side: '#8b6239', bottom: '#8b6239', pattern: 'grass_side', hardness: 0.6 },
  { id: 'mud', name: 'Schlamm', cat: 'nature', color: '#3b373b', pattern: 'noise', hardness: 0.5 },
  { id: 'packed_mud', name: 'Fester Schlamm', cat: 'nature', color: '#8a6d52', pattern: 'noise', hardness: 0.8 },
  { id: 'sand', name: 'Sand', cat: 'nature', color: '#e2d298', pattern: 'sand', gravity: true, hardness: 0.5 },
  { id: 'red_sand', name: 'Roter Sand', cat: 'nature', color: '#b9642c', pattern: 'sand', gravity: true, hardness: 0.5 },
  { id: 'gravel', name: 'Kies', cat: 'nature', color: '#85807d', pattern: 'pebble', gravity: true, hardness: 0.6 },
  { id: 'clay', name: 'Ton', cat: 'nature', color: '#9ea5b3', pattern: 'noise', hardness: 0.6 },
  { id: 'snow_block', name: 'Schneeblock', cat: 'nature', color: '#f3f8fb', pattern: 'noise', hardness: 0.3 },
  { id: 'powder_snow', name: 'Pulverschnee', cat: 'nature', color: '#eaf2f7', pattern: 'sand', hardness: 0.2 },
  { id: 'ice', name: 'Eis', cat: 'nature', color: '#91c3ff', pattern: 'glass', transparent: true, opacity: 0.72, hardness: 0.5 },
  { id: 'packed_ice', name: 'Packeis', cat: 'nature', color: '#82b2f5', pattern: 'noise', hardness: 0.5 },
  { id: 'blue_ice', name: 'Blaueis', cat: 'nature', color: '#6ea2ff', pattern: 'noise', hardness: 0.8 },
  { id: 'water', name: 'Wasser', cat: 'nature', color: '#2b6de0', pattern: 'fluid', transparent: true, opacity: 0.62, liquid: true, nonSolid: true, unbreakable: true },
  { id: 'lava', name: 'Lava', cat: 'nature', color: '#e85d17', pattern: 'fluid', emissive: '#ff4d00', liquid: true, nonSolid: true, unbreakable: true },
  { id: 'moss_block', name: 'Moosblock', cat: 'nature', color: '#5c7c2c', pattern: 'noise', hardness: 0.3 },
  { id: 'azalea_leaves', name: 'Azaleenlaub', cat: 'nature', color: '#527d2e', pattern: 'leaves', transparent: true, opacity: 0.92, hardness: 0.25 },
  { id: 'flowering_azalea_leaves', name: 'Blühendes Azaleenlaub', cat: 'nature', color: '#a864a8', pattern: 'leaves', transparent: true, opacity: 0.92, hardness: 0.25 },
  { id: 'cactus', name: 'Kaktus', cat: 'nature', color: '#4f8c30', pattern: 'cactus', hardness: 0.4 },
  { id: 'sugar_cane', name: 'Zuckerrohr', cat: 'nature', color: '#8bc34a', pattern: 'plant', transparent: true, nonSolid: true, cross: true, hardness: 0.1 },
  { id: 'bamboo', name: 'Bambus', cat: 'nature', color: '#6ea330', pattern: 'plant', transparent: true, nonSolid: true, cross: true, hardness: 0.2 },
  { id: 'kelp', name: 'Seetang', cat: 'nature', color: '#477029', pattern: 'plant', transparent: true, nonSolid: true, cross: true, hardness: 0.1 },
  { id: 'vine', name: 'Ranken', cat: 'nature', color: '#3b6e24', pattern: 'leaves', transparent: true, nonSolid: true, hardness: 0.2 },
  { id: 'pumpkin', name: 'Kürbis', cat: 'nature', top: '#c9781b', side: '#d9841e', bottom: '#b56a14', pattern: 'pumpkin', hardness: 1.0 },
  { id: 'carved_pumpkin', name: 'Geschnitzter Kürbis', cat: 'nature', top: '#c9781b', side: '#d9841e', bottom: '#b56a14', pattern: 'jack', hardness: 1.0 },
  { id: 'jack_o_lantern', name: 'Kürbislaterne', cat: 'nature', top: '#c9781b', side: '#d9841e', bottom: '#b56a14', pattern: 'jack', emissive: '#ffaa22', hardness: 1.0 },
  { id: 'melon', name: 'Melone', cat: 'nature', color: '#789e2e', pattern: 'melon', hardness: 1.0 },
  { id: 'hay_block', name: 'Strohballen', cat: 'nature', top: '#c9a63a', side: '#bfa033', bottom: '#c9a63a', pattern: 'hay', hardness: 0.5 },
  { id: 'dried_kelp_block', name: 'Getrockn. Seetangblock', cat: 'nature', color: '#2b3d24', pattern: 'hay', hardness: 0.5 },
  { id: 'sponge', name: 'Schwamm', cat: 'nature', color: '#c9c549', pattern: 'sponge', hardness: 0.6 },
  { id: 'wet_sponge', name: 'Nasser Schwamm', cat: 'nature', color: '#a8aa3e', pattern: 'sponge', hardness: 0.6 },
  { id: 'honeycomb_block', name: 'Honigwabenblock', cat: 'nature', color: '#e6a52e', pattern: 'bricks', hardness: 0.5 },
  { id: 'bone_block', name: 'Knochenblock', cat: 'nature', color: '#e8e4d3', pattern: 'log', hardness: 1.2 },
  { id: 'sculk', name: 'Sculk', cat: 'nature', color: '#0d262b', pattern: 'ore', ore: '#22c8d4', hardness: 0.8 },
  { id: 'sculk_catalyst', name: 'Sculk-Katalysator', cat: 'nature', color: '#113036', pattern: 'beacon', emissive: '#0e6d75', hardness: 1.5 },
  { id: 'bedrock', name: 'Grundgestein', cat: 'nature', color: '#454545', pattern: 'bedrock', unbreakable: true },
  { id: 'calcite', name: 'Kalzit', cat: 'stone', color: '#e3e5de', pattern: 'noise', hardness: 0.8 },
  { id: 'dripstone_block', name: 'Tropfsteinblock', cat: 'stone', color: '#876d5c', pattern: 'noise', hardness: 1.2 },
  { id: 'obsidian', name: 'Obsidian', cat: 'stone', color: '#1b1128', pattern: 'obsidian', hardness: 12.0 },
  { id: 'deepslate', name: 'Tiefenschiefer', cat: 'stone', color: '#4d4d54', pattern: 'noise', hardness: 2.5 },
  { id: 'coal_block', name: 'Kohleblock', cat: 'stone', color: '#1e1e1e', pattern: 'metal', hardness: 2.5 },
  { id: 'iron_block', name: 'Eisenblock', cat: 'stone', color: '#d8d8d8', pattern: 'metal', hardness: 3.0 },
  { id: 'raw_iron_block', name: 'Roheisenblock', cat: 'stone', color: '#a8896d', pattern: 'pebble', hardness: 3.0 },
  { id: 'raw_copper_block', name: 'Rohkupferblock', cat: 'stone', color: '#b56845', pattern: 'pebble', hardness: 3.0 },
  { id: 'raw_gold_block', name: 'Rohgoldblock', cat: 'stone', color: '#e0af2f', pattern: 'pebble', hardness: 3.0 },
  { id: 'gold_block', name: 'Goldblock', cat: 'stone', color: '#f5cb2f', pattern: 'metal', hardness: 3.0 },
  { id: 'lapis_block', name: 'Lapislazuliblock', cat: 'stone', color: '#2148aa', pattern: 'metal', hardness: 2.5 },
  { id: 'emerald_block', name: 'Smaragdblock', cat: 'stone', color: '#22c459', pattern: 'metal', hardness: 3.0 },
  { id: 'diamond_block', name: 'Diamantblock', cat: 'stone', color: '#45dce4', pattern: 'metal', hardness: 3.5 },
  { id: 'netherite_block', name: 'Netheritblock', cat: 'stone', color: '#443e42', pattern: 'metal', hardness: 8.0 },
  { id: 'amethyst_block', name: 'Amethystblock', cat: 'stone', color: '#8f60c7', pattern: 'crystal', hardness: 1.5 },
  { id: 'budding_amethyst', name: 'Amethystknospe', cat: 'stone', color: '#996ad1', pattern: 'ore', ore: '#d4a6ff', hardness: 1.5 },

  // --- BLUMEN & PILZE ---
  ...([
    ['poppy', 'Mohn', '#e03131'],
    ['dandelion', 'Löwenzahn', '#f5d027'],
    ['blue_orchid', 'Blaue Orchidee', '#2ea9df'],
    ['allium', 'Zierlauch', '#b876e8'],
    ['azure_bluet', 'Porzellansternchen', '#dce3e8'],
    ['red_tulip', 'Rote Tulpe', '#d93838'],
    ['orange_tulip', 'Orangene Tulpe', '#eb7c28'],
    ['white_tulip', 'Weiße Tulpe', '#ededed'],
    ['pink_tulip', 'Rosa Tulpe', '#ed98b8'],
    ['oxeye_daisy', 'Margerite', '#f2f2f2'],
    ['cornflower', 'Kornblume', '#3e6bd9'],
    ['lily_of_the_valley', 'Maiglöckchen', '#f7faf7'],
    ['wither_rose', 'Wither-Rose', '#261e24'],
    ['torchflower', 'Fackellilie', '#f5821f'],
    ['tall_grass', 'Hohes Gras', '#589c2e'],
    ['fern', 'Farn', '#4e8528'],
    ['dead_bush', 'Toter Busch', '#7d5b32'],
    ['red_mushroom', 'Fliegenpilz', '#cc2929'],
    ['brown_mushroom', 'Brauner Pilz', '#8c6949'],
    ['crimson_fungus', 'Karmesinpilz', '#9e2626'],
    ['warped_fungus', 'Wirrpilz', '#289e8c'],
  ]).map(([id, name, color]) => ({
    id,
    name,
    cat: 'nature',
    color,
    pattern: id === 'tall_grass' || id === 'fern' ? 'tall_grass' : 'flower',
    transparent: true,
    nonSolid: true,
    cross: true,
    hardness: 0.05,
  })),

  // --- ERZE (Normal + Tiefenschiefer!) ---
  ...([
    ['coal', 'Steinkohle', '#222222'],
    ['iron', 'Eisen', '#d6b497'],
    ['copper', 'Kupfer', '#c9744a'],
    ['gold', 'Gold', '#f2ca38'],
    ['redstone', 'Redstone', '#e02424'],
    ['lapis', 'Lapislazuli', '#254fb8'],
    ['emerald', 'Smaragd', '#21c45d'],
    ['diamond', 'Diamant', '#3de0e8'],
  ]).flatMap(([id, name, ore]) => [
    { id: `${id}_ore`, name: `${name}erz`, cat: 'stone', color: '#7e7e7e', ore, pattern: 'ore', hardness: 2.4 },
    { id: `deepslate_${id}_ore`, name: `Tiefenschiefer-${name}erz`, cat: 'stone', color: '#4d4d54', ore, pattern: 'ore', hardness: 3.2 },
  ]),

  // --- KORALLEN (Lebend + Tot!) ---
  ...([
    ['tube', 'Orgelkoralle', '#3258c9'],
    ['brain', 'Hirnkoralle', '#c95c9c'],
    ['bubble', 'Blasenkoralle', '#a822b8'],
    ['fire', 'Feuerkoralle', '#bd262e'],
    ['horn', 'Geweihkoralle', '#d9c436'],
  ]).flatMap(([id, name, color]) => [
    { id: `${id}_coral_block`, name: `${name}nblock`, cat: 'nature', color, pattern: 'pebble', hardness: 1.2 },
    { id: `dead_${id}_coral_block`, name: `Abgest. ${name}nblock`, cat: 'nature', color: '#7a7570', pattern: 'pebble', hardness: 1.2 },
    { id: `${id}_coral_fan`, name: `${name}nfächer`, cat: 'nature', color, pattern: 'flower', transparent: true, nonSolid: true, cross: true, hardness: 0.1 },
    { id: `dead_${id}_coral_fan`, name: `Abgest. ${name}nfächer`, cat: 'nature', color: '#827e78', pattern: 'flower', transparent: true, nonSolid: true, cross: true, hardness: 0.1 },
  ]),

  // --- ALLE 11 HOLZARTEN × ~14 VARIANTEN (~154 Blöcke!) ---
  ...WOOD_TYPES.flatMap((w) => {
    const logWord = w.stem ? 'stiel' : 'stamm';
    return [
      { id: `${w.id}_${w.stem ? 'stem' : 'log'}`, name: `${w.name}${logWord}`, cat: w.cat, top: w.plank, side: w.bark, bottom: w.plank, pattern: w.isBirch ? 'birch_log' : 'log', hardness: 1.2 },
      { id: `stripped_${w.id}_${w.stem ? 'stem' : 'log'}`, name: `Entrindeter ${w.name}${logWord}`, cat: w.cat, color: w.plank, pattern: 'log', hardness: 1.2 },
      { id: `${w.id}_${w.stem ? 'hyphae' : 'wood'}`, name: `${w.name}holz`, cat: w.cat, color: w.bark, pattern: w.isBirch ? 'birch_log' : 'log', hardness: 1.2 },
      { id: `stripped_${w.id}_${w.stem ? 'hyphae' : 'wood'}`, name: `Entrind. ${w.name}holz`, cat: w.cat, color: w.plank, pattern: 'log', hardness: 1.2 },
      { id: `${w.id}_planks`, name: `${w.name}bretter`, cat: w.cat, color: w.plank, pattern: 'planks', hardness: 1.2 },
      { id: `${w.id}_leaves`, name: `${w.name}laub`, cat: w.cat, color: w.leaf, pattern: 'leaves', transparent: true, opacity: 0.92, hardness: 0.25 },
      { id: `${w.id}_stairs`, name: `${w.name}treppe`, cat: 'variants', color: w.plank, pattern: 'planks', shape: 'stairs', hardness: 1.2 },
      { id: `${w.id}_slab`, name: `${w.name}stufe`, cat: 'variants', color: w.plank, pattern: 'planks', shape: 'slab', hardness: 1.2 },
      { id: `${w.id}_fence`, name: `${w.name}zaun`, cat: 'variants', color: w.plank, pattern: 'planks', shape: 'fence', hardness: 1.2 },
      { id: `${w.id}_fence_gate`, name: `${w.name}zauntor`, cat: 'variants', color: w.plank, pattern: 'planks', shape: 'fence', hardness: 1.2 },
      { id: `${w.id}_door`, name: `${w.name}tür`, cat: 'variants', color: w.plank, pattern: 'door', hardness: 1.2 },
      { id: `${w.id}_trapdoor`, name: `${w.name}falltür`, cat: 'variants', color: w.plank, pattern: 'trapdoor', shape: 'slab', hardness: 1.2 },
      { id: `${w.id}_pressure_plate`, name: `${w.name}druckplatte`, cat: 'utility', color: w.plank, pattern: 'planks', shape: 'plate', nonSolid: true, hardness: 0.5 },
      { id: `${w.id}_button`, name: `${w.name}knopf`, cat: 'utility', color: w.plank, pattern: 'planks', shape: 'plate', nonSolid: true, hardness: 0.5 },
      { id: `${w.id}_sign`, name: `${w.name}schild`, cat: 'utility', color: w.plank, pattern: 'planks', shape: 'fence', hardness: 0.6 },
    ];
  }),

  // --- ALLE STEIN- & KUPFERFAMILIEN × BLOCK, TREPPE, STUFE, MAUER (~196 Blöcke!) ---
  ...STONE_FAMILIES.flatMap((s) => [
    { id: s.id === 'stone_brick' || s.id === 'brick' || s.id === 'mud_brick' || s.id === 'prismarine_brick' || s.id === 'nether_brick' || s.id === 'red_nether_brick' || s.id === 'deepslate_brick' || s.id === 'deepslate_tile' || s.id === 'polished_blackstone_brick' || s.id === 'end_stone_brick' || s.id === 'tuff_brick' || s.id === 'mossy_stone_brick' || s.id === 'cracked_stone_brick' || s.id === 'chiseled_stone_brick' ? `${s.id}s` : s.id === 'quartz' || s.id === 'purpur' || s.id === 'copper' || s.id === 'exposed_copper' || s.id === 'weathered_copper' || s.id === 'oxidized_copper' ? `${s.id}_block` : s.id, name: s.name, cat: s.cat, color: s.color, pattern: s.pat, hardness: 1.8 },
    { id: `${s.id}_stairs`, name: `${s.name}-Treppe`, cat: 'variants', color: s.color, pattern: s.pat, shape: 'stairs', hardness: 1.8 },
    { id: `${s.id}_slab`, name: `${s.name}-Stufe`, cat: 'variants', color: s.color, pattern: s.pat, shape: 'slab', hardness: 1.8 },
    { id: `${s.id}_wall`, name: `${s.name}-Mauer`, cat: 'variants', color: s.color, pattern: s.pat, shape: 'fence', hardness: 1.8 },
  ]),

  // --- ALLE 16 FARBEN × 12 PRODUKTE (192 Blöcke!) ---
  ...DYE_COLORS.flatMap(([cid, cname, hex]) => [
    { id: `${cid}_wool`, name: `${cname}e Wolle`, cat: 'color', color: hex, pattern: 'wool', hardness: 0.5 },
    { id: `${cid}_concrete`, name: `${cname}er Beton`, cat: 'color', color: hex, pattern: 'concrete', hardness: 1.5 },
    { id: `${cid}_concrete_powder`, name: `${cname}es Betonpulver`, cat: 'color', color: hex, pattern: 'sand', gravity: true, hardness: 0.5 },
    { id: `${cid}_terracotta`, name: `${cname}e Keramik`, cat: 'color', color: hex, pattern: 'noise', hardness: 1.2 },
    { id: `${cid}_glazed_terracotta`, name: `Glasierte ${cname}e Keramik`, cat: 'color', color: hex, pattern: 'glazed', hardness: 1.4 },
    { id: `${cid}_stained_glass`, name: `${cname}es Glas`, cat: 'color', color: hex, pattern: 'glass', transparent: true, opacity: 0.45, hardness: 0.3 },
    { id: `${cid}_stained_glass_pane`, name: `${cname}e Glasscheibe`, cat: 'color', color: hex, pattern: 'glass', transparent: true, opacity: 0.45, shape: 'fence', hardness: 0.3 },
    { id: `${cid}_carpet`, name: `${cname}er Teppich`, cat: 'color', color: hex, pattern: 'wool', shape: 'plate', hardness: 0.2 },
    { id: `${cid}_shulker_box`, name: `${cname}e Shulker-Kiste`, cat: 'color', color: hex, pattern: 'chest', hardness: 2.0 },
    { id: `${cid}_bed`, name: `${cname}es Bett`, cat: 'color', color: hex, pattern: 'wool', shape: 'slab', hardness: 0.4 },
    { id: `${cid}_banner`, name: `${cname}es Banner`, cat: 'color', color: hex, pattern: 'concrete', shape: 'fence', hardness: 0.5 },
    { id: `${cid}_candle`, name: `${cname}e Kerze`, cat: 'color', color: hex, pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: hex, hardness: 0.1 },
  ]),

  // --- BAUEN, GLAS & DEKO ---
  { id: 'glass', name: 'Glas', cat: 'building', color: '#d6f0f7', pattern: 'glass', transparent: true, opacity: 0.35, hardness: 0.3 },
  { id: 'glass_pane', name: 'Glasscheibe', cat: 'building', color: '#d6f0f7', pattern: 'glass', transparent: true, opacity: 0.35, shape: 'fence', hardness: 0.3 },
  { id: 'tinted_glass', name: 'Getöntes Glas', cat: 'building', color: '#393342', pattern: 'glass', transparent: true, opacity: 0.58, hardness: 0.4 },
  { id: 'sea_lantern', name: 'Seelaterne', cat: 'building', color: '#b3e3e0', pattern: 'lantern', emissive: '#a4e8e6', hardness: 0.4 },
  { id: 'glowstone', name: 'Glowstone', cat: 'building', color: '#e3b859', pattern: 'glow', emissive: '#ffc84d', hardness: 0.4 },
  { id: 'bookshelf', name: 'Bücherregal', cat: 'building', top: '#a88753', side: '#a88753', bottom: '#a88753', pattern: 'bookshelf', hardness: 1.2 },
  { id: 'chiseled_bookshelf', name: 'Gemeißeltes Bücherregal', cat: 'building', top: '#a88753', side: '#a88753', bottom: '#a88753', pattern: 'bookshelf', hardness: 1.2 },
  { id: 'terracotta', name: 'Keramik', cat: 'building', color: '#995e47', pattern: 'noise', hardness: 1.2 },
  { id: 'iron_bars', name: 'Eisengitter', cat: 'building', color: '#8c9296', pattern: 'glass', transparent: true, opacity: 0.7, shape: 'fence', hardness: 2.0 },
  { id: 'chain', name: 'Kette', cat: 'building', color: '#393d45', pattern: 'glass', transparent: true, opacity: 0.9, shape: 'fence', hardness: 1.5 },
  { id: 'ladder', name: 'Leiter', cat: 'building', color: '#9c7847', pattern: 'door', transparent: true, nonSolid: true, hardness: 0.4 },
  { id: 'scaffolding', name: 'Gerüst', cat: 'building', color: '#c4ab64', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 0.2 },
  { id: 'quartz_pillar', name: 'Quarzsäule', cat: 'building', color: '#ebe7e1', pattern: 'log', hardness: 1.0 },
  { id: 'chiseled_quartz_block', name: 'Gemeißelter Quarzblock', cat: 'building', color: '#ebe7e1', pattern: 'glazed', hardness: 1.0 },
  { id: 'quartz_bricks', name: 'Quarzziegel', cat: 'building', color: '#e8e3dc', pattern: 'bricks', hardness: 1.0 },
  { id: 'copper_grate', name: 'Kupferrost', cat: 'building', color: '#be6a48', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 1.5 },
  { id: 'exposed_copper_grate', name: 'Angelauf. Kupferrost', cat: 'building', color: '#9c7861', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 1.5 },
  { id: 'weathered_copper_grate', name: 'Verwittert. Kupferrost', cat: 'building', color: '#6c9c78', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 1.5 },
  { id: 'oxidized_copper_grate', name: 'Oxidiert. Kupferrost', cat: 'building', color: '#52a386', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 1.5 },
  { id: 'copper_bulb', name: 'Kupferlampe', cat: 'building', color: '#d69c5e', pattern: 'lantern', emissive: '#ffbc42', hardness: 1.0 },
  { id: 'ochre_froglight', name: 'Ocker-Froschlicht', cat: 'building', color: '#f2d99c', pattern: 'glow', emissive: '#ffe6a3', hardness: 0.3 },
  { id: 'verdant_froglight', name: 'Grünes Froschlicht', cat: 'building', color: '#b8f2b8', pattern: 'glow', emissive: '#c2ffc2', hardness: 0.3 },
  { id: 'pearlescent_froglight', name: 'Perlmutt-Froschlicht', cat: 'building', color: '#e8ccf2', pattern: 'glow', emissive: '#f2d4ff', hardness: 0.3 },
  { id: 'reinforced_deepslate', name: 'Verstärkter Tiefenschiefer', cat: 'building', color: '#455452', pattern: 'metal', unbreakable: true },
  { id: 'gilded_blackstone', name: 'Golddurchzog. Schwarzstein', cat: 'nether', color: '#2b272d', ore: '#f2ca38', pattern: 'ore', hardness: 2.0 },
  { id: 'chiseled_polished_blackstone', name: 'Gemeiß. Schwarzstein', cat: 'nether', color: '#38343d', pattern: 'glazed', hardness: 2.0 },

  // --- NETHER & END ---
  { id: 'netherrack', name: 'Netherrack', cat: 'nether', color: '#6b2a2a', pattern: 'noise', hardness: 0.6 },
  { id: 'nether_quartz_ore', name: 'Netherquarzerz', cat: 'nether', color: '#6b2a2a', ore: '#ebe7e1', pattern: 'ore', hardness: 1.5 },
  { id: 'nether_gold_ore', name: 'Nethergolderz', cat: 'nether', color: '#6b2a2a', ore: '#f2ca38', pattern: 'ore', hardness: 1.5 },
  { id: 'soul_sand', name: 'Seelensand', cat: 'nether', color: '#544034', pattern: 'soul', hardness: 0.5 },
  { id: 'soul_soil', name: 'Seelenerde', cat: 'nether', color: '#4d3a2f', pattern: 'noise', hardness: 0.5 },
  { id: 'magma_block', name: 'Magmablock', cat: 'nether', color: '#702e15', pattern: 'magma', emissive: '#e84c0e', hardness: 0.8 },
  { id: 'basalt', name: 'Basalt', cat: 'nether', color: '#525259', pattern: 'log', hardness: 1.2 },
  { id: 'polished_basalt', name: 'Polierter Basalt', cat: 'nether', color: '#5e5e66', pattern: 'log', hardness: 1.2 },
  { id: 'smooth_basalt', name: 'Glatter Basalt', cat: 'nether', color: '#4a4a52', pattern: 'noise', hardness: 1.2 },
  { id: 'crimson_nylium', name: 'Karmesin-Nezel', cat: 'nether', top: '#8c2828', side: '#6b2a2a', bottom: '#6b2a2a', pattern: 'grass_side', hardness: 0.6 },
  { id: 'warped_nylium', name: 'Wirr-Nezel', cat: 'nether', top: '#2b8f7f', side: '#6b2a2a', bottom: '#6b2a2a', pattern: 'grass_side', hardness: 0.6 },
  { id: 'shroomlight', name: 'Pilzlicht', cat: 'nether', color: '#f09e48', pattern: 'glow', emissive: '#ff962e', hardness: 0.6 },
  { id: 'nether_wart_block', name: 'Netherwarzenblock', cat: 'nether', color: '#781d1d', pattern: 'pebble', hardness: 0.8 },
  { id: 'warped_wart_block', name: 'Wirrwarzenblock', cat: 'nether', color: '#1b7a72', pattern: 'pebble', hardness: 0.8 },
  { id: 'ancient_debris', name: 'Antiker Schrott', cat: 'nether', color: '#614239', pattern: 'metal', hardness: 8.0 },
  { id: 'crying_obsidian', name: 'Weinender Obsidian', cat: 'nether', color: '#2a1242', pattern: 'crying', emissive: '#7e30ff', hardness: 10.0 },
  { id: 'respawn_anchor', name: 'Seelenanker', cat: 'nether', color: '#3b1e54', pattern: 'beacon', emissive: '#b44cff', hardness: 8.0 },
  { id: 'end_stone', name: 'Endstein', cat: 'nether', color: '#d9d89c', pattern: 'noise', hardness: 2.0 },
  { id: 'purpur_pillar', name: 'Purpursäule', cat: 'nether', color: '#a878a8', pattern: 'log', hardness: 1.5 },
  { id: 'end_rod', name: 'Endstab', cat: 'nether', color: '#f2e8f2', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#ffffff', hardness: 0.1 },
  { id: 'end_portal_frame', name: 'Endportalrahmen', cat: 'nether', top: '#588278', side: '#d9d89c', bottom: '#d9d89c', pattern: 'grass_side', unbreakable: true },
  { id: 'dragon_egg', name: 'Drachenei', cat: 'nether', color: '#17121a', pattern: 'crystal', shape: 'slab', hardness: 3.0 },

  // --- TECHNIK, COMMAND BLOCKS, REDSTONE & UTILITY ---
  { id: 'command_block', name: 'Befehlsblock', cat: 'utility', color: '#c4865a', pattern: 'command_block', interactive: 'command_block', hardness: 99, emissive: '#593317' },
  { id: 'repeating_command_block', name: 'Wiederhol-Befehlsblock', cat: 'utility', color: '#6b4ca8', pattern: 'command_block', interactive: 'command_block', hardness: 99, emissive: '#3a226e' },
  { id: 'chain_command_block', name: 'Ketten-Befehlsblock', cat: 'utility', color: '#5fa886', pattern: 'command_block', interactive: 'command_block', hardness: 99, emissive: '#22593e' },
  { id: 'structure_block', name: 'Konstruktionsblock', cat: 'utility', color: '#5c4b5c', pattern: 'command_block', hardness: 99 },
  { id: 'jigsaw', name: 'Verbundblock', cat: 'utility', color: '#614a61', pattern: 'command_block', hardness: 99 },
  { id: 'barrier', name: 'Barriere', cat: 'utility', color: '#ff3333', pattern: 'barrier', transparent: true, opacity: 0.25, unbreakable: true },
  { id: 'tnt', name: 'TNT', cat: 'utility', top: '#b83c2a', side: '#c93828', bottom: '#b83c2a', pattern: 'tnt', interactive: 'tnt', hardness: 0.2 },
  { id: 'crafting_table', name: 'Werkbank', cat: 'utility', top: '#a88753', side: '#8d6738', bottom: '#a88753', pattern: 'crafting', interactive: 'crafting', hardness: 1.5 },
  { id: 'furnace', name: 'Ofen', cat: 'utility', top: '#7a7a7a', side: '#7a7a7a', bottom: '#7a7a7a', pattern: 'furnace', hardness: 2.0 },
  { id: 'blast_furnace', name: 'Schmelzofen', cat: 'utility', top: '#58585e', side: '#58585e', bottom: '#58585e', pattern: 'furnace', hardness: 2.5 },
  { id: 'smoker', name: 'Räucherofen', cat: 'utility', top: '#61503e', side: '#61503e', bottom: '#61503e', pattern: 'furnace', hardness: 2.5 },
  { id: 'chest', name: 'Truhe', cat: 'utility', color: '#9c6c31', pattern: 'chest', hardness: 1.5 },
  { id: 'trapped_chest', name: 'Redstone-Truhe', cat: 'utility', color: '#a36431', pattern: 'chest', hardness: 1.5 },
  { id: 'ender_chest', name: 'Endertruhe', cat: 'utility', color: '#1b2e33', pattern: 'chest', emissive: '#1d756f', hardness: 6.0 },
  { id: 'barrel', name: 'Fass', cat: 'utility', top: '#8c6942', side: '#735331', bottom: '#8c6942', pattern: 'chest', hardness: 1.5 },
  { id: 'hopper', name: 'Trichter', cat: 'utility', color: '#45454a', pattern: 'metal', hardness: 2.0 },
  { id: 'dispenser', name: 'Werfer', cat: 'utility', color: '#787878', pattern: 'observer', hardness: 2.0 },
  { id: 'dropper', name: 'Spender', cat: 'utility', color: '#707070', pattern: 'observer', hardness: 2.0 },
  { id: 'crafter', name: 'Handwerker', cat: 'utility', color: '#7d6e60', pattern: 'crafting', hardness: 2.0 },
  { id: 'redstone_block', name: 'Redstone-Block', cat: 'utility', color: '#b51b1b', pattern: 'metal', emissive: '#750000', hardness: 2.0 },
  { id: 'redstone_wire', name: 'Redstone-Leitung', cat: 'utility', color: '#d91a1a', pattern: 'concrete', shape: 'plate', emissive: '#8f0000', nonSolid: true, hardness: 0.05 },
  { id: 'redstone_torch', name: 'Redstone-Fackel', cat: 'utility', color: '#ff2b2b', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#ff1a1a', hardness: 0.05 },
  { id: 'redstone_lamp', name: 'Redstone-Lampe', cat: 'utility', color: '#d6a45e', pattern: 'lantern', emissive: '#ffbc42', hardness: 0.5 },
  { id: 'piston', name: 'Kolben', cat: 'utility', top: '#b08f56', side: '#787878', bottom: '#787878', pattern: 'furnace', hardness: 1.0 },
  { id: 'sticky_piston', name: 'Klebriger Kolben', cat: 'utility', top: '#78c95d', side: '#787878', bottom: '#787878', pattern: 'furnace', hardness: 1.0 },
  { id: 'observer', name: 'Beobachter', cat: 'utility', color: '#616161', pattern: 'observer', hardness: 1.5 },
  { id: 'repeater', name: 'Redstone-Verstärker', cat: 'utility', color: '#8f8f8f', pattern: 'metal', shape: 'plate', hardness: 0.1 },
  { id: 'comparator', name: 'Redstone-Komparator', cat: 'utility', color: '#999999', pattern: 'metal', shape: 'plate', hardness: 0.1 },
  { id: 'lever', name: 'Hebel', cat: 'utility', color: '#787878', pattern: 'torch', transparent: true, nonSolid: true, cross: true, hardness: 0.2 },
  { id: 'daylight_detector', name: 'Tageslichtsensor', cat: 'utility', color: '#b5a27d', pattern: 'glazed', shape: 'slab', hardness: 0.3 },
  { id: 'target', name: 'Zielblock', cat: 'utility', color: '#e6d8c3', pattern: 'glazed', hardness: 0.5 },
  { id: 'slime_block', name: 'Schleimblock', cat: 'utility', color: '#78c95d', pattern: 'glass', transparent: true, opacity: 0.78, hardness: 0.1 },
  { id: 'honey_block', name: 'Honigblock', cat: 'utility', color: '#e8a82e', pattern: 'glass', transparent: true, opacity: 0.82, hardness: 0.1 },
  { id: 'beacon', name: 'Leuchtfeuer', cat: 'utility', color: '#76e8e0', pattern: 'beacon', transparent: true, opacity: 0.88, emissive: '#58f2eb', hardness: 2.0 },
  { id: 'conduit', name: 'Aquisator', cat: 'utility', color: '#6dc4c4', pattern: 'beacon', emissive: '#45d4d4', hardness: 1.5 },
  { id: 'enchanting_table', name: 'Zaubertisch', cat: 'utility', top: '#a82c2c', side: '#241830', bottom: '#1b1128', pattern: 'enchant', shape: 'slab', hardness: 3.0 },
  { id: 'anvil', name: 'Amboss', cat: 'utility', color: '#454545', pattern: 'metal', hardness: 4.0 },
  { id: 'chipped_anvil', name: 'Angeschlagener Amboss', cat: 'utility', color: '#4d4d4d', pattern: 'pebble', hardness: 4.0 },
  { id: 'damaged_anvil', name: 'Beschädigter Amboss', cat: 'utility', color: '#545454', pattern: 'pebble', hardness: 4.0 },
  { id: 'brewing_stand', name: 'Braustand', cat: 'utility', color: '#9c8c58', pattern: 'torch', transparent: true, nonSolid: true, cross: true, hardness: 0.5 },
  { id: 'cauldron', name: 'Kessel', cat: 'utility', color: '#3b3d42', pattern: 'metal', hardness: 2.0 },
  { id: 'grindstone', name: 'Schleifstein', cat: 'utility', color: '#8f8d88', pattern: 'metal', hardness: 2.0 },
  { id: 'smithing_table', name: 'Schmiedetisch', cat: 'utility', top: '#3c3e45', side: '#4f3528', bottom: '#4f3528', pattern: 'crafting', hardness: 2.0 },
  { id: 'cartography_table', name: 'Kartentisch', cat: 'utility', top: '#a88f64', side: '#543b24', bottom: '#543b24', pattern: 'crafting', hardness: 1.5 },
  { id: 'fletching_table', name: 'Bognertisch', cat: 'utility', top: '#c4b37e', side: '#a88753', bottom: '#a88753', pattern: 'crafting', hardness: 1.5 },
  { id: 'loom', name: 'Webstuhl', cat: 'utility', color: '#9c7850', pattern: 'bookshelf', hardness: 1.5 },
  { id: 'stonecutter', name: 'Steinsäge', cat: 'utility', color: '#7e7e7e', pattern: 'furnace', shape: 'slab', hardness: 2.0 },
  { id: 'lectern', name: 'Lesepult', cat: 'utility', color: '#a88753', pattern: 'crafting', hardness: 1.5 },
  { id: 'composter', name: 'Komposter', cat: 'utility', color: '#735331', pattern: 'planks', hardness: 0.8 },
  { id: 'bell', name: 'Glocke', cat: 'utility', color: '#f2ca38', pattern: 'metal', hardness: 2.0 },
  { id: 'lodestone', name: 'Leitstein', cat: 'utility', color: '#7c7e85', pattern: 'glazed', hardness: 3.0 },
  { id: 'note_block', name: 'Notenblock', cat: 'utility', color: '#66412b', pattern: 'chest', hardness: 0.8 },
  { id: 'jukebox', name: 'Plattenspieler', cat: 'utility', top: '#523421', side: '#66412b', bottom: '#523421', pattern: 'jukebox', hardness: 1.2 },
  { id: 'torch', name: 'Fackel', cat: 'utility', color: '#ffd147', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#ffbe2b', hardness: 0.05 },
  { id: 'soul_torch', name: 'Seelenfackel', cat: 'utility', color: '#47f2ff', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#2be0ff', hardness: 0.05 },
  { id: 'lantern', name: 'Laterne', cat: 'utility', color: '#f2b84b', pattern: 'lantern', emissive: '#ffae24', hardness: 1.0 },
  { id: 'soul_lantern', name: 'Seelenlaterne', cat: 'utility', color: '#47e8f5', pattern: 'lantern', emissive: '#29d9ff', hardness: 1.0 },
  { id: 'campfire', name: 'Lagerfeuer', cat: 'utility', color: '#e87817', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#ff7b00', hardness: 1.0 },
  { id: 'soul_campfire', name: 'Seelenlagerfeuer', cat: 'utility', color: '#38d9f2', pattern: 'torch', transparent: true, nonSolid: true, cross: true, emissive: '#1cc8ff', hardness: 1.0 },
  { id: 'spawner', name: 'Monster-Spawner', cat: 'utility', color: '#2b3d4a', pattern: 'glass', transparent: true, opacity: 0.85, hardness: 5.0 },
  { id: 'iron_door', name: 'Eisentür', cat: 'utility', color: '#d4d4d4', pattern: 'door', hardness: 3.0 },
  { id: 'iron_trapdoor', name: 'Eisenfalltür', cat: 'utility', color: '#d4d4d4', pattern: 'trapdoor', shape: 'slab', hardness: 3.0 },
  { id: 'heavy_weighted_pressure_plate', name: 'Wägeplatte (Schwer)', cat: 'utility', color: '#d8d8d8', pattern: 'metal', shape: 'plate', nonSolid: true, hardness: 0.8 },
  { id: 'light_weighted_pressure_plate', name: 'Wägeplatte (Leicht)', cat: 'utility', color: '#f5cb2f', pattern: 'metal', shape: 'plate', nonSolid: true, hardness: 0.8 },
  { id: 'iron_block_stairs', name: 'Eisentreppe', cat: 'variants', color: '#d8d8d8', pattern: 'metal', shape: 'stairs', hardness: 3.0 },
  { id: 'iron_block_slab', name: 'Eisenstufe', cat: 'variants', color: '#d8d8d8', pattern: 'metal', shape: 'slab', hardness: 3.0 },
  { id: 'gold_block_stairs', name: 'Goldtreppe', cat: 'variants', color: '#f5cb2f', pattern: 'metal', shape: 'stairs', hardness: 3.0 },
  { id: 'gold_block_slab', name: 'Goldstufe', cat: 'variants', color: '#f5cb2f', pattern: 'metal', shape: 'slab', hardness: 3.0 },
  { id: 'diamond_block_stairs', name: 'Diamanttreppe', cat: 'variants', color: '#45dce4', pattern: 'metal', shape: 'stairs', hardness: 3.5 },
  { id: 'diamond_block_slab', name: 'Diamantstufe', cat: 'variants', color: '#45dce4', pattern: 'metal', shape: 'slab', hardness: 3.5 },
  { id: 'emerald_block_stairs', name: 'Smaragdtreppe', cat: 'variants', color: '#22c459', pattern: 'metal', shape: 'stairs', hardness: 3.0 },
  { id: 'emerald_block_slab', name: 'Smaragdstufe', cat: 'variants', color: '#22c459', pattern: 'metal', shape: 'slab', hardness: 3.0 },
  { id: 'obsidian_stairs', name: 'Obsidiantreppe', cat: 'variants', color: '#1b1128', pattern: 'obsidian', shape: 'stairs', hardness: 10.0 },
  { id: 'obsidian_slab', name: 'Obsidianstufe', cat: 'variants', color: '#1b1128', pattern: 'obsidian', shape: 'slab', hardness: 10.0 },
  { id: 'glowstone_slab', name: 'Glowstonestufe', cat: 'variants', color: '#e3b859', pattern: 'glow', shape: 'slab', emissive: '#ffc84d', hardness: 0.4 },
  { id: 'sea_lantern_slab', name: 'Seelaternenstufe', cat: 'variants', color: '#b3e3e0', pattern: 'lantern', shape: 'slab', emissive: '#a4e8e6', hardness: 0.4 },
  { id: 'netherite_stairs', name: 'Netherittreppe', cat: 'variants', color: '#443e42', pattern: 'metal', shape: 'stairs', hardness: 8.0 },
  { id: 'netherite_slab', name: 'Netheritstufe', cat: 'variants', color: '#443e42', pattern: 'metal', shape: 'slab', hardness: 8.0 },

  // --- GLATTE BETON- & WOLL-TREPPEN/STUFEN (damit Bauprojekte & 800+ Blöcke komplett sind!) ---
  ...DYE_COLORS.flatMap(([cid, cname, hex]) => [
    { id: `${cid}_concrete_stairs`, name: `${cname}e Betontreppe`, cat: 'variants', color: hex, pattern: 'concrete', shape: 'stairs', hardness: 1.5 },
    { id: `${cid}_concrete_slab`, name: `${cname}e Betonstufe`, cat: 'variants', color: hex, pattern: 'concrete', shape: 'slab', hardness: 1.5 },
    { id: `${cid}_wool_stairs`, name: `${cname}e Wolltreppe`, cat: 'variants', color: hex, pattern: 'wool', shape: 'stairs', hardness: 0.5 },
    { id: `${cid}_wool_slab`, name: `${cname}e Wollstufe`, cat: 'variants', color: hex, pattern: 'wool', shape: 'slab', hardness: 0.5 },
    { id: `${cid}_terracotta_stairs`, name: `${cname}e Keramiktreppe`, cat: 'variants', color: hex, pattern: 'noise', shape: 'stairs', hardness: 1.2 },
    { id: `${cid}_terracotta_slab`, name: `${cname}e Keramikstufe`, cat: 'variants', color: hex, pattern: 'noise', shape: 'slab', hardness: 1.2 },
    { id: `${cid}_terracotta_wall`, name: `${cname}e Keramikmauer`, cat: 'variants', color: hex, pattern: 'noise', shape: 'fence', hardness: 1.2 },
    { id: `${cid}_stained_glass_slab`, name: `${cname}e Glasstufe`, cat: 'variants', color: hex, pattern: 'glass', transparent: true, opacity: 0.45, shape: 'slab', hardness: 0.3 },
  ]),
];

// Deduplicate by id while preserving order
const seenIds = new Set();
export const BLOCK_LIST = [];
export const BLOCKS = {};

for (const b of RAW_BLOCKS) {
  if (seenIds.has(b.id)) continue;
  seenIds.add(b.id);
  b.numId = BLOCK_LIST.length + 1;
  BLOCK_LIST.push(b);
  BLOCKS[b.id] = b;
}

export function getBlock(id) {
  return BLOCKS[id] || null;
}

// Deterministic hash for pixel-art noise
function hash2(x, y, seed = 1) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function hexToRgb(hex) {
  const c = (hex || '#888888').replace('#', '');
  const n = parseInt(c, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shade(hex, delta) {
  const [r, g, b] = hexToRgb(hex);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r + delta)},${clamp(g + delta)},${clamp(b + delta)})`;
}

export function drawBlockFaceCanvas(block, face = 'side') {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  const baseHex =
    face === 'top' && block.top
      ? block.top
      : face === 'bottom' && block.bottom
        ? block.bottom
        : block.side || block.color || '#888888';

  const pat = block.pattern || 'noise';

  if (pat === 'flower' || pat === 'tall_grass' || pat === 'plant' || pat === 'torch') {
    ctx.clearRect(0, 0, 16, 16);
    if (pat === 'torch') {
      ctx.fillStyle = '#73502b';
      ctx.fillRect(7, 6, 2, 10);
      ctx.fillStyle = block.emissive || '#ff9c1a';
      ctx.fillRect(6, 3, 4, 4);
      ctx.fillStyle = '#fff5b3';
      ctx.fillRect(7, 4, 2, 2);
      return canvas;
    }
    if (pat === 'plant') {
      for (let x = 3; x <= 12; x += 3) {
        ctx.fillStyle = shade(baseHex, -20);
        ctx.fillRect(x, 0, 2, 16);
        ctx.fillStyle = shade(baseHex, 15);
        ctx.fillRect(x, 2, 1, 4);
        ctx.fillRect(x, 9, 1, 4);
      }
      return canvas;
    }
    if (pat === 'tall_grass') {
      [2, 5, 8, 11, 13].forEach((x, i) => {
        const h = 7 + (i % 3) * 3;
        ctx.fillStyle = i % 2 === 0 ? shade(baseHex, 18) : shade(baseHex, -12);
        ctx.fillRect(x, 16 - h, 2, h);
      });
      return canvas;
    }
    ctx.fillStyle = '#3f8a28';
    ctx.fillRect(7, 8, 2, 8);
    ctx.fillRect(5, 11, 2, 2);
    ctx.fillRect(9, 12, 2, 2);
    ctx.fillStyle = baseHex;
    ctx.fillRect(5, 3, 6, 5);
    ctx.fillRect(6, 2, 4, 7);
    ctx.fillStyle = '#ffee58';
    ctx.fillRect(7, 5, 2, 2);
    return canvas;
  }

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const n = hash2(x, y, block.numId);
      let d = (n - 0.5) * 26;
      if (pat === 'concrete') d = (n - 0.5) * 8;
      if (pat === 'wool') d = (n - 0.5) * 18 + (x % 2 === y % 2 ? 5 : -5);
      if (pat === 'sand') d = (n - 0.5) * 16 + (y % 3 === 0 ? 6 : -4);
      ctx.fillStyle = shade(baseHex, d);
      ctx.fillRect(x, y, 1, 1);
    }
  }

  if (pat === 'grass_side' && face === 'side') {
    for (let x = 0; x < 16; x++) {
      const drop = 2 + Math.floor(hash2(x, 3, block.numId) * 3);
      for (let y = 0; y < drop; y++) {
        const d = (hash2(x, y, 12) - 0.5) * 28;
        ctx.fillStyle = shade(block.top || '#5ea832', d);
        ctx.fillRect(x, y, 1, 1);
      }
    }
  } else if (pat === 'ore') {
    const spots = [
      [3, 4], [4, 4], [4, 5],
      [10, 3], [11, 3], [11, 4],
      [5, 10], [6, 10], [6, 11],
      [11, 11], [12, 11], [12, 12],
      [8, 7],
    ];
    for (const [sx, sy] of spots) {
      ctx.fillStyle = shade(block.ore || '#3de0e8', (hash2(sx, sy, 5) - 0.4) * 35);
      ctx.fillRect(sx, sy, 1, 1);
    }
  } else if (pat === 'bricks') {
    ctx.fillStyle = shade(baseHex, -45);
    for (let y = 0; y < 16; y += 4) {
      ctx.fillRect(0, y, 16, 1);
      const offset = (y / 4) % 2 === 0 ? 0 : 4;
      for (let x = offset; x < 16; x += 8) ctx.fillRect(x, y, 1, 4);
    }
  } else if (pat === 'glazed') {
    ctx.strokeStyle = shade(baseHex, 45);
    ctx.strokeRect(1.5, 1.5, 13, 13);
    ctx.fillStyle = shade(baseHex, -45);
    ctx.fillRect(4, 4, 8, 8);
    ctx.fillStyle = shade(baseHex, 60);
    ctx.fillRect(6, 6, 4, 4);
  } else if (pat === 'cobble' || pat === 'mossy_cobble') {
    ctx.fillStyle = shade(baseHex, -38);
    ctx.fillRect(0, 5, 16, 1);
    ctx.fillRect(0, 11, 16, 1);
    ctx.fillRect(5, 0, 1, 5);
    ctx.fillRect(11, 5, 1, 6);
    ctx.fillRect(4, 11, 1, 5);
    if (pat === 'mossy_cobble') {
      ctx.fillStyle = '#4e7d2c';
      for (let i = 0; i < 18; i++) {
        ctx.fillRect(Math.floor(hash2(i, 2, 9) * 15), Math.floor(hash2(i, 7, 9) * 15), 2, 2);
      }
    }
  } else if (pat === 'planks') {
    ctx.fillStyle = shade(baseHex, -36);
    for (const y of [0, 4, 8, 12]) ctx.fillRect(0, y, 16, 1);
    ctx.fillRect(8, 0, 1, 4);
    ctx.fillRect(3, 4, 1, 4);
    ctx.fillRect(12, 8, 1, 4);
    ctx.fillRect(6, 12, 1, 4);
  } else if (pat === 'door' || pat === 'trapdoor') {
    ctx.strokeStyle = shade(baseHex, -45);
    ctx.strokeRect(0.5, 0.5, 15, 15);
    ctx.clearRect(3, 3, 4, 4);
    ctx.clearRect(9, 3, 4, 4);
    ctx.fillStyle = '#d4d4d4';
    ctx.fillRect(12, 8, 2, 2);
  } else if (pat === 'log' || pat === 'birch_log') {
    if (face === 'top' || face === 'bottom') {
      ctx.fillStyle = shade(baseHex, -30);
      ctx.strokeStyle = shade(baseHex, -50);
      ctx.strokeRect(1.5, 1.5, 13, 13);
      ctx.strokeRect(4.5, 4.5, 7, 7);
    } else if (pat === 'birch_log') {
      ctx.fillStyle = '#2c2c2c';
      [[2, 3, 4], [9, 6, 5], [1, 10, 3], [11, 12, 4], [6, 13, 3]].forEach(([x, y, w]) => {
        ctx.fillRect(x, y, w, 1);
      });
    } else {
      for (let x = 0; x < 16; x += 2) {
        ctx.fillStyle = shade(baseHex, x % 4 === 0 ? -24 : 10);
        ctx.fillRect(x, 0, 1, 16);
      }
    }
  } else if (pat === 'leaves') {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (hash2(x, y, block.numId + 7) > 0.78) ctx.clearRect(x, y, 1, 1);
      }
    }
  } else if (pat === 'glass') {
    ctx.clearRect(2, 2, 12, 12);
    ctx.fillStyle = block.color;
    ctx.globalAlpha = 0.22;
    ctx.fillRect(2, 2, 12, 12);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = shade(baseHex, 30);
    ctx.strokeRect(0.5, 0.5, 15, 15);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(3, 3, 2, 1);
    ctx.fillRect(3, 4, 1, 2);
    ctx.fillRect(11, 11, 2, 1);
  } else if (pat === 'metal') {
    ctx.strokeStyle = shade(baseHex, -45);
    ctx.strokeRect(0.5, 0.5, 15, 15);
    ctx.strokeStyle = shade(baseHex, 35);
    ctx.strokeRect(1.5, 1.5, 13, 13);
  } else if (pat === 'tnt') {
    if (face === 'side') {
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(0, 5, 16, 6);
      ctx.fillStyle = '#111111';
      ctx.fillRect(2, 6, 3, 1); ctx.fillRect(3, 7, 1, 3);
      ctx.fillRect(6, 6, 1, 4); ctx.fillRect(7, 7, 1, 2); ctx.fillRect(8, 6, 1, 4);
      ctx.fillRect(10, 6, 3, 1); ctx.fillRect(11, 7, 1, 3);
    } else {
      ctx.fillStyle = '#333';
      ctx.fillRect(6, 6, 4, 4);
    }
  } else if (pat === 'command_block') {
    ctx.fillStyle = shade(baseHex, -45);
    ctx.fillRect(0, 0, 16, 2); ctx.fillRect(0, 14, 16, 2);
    ctx.fillRect(0, 0, 2, 16); ctx.fillRect(14, 0, 2, 16);
    ctx.fillStyle = '#242424';
    ctx.fillRect(3, 3, 10, 10);
    const cols = ['#54f2f2', '#f2e854', '#54f274', '#ff5488'];
    for (let y = 4; y < 12; y += 2) {
      for (let x = 4; x < 12; x += 2) {
        ctx.fillStyle = cols[Math.floor(hash2(x, y, block.numId) * cols.length)];
        ctx.fillRect(x, y, 2, 2);
      }
    }
  } else if (pat === 'bookshelf' && face === 'side') {
    ctx.fillStyle = '#3e2918';
    ctx.fillRect(0, 2, 16, 5);
    ctx.fillRect(0, 9, 16, 5);
    const bookCols = ['#b53030', '#2b59a8', '#3c8f42', '#d4b43c', '#8246a6'];
    for (let x = 1; x < 15; x += 2) {
      ctx.fillStyle = bookCols[(x + 1) % bookCols.length];
      ctx.fillRect(x, 2, 2, 5);
      ctx.fillStyle = bookCols[(x + 3) % bookCols.length];
      ctx.fillRect(x, 9, 2, 5);
    }
  } else if (pat === 'crafting') {
    ctx.strokeStyle = '#3b2410';
    ctx.strokeRect(0.5, 0.5, 15, 15);
    if (face === 'top') {
      ctx.fillStyle = '#472c14';
      ctx.fillRect(5, 0, 1, 16);
      ctx.fillRect(10, 0, 1, 16);
      ctx.fillRect(0, 5, 16, 1);
      ctx.fillRect(0, 10, 16, 1);
    } else {
      ctx.fillStyle = '#6e7278';
      ctx.fillRect(3, 5, 4, 2);
      ctx.fillRect(9, 4, 2, 6);
    }
  } else if (pat === 'furnace' && face === 'side') {
    ctx.strokeStyle = '#3d3d3d';
    ctx.strokeRect(0.5, 0.5, 15, 15);
    ctx.fillStyle = '#1f1f1f';
    ctx.fillRect(4, 3, 8, 3);
    ctx.fillRect(4, 8, 8, 6);
    ctx.fillStyle = '#e86a17';
    ctx.fillRect(5, 11, 6, 2);
  } else if (pat === 'chest') {
    ctx.strokeStyle = '#472d0f';
    ctx.strokeRect(0.5, 0.5, 15, 15);
    if (face === 'side') {
      ctx.fillStyle = '#2e1d09';
      ctx.fillRect(0, 5, 16, 1);
      ctx.fillStyle = '#d9d9d9';
      ctx.fillRect(7, 4, 2, 4);
    }
  } else if (pat === 'jack' && face === 'side') {
    ctx.fillStyle = '#ffd942';
    ctx.fillRect(3, 4, 3, 3);
    ctx.fillRect(10, 4, 3, 3);
    ctx.fillRect(3, 10, 10, 2);
    ctx.fillRect(5, 12, 6, 1);
  } else if (pat === 'pumpkin' && face === 'side') {
    ctx.fillStyle = shade(baseHex, -25);
    for (const x of [3, 7, 11]) ctx.fillRect(x, 0, 1, 16);
  } else if (pat === 'lantern' || pat === 'beacon') {
    ctx.strokeStyle = shade(baseHex, -65);
    ctx.strokeRect(0.5, 0.5, 15, 15);
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.55;
    ctx.fillRect(4, 4, 8, 8);
    ctx.globalAlpha = 1;
  } else if (pat === 'bedrock') {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const v = hash2(x, y, 77);
        ctx.fillStyle = v < 0.35 ? '#1c1c1c' : v < 0.7 ? '#4d4d4d' : '#7a7a7a';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  } else if (pat === 'barrier') {
    ctx.clearRect(0, 0, 16, 16);
    ctx.strokeStyle = '#e02424';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 14, 14);
    ctx.beginPath();
    ctx.moveTo(2, 2); ctx.lineTo(14, 14);
    ctx.stroke();
  } else if (pat === 'magma') {
    ctx.fillStyle = '#ff6d14';
    for (let i = 0; i < 20; i++) {
      ctx.fillRect(Math.floor(hash2(i, 1, 31) * 14), Math.floor(hash2(i, 3, 31) * 14), 2, 1);
    }
  } else if (pat === 'observer' && face === 'side') {
    ctx.fillStyle = '#222222';
    ctx.fillRect(3, 5, 3, 3);
    ctx.fillRect(10, 5, 3, 3);
    ctx.fillRect(6, 10, 4, 2);
  } else if (pat === 'jukebox' && face === 'top') {
    ctx.fillStyle = '#141414';
    ctx.fillRect(4, 7, 8, 2);
  } else if (pat === 'enchant') {
    ctx.fillStyle = '#20d9d9';
    if (face === 'top') ctx.fillRect(3, 3, 10, 10);
    else ctx.fillRect(0, 0, 16, 4);
  } else if (pat === 'hay' && face === 'side') {
    ctx.fillStyle = '#9c2c2c';
    ctx.fillRect(0, 4, 16, 2);
    ctx.fillRect(0, 11, 16, 2);
  } else if (pat === 'sponge' || pat === 'crying') {
    ctx.fillStyle = pat === 'crying' ? '#8c3dff' : shade(baseHex, -42);
    for (let i = 0; i < 12; i++) {
      ctx.fillRect(Math.floor(hash2(i, 4, 22) * 14), Math.floor(hash2(i, 8, 22) * 14), 2, 2);
    }
  }

  return canvas;
}

const iconCache = new Map();
export function getBlockIconUrl(id) {
  if (iconCache.has(id)) return iconCache.get(id);
  const block = getBlock(id);
  if (!block) return '';
  const canvas = drawBlockFaceCanvas(block, block.pattern === 'grass_side' ? 'side' : 'top');
  const url = canvas.toDataURL('image/png');
  iconCache.set(id, url);
  return url;
}

// Lazy material cache so 800+ blocks initialize instantly with 0 lag!
export function createMaterialFactory(THREE) {
  const matCache = new Map();

  const makeTex = (block, face) => {
    const canvas = drawBlockFaceCanvas(block, face);
    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    get(id) {
      if (matCache.has(id)) return matCache.get(id);
      const b = getBlock(id);
      if (!b) return null;
      const baseOpts = {
        transparent: !!b.transparent,
        opacity: b.opacity ?? 1,
        alphaTest: b.cross || b.pattern === 'leaves' ? 0.35 : 0,
        side: b.cross ? THREE.DoubleSide : THREE.FrontSide,
        emissive: b.emissive ? new THREE.Color(b.emissive) : new THREE.Color(0x000000),
        emissiveIntensity: b.emissive ? (b.pattern === 'command_block' ? 0.45 : 0.7) : 0,
        depthWrite: !b.liquid,
      };

      let mat;
      if (b.top || b.bottom) {
        const sideMat = new THREE.MeshLambertMaterial({ map: makeTex(b, 'side'), ...baseOpts });
        const topMat = new THREE.MeshLambertMaterial({ map: makeTex(b, 'top'), ...baseOpts });
        const botMat = new THREE.MeshLambertMaterial({ map: makeTex(b, 'bottom'), ...baseOpts });
        mat = [sideMat, sideMat, topMat, botMat, sideMat, sideMat];
      } else {
        mat = new THREE.MeshLambertMaterial({ map: makeTex(b, 'side'), ...baseOpts });
      }
      matCache.set(id, mat);
      return mat;
    },
  };
}
