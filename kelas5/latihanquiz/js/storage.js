// LocalStorage State Management for Offline Splitscreen Game
window.GAME_STORAGE_KEY = "fashion_battle_tik_kelas5_v2";

window.createDefaultPlayer = function(defaultName, defaultModelId) {
  const isMale = defaultModelId.startsWith("m");
  const equipped = {
    hair:     { itemIdx: 0, colorIdx: isMale ? 1 : 16 },
    headwear: { itemIdx: 0, colorIdx: isMale ? 1 : 11 }, // Peci Hitam / Kerudung Segi Empat Pink Dusty
    eyewear:  { itemIdx: isMale ? 5 : 5, colorIdx: 2 },  // Default tanpa kacamata (bisa dipilih)
    earrings: { itemIdx: 0, colorIdx: isMale ? 0 : 2 },  // Sorban Rida' / Bros Mutiara
    necklace: { itemIdx: 0, colorIdx: 2 },
    top:      { itemIdx: 0, colorIdx: isMale ? 0 : 5 },  // Baju Koko Putih / Gamis Hijau Sage
    bottom:   { itemIdx: 0, colorIdx: isMale ? 6 : 18 }, // Sarung Biru Dongker / Rok Gamis Krem
    bracelet: { itemIdx: 0, colorIdx: 2 },
    bag:      { itemIdx: 0, colorIdx: isMale ? 4 : 17 },
    shoes:    { itemIdx: 0, colorIdx: 1 }
  };
  return {
    name: defaultName,
    modelId: defaultModelId,
    equipped: equipped,
    lostSlots: [],
    score: 0,
    correctCount: 0,
    wrongTotal: 0,
    finished: false,
    finishTimeMs: 0
  };
};

window.sanitizePlayerEquipped = function(player) {
  if (!player) return;
  const models = window.AVATAR_MODELS || [];
  const model = models.find(m => m.id === player.modelId) || models[0];
  const gender = model ? model.gender : (String(player.modelId || "").startsWith("m") ? "male" : "female");
  const slots = window.getAccessorySlots ? window.getAccessorySlots(gender) : [];
  const numCols = (window.CUSTOM_COLORS && window.CUSTOM_COLORS.length) ? window.CUSTOM_COLORS.length : 24;
  if (!player.equipped) player.equipped = {};
  slots.forEach(s => {
    const cur = player.equipped[s.slot] || { itemIdx: 0, colorIdx: 0 };
    cur.itemIdx = ((cur.itemIdx || 0) % s.items.length + s.items.length) % s.items.length;
    cur.colorIdx = ((cur.colorIdx || 0) % numCols + numCols) % numCols;
    player.equipped[s.slot] = cur;
  });
  // Ensure protected slots (top & bottom) are never in lostSlots
  if (Array.isArray(player.lostSlots)) {
    player.lostSlots = player.lostSlots.filter(sl => sl !== "top" && sl !== "bottom");
  } else {
    player.lostSlots = [];
  }
};

window.loadGameState = function() {
  try {
    const raw = localStorage.getItem(window.GAME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.p1 && parsed.p2) {
        window.sanitizePlayerEquipped(parsed.p1);
        window.sanitizePlayerEquipped(parsed.p2);
        return parsed;
      }
    }
  } catch (e) {}
  return {
    p1: window.createDefaultPlayer("", "f1"),
    p2: window.createDefaultPlayer("", "m1"),
    startedAt: Date.now()
  };
};

window.saveGameState = function(state) {
  try {
    localStorage.setItem(window.GAME_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
};

window.resetGameState = function() {
  const fresh = {
    p1: window.createDefaultPlayer("", "f1"),
    p2: window.createDefaultPlayer("", "m1"),
    startedAt: Date.now()
  };
  window.saveGameState(fresh);
  return fresh;
};
