// Ultra-Smooth Layered 3D-Shaded Avatar Renderer
// Studio-Baked 3D Bodies (boy.glb & girl.glb) + 4 Distinct Sculpted Faces (Alya, Nadia, Raka, Dimas) + Fitted Hijab & Accessories
window.renderCharacterSVG = function(playerState, expression = "happy") {
  const model = (window.AVATAR_MODELS || []).find(m => m.id === playerState.modelId) || window.AVATAR_MODELS[0];
  const isMale = model.gender === "male";
  const isSad = expression === "sad";
  const faceType = model.faceType || (isMale ? "jaw_sporty" : "oval_sweet");
  const eq = playerState.equipped || {};
  // Baju & Celana/Rok/Sarung DILINDUNGI agar tidak pernah hilang
  const lost = new Set((playerState.lostSlots || []).filter(s => s !== "top" && s !== "bottom"));
  const slots = window.getAccessorySlots(model.gender);
  const uid = "av_" + Math.random().toString(36).slice(2, 9);

  const getSlotItem = (slotName) => {
    const s = slots.find(x => x.slot === slotName);
    if (!s) return { shape: "none" };
    const idx = eq[slotName] ? (eq[slotName].itemIdx % s.items.length) : 0;
    return s.items[idx] || s.items[0];
  };
  const getC = (slotName) => {
    const idx = eq[slotName] ? (eq[slotName].colorIdx % window.CUSTOM_COLORS.length) : 0;
    return window.CUSTOM_COLORS[idx] || window.CUSTOM_COLORS[0];
  };

  const hairItem = lost.has("hair") ? { shape: "none" } : getSlotItem("hair");
  const headItem = lost.has("headwear") ? { shape: "none" } : getSlotItem("headwear");
  const eyeItem  = lost.has("eyewear") ? { shape: "none" } : getSlotItem("eyewear");
  const s4Item   = lost.has("earrings") ? { shape: "none" } : getSlotItem("earrings");
  const neckItem = lost.has("necklace") ? { shape: "none" } : getSlotItem("necklace");
  const topItem  = getSlotItem("top");
  const botItem  = getSlotItem("bottom");
  const bracItem = lost.has("bracelet") ? { shape: "none" } : getSlotItem("bracelet");
  const bagItem  = lost.has("bag") ? { shape: "none" } : getSlotItem("bag");
  const shoeItem = lost.has("shoes") ? { shape: "none" } : getSlotItem("shoes");

  const cHair = getC("hair"), cHead = getC("headwear"), cEye = getC("eyewear"),
        cS4 = getC("earrings"), cNeck = getC("necklace"), cTop = getC("top"),
        cBot = getC("bottom"), cBrac = getC("bracelet"), cBag = getC("bag"), cShoe = getC("shoes");

  const wearingHijab = !isMale && !!headItem.coversHair;

  // Choose matching skin-toned 3D body baked from boy.glb / girl.glb
  const spriteHref = (window.BAKED_AVATAR_SPRITES && window.BAKED_AVATAR_SPRITES[model.id])
    ? window.BAKED_AVATAR_SPRITES[model.id]
    : (isMale ? window.BAKED_AVATAR_SPRITES.m1 : window.BAKED_AVATAR_SPRITES.f1);

  // Anatomical coordinates
  const eyeY = 69;
  const chinY = faceType === "vshape_chic" ? 100 : (faceType === "jaw_sporty" ? 99 : 98);
  const neckY = 100;
  const shY = 113;
  const waY = 182;
  const wristL = isMale ? { x: 63, y: 188 } : { x: 65, y: 188 };
  const wristR = isMale ? { x: 177, y: 188 } : { x: 175, y: 188 };
  const handR  = isMale ? { x: 182, y: 199 } : { x: 180, y: 199 };

  // ========================================================
  // LAYER 1: BACK LAYER (Backpack, Back Hair, Back Hijab)
  // ========================================================
  let backLayer = "";
  if (bagItem.shape === "backpack" || bagItem.shape === "mini_pack") {
    const bw = bagItem.shape === "backpack" ? 76 : 62;
    const bh = bagItem.shape === "backpack" ? 86 : 68;
    backLayer += `
      <rect x="${120 - bw/2}" y="${shY + 8}" width="${bw}" height="${bh}" rx="18" fill="url(#${uid}_bag)" stroke="${cBag.dark}" stroke-width="2"/>
      <rect x="${120 - bw/2 + 8}" y="${shY + 20}" width="${bw - 16}" height="${bh * 0.42}" rx="10" fill="${cBag.dark}" opacity="0.35"/>`;
  }
  if (wearingHijab) {
    // Soft shadow silhouette behind shoulders for hijab
    const hBot = (headItem.shape === "hijab_syari" || headItem.shape === "hijab_niqab") ? 202 : 162;
    const hW = (headItem.shape === "hijab_syari" || headItem.shape === "hijab_niqab") ? 58 : 46;
    backLayer += `<path d="M92,48 C78,80 ${120 - hW},124 ${120 - hW + 5},${hBot} Q120,${hBot + 14} ${120 + hW - 5},${hBot} C${120 + hW},124 162,80 148,48 Z" fill="${cHead.dark}"/>`;
  } else if (!isMale && hairItem.shape !== "none") {
    if (hairItem.shape === "wavy") {
      backLayer += `<path d="M90,48 C72,88 70,140 80,182 Q120,194 160,182 C170,140 168,88 150,48 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.5"/>`;
    } else if (hairItem.shape === "softcurl") {
      backLayer += `
        <path d="M88,52 C70,86 72,135 84,168 Q120,178 156,168 C168,135 170,86 152,52 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.5"/>
        <circle cx="84" cy="148" r="12" fill="url(#${uid}_hair)"/><circle cx="156" cy="148" r="12" fill="url(#${uid}_hair)"/>`;
    } else if (hairItem.shape === "braids") {
      backLayer += `
        <path d="M92,62 C78,105 78,148 86,188 L98,188 C94,148 96,105 104,68 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>
        <path d="M148,62 C162,105 162,148 154,188 L142,188 C146,148 144,105 136,68 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>
        <circle cx="92" cy="186" r="5" fill="#ffd166"/><circle cx="148" cy="186" r="5" fill="#ffd166"/>`;
    } else if (hairItem.shape === "ponytail") {
      backLayer += `<path d="M140,48 C172,58 178,122 162,170 C150,152 148,102 136,74 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.5"/>`;
    } else if (hairItem.shape === "bun") {
      backLayer += `<circle cx="120" cy="27" r="16" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.5"/>`;
    } else if (hairItem.shape === "bob") {
      backLayer += `<path d="M90,50 C76,80 78,110 92,116 L148,116 C162,110 164,80 150,50 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.5"/>`;
    }
  } else if (isMale && hairItem.shape !== "none") {
    backLayer += `<path d="M92,66 C90,34 150,34 148,66 Z" fill="url(#${uid}_hair)"/>`;
  }

  // ========================================================
  // LAYER 3: SHOES
  // ========================================================
  let shoesLayer = "";
  if (shoeItem.shape !== "none") {
    const isBoot = shoeItem.shape === "boots";
    const shTop = isBoot ? 292 : 312;
    const shBot = 337;
    const lx1 = isMale ? 85 : 94, lx2 = isMale ? 115 : 117;
    const rx1 = isMale ? 125 : 123, rx2 = isMale ? 155 : 146;
    const soleColor = (shoeItem.shape === "sneakers" || shoeItem.shape === "sport") ? "#f8f9fa" : "#1f2029";
    shoesLayer = `
      <g>
        <path d="M${lx1 + 6},${shTop} L${lx2},${shTop} L${lx2},${shBot} L${lx1},${shBot} Q${lx1 - 2},${shBot - 12} ${lx1 + 6},${shTop} Z" fill="url(#${uid}_shoe)" stroke="${cShoe.dark}" stroke-width="1.5"/>
        <path d="M${rx1},${shTop} L${rx2 - 6},${shTop} Q${rx2 + 2},${shBot - 12} ${rx2},${shBot} L${rx1},${shBot} Z" fill="url(#${uid}_shoe)" stroke="${cShoe.dark}" stroke-width="1.5"/>
        <rect x="${lx1}" y="${shBot - 5}" width="${lx2 - lx1}" height="5" rx="2.5" fill="${soleColor}"/>
        <rect x="${rx1}" y="${shBot - 5}" width="${rx2 - rx1}" height="5" rx="2.5" fill="${soleColor}"/>
        ${shoeItem.shape === "flat" || shoeItem.shape === "maryjane" ? `
          <rect x="${lx1 + 6}" y="${shTop + 4}" width="${lx2 - lx1 - 8}" height="3.5" rx="1.5" fill="#ffd166"/>
          <rect x="${rx1 + 2}" y="${shTop + 4}" width="${rx2 - rx1 - 8}" height="3.5" rx="1.5" fill="#ffd166"/>` : ""}
        ${shoeItem.shape === "sandal_muslim" ? `
          <path d="M${lx1 + 3},${shTop + 10} Q${(lx1+lx2)/2},${shTop + 18} ${lx2 - 2},${shTop + 10}" stroke="#ffd166" stroke-width="3" fill="none"/>
          <path d="M${rx1 + 2},${shTop + 10} Q${(rx1+rx2)/2},${shTop + 18} ${rx2 - 3},${shTop + 10}" stroke="#ffd166" stroke-width="3" fill="none"/>` : ""}
      </g>`;
  }

  // ========================================================
  // LAYER 4: BOTTOMS (PROTECTED)
  // ========================================================
  let bottomLayer = "";
  const isJubah = isMale && topItem.shape === "jubah";
  const isFullGamis = !isMale && (topItem.shape === "gamis" || topItem.shape === "dress");

  if (!isJubah && !isFullGamis) {
    if (isMale) {
      if (botItem.shape === "sarung_plaid" || botItem.shape === "sarung_gold") {
        bottomLayer = `
          <g>
            <path d="M93,${waY - 4} L147,${waY - 4} L152,312 Q120,320 88,312 Z" fill="url(#${uid}_bot)" stroke="${cBot.dark}" stroke-width="1.6"/>
            <path d="M112,${waY} L110,315" stroke="${cBot.dark}" stroke-width="2" opacity="0.35"/>
            <path d="M128,${waY} L130,315" stroke="${cBot.light}" stroke-width="2" opacity="0.28"/>
            ${botItem.shape === "sarung_plaid" ? `
              <rect x="92" y="212" width="56" height="10" fill="${cBot.dark}" opacity="0.35"/>
              <rect x="91" y="246" width="58" height="10" fill="${cBot.light}" opacity="0.32"/>
              <rect x="89" y="282" width="62" height="12" fill="${cBot.dark}" opacity="0.4"/>
              <rect x="115" y="${waY}" width="10" height="133" fill="${cBot.light}" opacity="0.22"/>` : `
              <path d="M89,294 Q120,301 151,294 L152,306 Q120,313 88,306 Z" fill="#ffd166" opacity="0.88"/>
              <path d="M90,287 Q120,293 150,287" stroke="#ffd166" stroke-width="2" fill="none"/>`}
            <rect x="92" y="${waY - 6}" width="56" height="11" rx="4" fill="${cBot.dark}" opacity="0.65"/>
          </g>`;
      } else {
        const hemY = botItem.shape === "sirwal" ? 296 : 316;
        const wLeg = botItem.shape === "sirwal" || botItem.shape === "cargo" ? 26 : 22;
        bottomLayer = `
          <g>
            <path d="M94,${waY - 4} L146,${waY - 4} L${122 + wLeg},${hemY} L123,${hemY} L120,224 L117,${hemY} L${118 - wLeg},${hemY} Z" fill="url(#${uid}_bot)" stroke="${cBot.dark}" stroke-width="1.6"/>
            <line x1="120" y1="${waY}" x2="120" y2="224" stroke="${cBot.dark}" stroke-width="1.5" opacity="0.5"/>
            ${botItem.shape === "cargo" ? `
              <rect x="94" y="238" width="14" height="18" rx="3" fill="${cBot.dark}" opacity="0.45"/>
              <rect x="132" y="238" width="14" height="18" rx="3" fill="${cBot.dark}" opacity="0.45"/>` : ""}
          </g>`;
      }
    } else {
      if (botItem.shape === "culotte" || botItem.shape === "palazzo") {
        bottomLayer = `
          <g>
            <path d="M94,${waY - 4} L146,${waY - 4} L156,316 L123,316 L120,222 L117,316 L84,316 Z" fill="url(#${uid}_bot)" stroke="${cBot.dark}" stroke-width="1.6"/>
            <line x1="104" y1="${waY + 6}" x2="98" y2="314" stroke="${cBot.dark}" stroke-width="1.2" opacity="0.3"/>
            <line x1="136" y1="${waY + 6}" x2="142" y2="314" stroke="${cBot.dark}" stroke-width="1.2" opacity="0.3"/>
          </g>`;
      } else {
        const flare = botItem.shape === "skirt_tulle" ? 56 : 46;
        bottomLayer = `
          <g>
            <path d="M94,${waY - 4} L146,${waY - 4} L${120 + flare},314 Q120,324 ${120 - flare},314 Z" fill="url(#${uid}_bot)" stroke="${cBot.dark}" stroke-width="1.6"/>
            ${botItem.shape === "skirt_pleat" ? `
              <line x1="102" y1="${waY}" x2="88" y2="314" stroke="${cBot.dark}" stroke-width="1.3" opacity="0.4"/>
              <line x1="111" y1="${waY}" x2="105" y2="317" stroke="${cBot.dark}" stroke-width="1.3" opacity="0.4"/>
              <line x1="120" y1="${waY}" x2="120" y2="319" stroke="${cBot.dark}" stroke-width="1.3" opacity="0.4"/>
              <line x1="129" y1="${waY}" x2="135" y2="317" stroke="${cBot.dark}" stroke-width="1.3" opacity="0.4"/>
              <line x1="138" y1="${waY}" x2="152" y2="314" stroke="${cBot.dark}" stroke-width="1.3" opacity="0.4"/>` : ""}
            ${botItem.shape === "skirt_batik" ? `
              <path d="M${120 - flare + 3},294 Q120,303 ${120 + flare - 3},294 L${120 + flare},310 Q120,320 ${120 - flare},310 Z" fill="#ffd166" opacity="0.72"/>` : ""}
            ${botItem.shape === "skirt_tulle" ? `
              <path d="M96,${waY + 2} L144,${waY + 2} L${120 + flare - 8},302 Q120,312 ${120 - flare + 8},302 Z" fill="${cBot.light}" opacity="0.28"/>` : ""}
          </g>`;
      }
    }
  }

  // ========================================================
  // LAYER 5: TOPS (PROTECTED)
  // ========================================================
  let topLayer = "";
  if (isMale) {
    const longSleeve = (topItem.shape === "jubah" || topItem.shape === "hoodie" || topItem.shape === "varsity" || topItem.shape === "shirt");
    const slEndL = longSleeve ? { x: 64, y: 186 } : { x: 74, y: 158 };
    const slEndR = longSleeve ? { x: 176, y: 186 } : { x: 166, y: 158 };
    const sleeveCol = topItem.shape === "varsity" ? "#f8f9fa" : `url(#${uid}_top)`;

    const sleevesSVG = `
      <path d="M90,${shY + 2} L${slEndL.x - 5},${slEndL.y} L${slEndL.x + 12},${slEndL.y + 4} L98,${shY + 28} Z" fill="${sleeveCol}" stroke="${cTop.dark}" stroke-width="1.4"/>
      <path d="M150,${shY + 2} L${slEndR.x + 5},${slEndR.y} L${slEndR.x - 12},${slEndR.y + 4} L142,${shY + 28} Z" fill="${sleeveCol}" stroke="${cTop.dark}" stroke-width="1.4"/>`;

    if (isJubah) {
      topLayer = `
        <g>
          ${sleevesSVG}
          <path d="M88,${shY} Q120,${shY - 6} 152,${shY} L158,314 Q120,322 82,314 Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.6"/>
          <rect x="109" y="${neckY + 4}" width="22" height="12" rx="4" fill="${cTop.light}" stroke="${cTop.dark}" stroke-width="1.2"/>
          <rect x="115" y="${shY + 2}" width="10" height="58" rx="3" fill="${cTop.light}" stroke="#ffd166" stroke-width="1.5"/>
          <circle cx="120" cy="${shY + 18}" r="2" fill="#ffd166"/><circle cx="120" cy="${shY + 34}" r="2" fill="#ffd166"/><circle cx="120" cy="${shY + 50}" r="2" fill="#ffd166"/>
        </g>`;
    } else {
      const hemY = topItem.shape === "koko" ? waY + 14 : waY + 4;
      topLayer = `
        <g>
          ${sleevesSVG}
          <path d="M88,${shY} Q120,${shY - 6} 152,${shY} L148,${hemY} Q120,${hemY + 5} 92,${hemY} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.6"/>
          ${topItem.shape === "koko" ? `
            <rect x="109" y="${neckY + 4}" width="22" height="11" rx="4" fill="${cTop.light}" stroke="${cTop.dark}" stroke-width="1.2"/>
            <rect x="114" y="${shY + 2}" width="12" height="56" rx="3" fill="${cTop.light}" stroke="#ffd166" stroke-width="1.5"/>
            <path d="M114,${shY + 14} L126,${shY + 14} M114,${shY + 28} L126,${shY + 28} M114,${shY + 42} L126,${shY + 42}" stroke="#ffd166" stroke-width="1.4"/>` : ""}
          ${topItem.shape === "batik" ? `
            <path d="M108,${shY + 2} L132,${shY + 2} L132,${hemY} L108,${hemY} Z" fill="${cTop.dark}" opacity="0.32"/>
            <path d="M120,${shY + 10} L126,${shY + 20} L120,${shY + 30} L114,${shY + 20} Z M120,${shY + 36} L126,${shY + 46} L120,${shY + 56} L114,${shY + 46} Z" fill="#ffd166" opacity="0.85"/>` : ""}
          ${topItem.shape === "varsity" ? `
            <line x1="120" y1="${shY + 2}" x2="120" y2="${hemY}" stroke="#ffffff" stroke-width="2.5"/>
            <rect x="92" y="${hemY - 7}" width="56" height="7" fill="${cTop.dark}"/>
            <circle cx="104" cy="${shY + 24}" r="6" fill="#ffd166"/>` : ""}
          ${topItem.shape === "hoodie" ? `
            <path d="M102,${shY + 44} L138,${shY + 44} L142,${hemY - 6} L98,${hemY - 6} Z" fill="${cTop.dark}" opacity="0.4"/>
            <line x1="113" y1="${shY + 6}" x2="111" y2="${shY + 28}" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <line x1="127" y1="${shY + 6}" x2="129" y2="${shY + 28}" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>` : ""}
          ${topItem.shape === "shirt" ? `
            <polygon points="107,${shY - 1} 120,${shY + 14} 112,${shY + 16}" fill="${cTop.light}" stroke="${cTop.dark}" stroke-width="1"/>
            <polygon points="133,${shY - 1} 120,${shY + 14} 128,${shY + 16}" fill="${cTop.light}" stroke="${cTop.dark}" stroke-width="1"/>
            <line x1="120" y1="${shY + 14}" x2="120" y2="${hemY}" stroke="${cTop.dark}" stroke-width="1.2" opacity="0.6"/>` : ""}
        </g>`;
    }
  } else {
    const sleevesF = `
      <path d="M92,${shY + 2} L64,186 L78,190 L100,${shY + 28} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.4"/>
      <path d="M148,${shY + 2} L176,186 L162,190 L140,${shY + 28} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.4"/>`;

    if (isFullGamis) {
      const flare = topItem.shape === "dress" ? 58 : 48;
      topLayer = `
        <g>
          ${sleevesF}
          <path d="M90,${shY} Q120,${shY - 6} 150,${shY} L145,${waY} L${120 + flare},315 Q120,326 ${120 - flare},315 L95,${waY} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.6"/>
          <rect x="94" y="${waY - 4}" width="52" height="8" rx="4" fill="#ffd166" stroke="${cTop.dark}" stroke-width="1"/>
          <circle cx="120" cy="${waY}" r="4.5" fill="#ffffff" stroke="#ffd166" stroke-width="1.5"/>
          <path d="M108,${waY + 8} L96,315 M132,${waY + 8} L144,315" stroke="${cTop.dark}" stroke-width="1.5" opacity="0.28"/>
        </g>`;
    } else if (topItem.shape === "tunic") {
      topLayer = `
        <g>
          ${sleevesF}
          <path d="M90,${shY} Q120,${shY - 6} 150,${shY} L146,${waY} L156,232 Q120,240 84,232 L94,${waY} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.6"/>
          <rect x="93" y="${waY - 4}" width="54" height="7" rx="3.5" fill="#ffd166" opacity="0.9"/>
        </g>`;
    } else {
      topLayer = `
        <g>
          ${sleevesF}
          <path d="M90,${shY} Q120,${shY - 6} 150,${shY} L146,${waY + 8} Q120,${waY + 14} 94,${waY + 8} Z" fill="url(#${uid}_top)" stroke="${cTop.dark}" stroke-width="1.6"/>
          ${topItem.shape === "kebaya" ? `<path d="M108,${shY + 4} L120,${waY + 6} L132,${shY + 4}" fill="none" stroke="#ffd166" stroke-width="2.5"/>` : ""}
          ${topItem.shape === "cardigan" ? `<rect x="112" y="${shY + 2}" width="16" height="${waY - shY + 6}" fill="#f8f9fa" opacity="0.88"/>` : ""}
        </g>`;
    }
  }

  // ========================================================
  // LAYER 6: CHEST ACCESSORIES (SORBAN RIDA', DASI, KALUNG, TASBIH, BROS DADA)
  // ========================================================
  let chestAccLayer = "";
  if (isMale && s4Item.shape !== "none") {
    if (s4Item.shape === "rida" || s4Item.shape === "batik_scarf") {
      chestAccLayer += `
        <path d="M132,${shY - 4} Q142,${shY - 8} 150,${shY + 2} L152,${waY + 18} L134,${waY + 18} Z" fill="url(#${uid}_s4)" stroke="${cS4.dark}" stroke-width="1.4"/>
        <rect x="134" y="${waY + 8}" width="18" height="5" fill="#ffd166"/>
        <line x1="137" y1="${waY + 18}" x2="137" y2="${waY + 24}" stroke="#ffd166" stroke-width="1.5"/>
        <line x1="143" y1="${waY + 18}" x2="143" y2="${waY + 24}" stroke="#ffd166" stroke-width="1.5"/>
        <line x1="149" y1="${waY + 18}" x2="149" y2="${waY + 24}" stroke="#ffd166" stroke-width="1.5"/>`;
    } else if (s4Item.shape === "scarf") {
      chestAccLayer += `
        <path d="M102,${shY - 2} Q120,${shY + 12} 138,${shY - 2} L140,${shY + 12} Q120,${shY + 24} 100,${shY + 12} Z" fill="url(#${uid}_s4)" stroke="${cS4.dark}" stroke-width="1.3"/>
        <path d="M104,${shY + 12} L118,${shY + 14} L116,${shY + 52} L102,${shY + 50} Z" fill="url(#${uid}_s4)" stroke="${cS4.dark}" stroke-width="1.2"/>`;
    } else if (s4Item.shape === "tie") {
      chestAccLayer += `
        <polygon points="116,${shY + 2} 124,${shY + 2} 122,${shY + 11} 118,${shY + 11}" fill="${cS4.dark}"/>
        <polygon points="118,${shY + 11} 122,${shY + 11} 125,${waY - 12} 120,${waY - 4} 115,${waY - 12}" fill="url(#${uid}_s4)" stroke="${cS4.dark}" stroke-width="1"/>`;
    } else if (s4Item.shape === "bowtie") {
      chestAccLayer += `
        <polygon points="120,${shY + 6} 108,${shY} 108,${shY + 12}" fill="${cS4.hex}" stroke="${cS4.dark}" stroke-width="1"/>
        <polygon points="120,${shY + 6} 132,${shY} 132,${shY + 12}" fill="${cS4.hex}" stroke="${cS4.dark}" stroke-width="1"/>
        <circle cx="120" cy="${shY + 6}" r="3.5" fill="${cS4.light}"/>`;
    }
  }

  if (neckItem.shape !== "none") {
    if (neckItem.shape === "chest_brooch" || neckItem.shape === "pin") {
      chestAccLayer += `
        <circle cx="136" cy="${shY + 22}" r="6.5" fill="#ffd166" stroke="${cNeck.dark}" stroke-width="1.3"/>
        <circle cx="136" cy="${shY + 22}" r="3.5" fill="${cNeck.hex}"/>`;
    } else {
      chestAccLayer += `<path d="M104,${shY + 2} Q120,${shY + 26} 136,${shY + 2}" fill="none" stroke="${cNeck.hex}" stroke-width="3.2" stroke-linecap="round"/>`;
      if (neckItem.shape === "medal") {
        chestAccLayer += `<circle cx="120" cy="${shY + 22}" r="7" fill="#ffd166" stroke="#b57d00" stroke-width="1.5"/><text x="120" y="${shY + 25}" text-anchor="middle" font-size="8" font-weight="900" fill="#5c3600">★</text>`;
      } else if (neckItem.shape === "heart_pend") {
        chestAccLayer += `<path d="M120,${shY + 27} C113,${shY + 21} 114,${shY + 15} 120,${shY + 19} C126,${shY + 15} 127,${shY + 21} 120,${shY + 27} Z" fill="${cNeck.light}" stroke="${cNeck.dark}" stroke-width="1.2"/>`;
      } else if (neckItem.shape === "tasbih_neck" || neckItem.shape === "pearl_neck") {
        for (let i = -3; i <= 3; i++) {
          const bx = 120 + i * 5;
          const by = shY + 17 - (i * i) * 1.1;
          chestAccLayer += `<circle cx="${bx}" cy="${by}" r="2.6" fill="${i === 0 ? '#ffd166' : cNeck.light}" stroke="${cNeck.dark}" stroke-width="0.7"/>`;
        }
      } else if (neckItem.shape === "flower_neck") {
        chestAccLayer += `<circle cx="120" cy="${shY + 19}" r="5" fill="${cNeck.light}" stroke="${cNeck.dark}" stroke-width="1"/><circle cx="120" cy="${shY + 19}" r="2.2" fill="#ffd166"/>`;
      }
    }
  }

  // ========================================================
  // LAYER 7: BRACELETS & HAND PROPS
  // ========================================================
  let bracLayer = "";
  if (bracItem.shape !== "none") {
    bracLayer += `<rect x="${wristL.x - 6}" y="${wristL.y - 4}" width="14" height="7" rx="3.5" fill="${cBrac.hex}" stroke="#ffffff" stroke-width="1" transform="rotate(14 ${wristL.x} ${wristL.y})"/>`;
    if (bracItem.shape.startsWith("watch")) {
      bracLayer += `<circle cx="${wristL.x + 1}" cy="${wristL.y}" r="4.5" fill="#ffd166" stroke="${cBrac.dark}" stroke-width="1.2"/><circle cx="${wristL.x + 1}" cy="${wristL.y}" r="2.6" fill="#ffffff"/>`;
    } else {
      bracLayer += `<rect x="${wristR.x - 8}" y="${wristR.y - 4}" width="14" height="7" rx="3.5" fill="${cBrac.hex}" stroke="#ffffff" stroke-width="1" transform="rotate(-14 ${wristR.x} ${wristR.y})"/>`;
    }
  }

  let bagLayer = "";
  if (bagItem.shape !== "none" && bagItem.shape !== "backpack" && bagItem.shape !== "mini_pack") {
    const hx = handR.x, hy = handR.y;
    if (bagItem.shape === "sajadah") {
      bagLayer = `
        <g transform="translate(${hx - 2}, ${hy - 18}) rotate(-10)">
          <rect x="0" y="0" width="18" height="48" rx="8" fill="url(#${uid}_bag)" stroke="${cBag.dark}" stroke-width="1.6"/>
          <rect x="0" y="16" width="18" height="14" fill="#ffd166" opacity="0.9"/>
          <ellipse cx="9" cy="4" rx="8" ry="3.5" fill="${cBag.light}" stroke="${cBag.dark}" stroke-width="1"/>
        </g>`;
    } else if (bagItem.shape === "book" || bagItem.shape === "laptop") {
      bagLayer = `
        <g transform="translate(${hx - 6}, ${hy - 16}) rotate(-8)">
          <rect x="0" y="0" width="26" height="32" rx="4" fill="url(#${uid}_bag)" stroke="${cBag.dark}" stroke-width="1.6"/>
          <rect x="4" y="4" width="18" height="24" rx="2" fill="none" stroke="#ffd166" stroke-width="1.4"/>
          <text x="13" y="19" text-anchor="middle" font-size="8" font-weight="900" fill="#ffd166">${bagItem.shape === "laptop" ? "TIK" : "★"}</text>
        </g>`;
    } else if (bagItem.shape === "wand") {
      bagLayer = `
        <g>
          <line x1="${hx + 2}" y1="${hy + 12}" x2="${hx + 16}" y2="${hy - 48}" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="${hx + 16},${hy - 64} ${hx + 20},${hy - 53} ${hx + 31},${hy - 53} ${hx + 22},${hy - 46} ${hx + 25},${hy - 35} ${hx + 16},${hy - 42} ${hx + 7},${hy - 35} ${hx + 10},${hy - 46} ${hx + 1},${hy - 53} ${hx + 12},${hy - 53}" fill="${cBag.hex}" stroke="#ffffff" stroke-width="1.2"/>
        </g>`;
    } else {
      bagLayer = `
        <g transform="translate(${hx - 8}, ${hy + 2})">
          <path d="M6,4 Q15,-12 24,4" fill="none" stroke="#ffd166" stroke-width="2.5"/>
          <rect x="0" y="4" width="30" height="24" rx="6" fill="url(#${uid}_bag)" stroke="${cBag.dark}" stroke-width="1.6"/>
          <rect x="11" y="11" width="8" height="5" rx="2" fill="#ffd166"/>
        </g>`;
    }
  }

  // ========================================================
  // LAYER 8: 4 DISTINCT 3D-SCULPTED HEADS & FACIAL STRUCTURES (Alya, Nadia, Raka, Dimas)
  // ========================================================
  // Face silhouette path customized per character!
  let facePath = "";
  let earRx = 4.2, earRy = 6.5, earX = 24;
  if (faceType === "oval_sweet") {
    // ALYA: Wajah oval lembut & pipi manis berisi
    facePath = "M120,40 C99,40 94,55 96,73 C98,89 108,98 120,98 C132,98 142,89 144,73 C146,55 141,40 120,40 Z";
    earX = 24;
  } else if (faceType === "vshape_chic") {
    // NADIA: Wajah lebih tirus & dagu V-shape anggun
    facePath = "M120,39 C101,39 97,54 99,71 C101,85 111,98 120,100 C129,98 139,85 141,71 C143,54 139,39 120,39 Z";
    earX = 22;
  } else if (faceType === "jaw_sporty") {
    // RAKA: Rahang tegas / persegi-oval sportif
    facePath = "M120,38 C98,38 95,53 96,72 C97,84 103,94 112,98 Q120,100 128,98 C137,94 143,84 144,72 C145,53 142,38 120,38 Z";
    earX = 24.5;
  } else {
    // DIMAS: Wajah bulat-oval ramah & pipi penuh ceria
    facePath = "M120,40 C96,40 93,56 95,74 C97,90 107,98 120,98 C133,98 143,90 145,74 C147,56 144,40 120,40 Z";
    earX = 25;
  }

  // Eyes, Brows, Nose, Mouth customized per character!
  let eyesSVG = "", browsSVG = "", noseSVG = "", mouthSVG = "", cheekSVG = "";

  if (faceType === "oval_sweet") {
    // ALYA: Mata bulat besar cokelat madu + bulu mata lembut + pipi merona hangat
    eyesSVG = `
      <ellipse cx="109" cy="${eyeY}" rx="5.8" ry="6.4" fill="#ffffff"/>
      <ellipse cx="131" cy="${eyeY}" rx="5.8" ry="6.4" fill="#ffffff"/>
      <circle cx="109.5" cy="${eyeY + 0.5}" r="4.1" fill="${model.eyeColor}"/>
      <circle cx="130.5" cy="${eyeY + 0.5}" r="4.1" fill="${model.eyeColor}"/>
      <circle cx="109.5" cy="${eyeY + 0.8}" r="2.1" fill="#100a08"/>
      <circle cx="130.5" cy="${eyeY + 0.8}" r="2.1" fill="#100a08"/>
      <circle cx="107.8" cy="${eyeY - 1.8}" r="1.6" fill="#ffffff"/>
      <circle cx="128.8" cy="${eyeY - 1.8}" r="1.6" fill="#ffffff"/>
      <circle cx="111.2" cy="${eyeY + 2.2}" r="0.9" fill="#ffffff" opacity="0.8"/>
      <circle cx="132.2" cy="${eyeY + 2.2}" r="0.9" fill="#ffffff" opacity="0.8"/>
      <path d="M102.5,${eyeY - 3.8} Q109,${eyeY - 8.2} 115,${eyeY - 3.5}" stroke="#1f120b" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M125,${eyeY - 3.5} Q131,${eyeY - 8.2} 137.5,${eyeY - 3.8}" stroke="#1f120b" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    browsSVG = isSad
      ? `<path d="M103,60 Q109,56 115,61" stroke="${model.browColor}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
         <path d="M125,61 Q131,56 137,60" stroke="${model.browColor}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`
      : `<path d="M103,58.5 Q109,55 115,58" stroke="${model.browColor}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
         <path d="M125,58 Q131,55 137,58.5" stroke="${model.browColor}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
    noseSVG = `<path d="M119,77 Q120,79 121.5,77.5" stroke="${model.skinShadow}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    mouthSVG = isSad
      ? `<path d="M113,89 Q120,83 127,89" stroke="${model.lipColor}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`
      : `<path d="M112,84.5 Q120,92 128,84.5" stroke="${model.lipColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    cheekSVG = `<ellipse cx="103" cy="78" rx="5" ry="2.8" fill="${model.blushColor}" opacity="0.42"/><ellipse cx="137" cy="78" rx="5" ry="2.8" fill="${model.blushColor}" opacity="0.42"/>`;
  } else if (faceType === "vshape_chic") {
    // NADIA: Mata almond anggun biru-safir + eyeliner tajam + tahi lalat manis + alis ramping
    eyesSVG = `
      <path d="M102.5,${eyeY} Q109,${eyeY - 6} 115.5,${eyeY + 0.5} Q109,${eyeY + 5} 102.5,${eyeY} Z" fill="#ffffff"/>
      <path d="M124.5,${eyeY + 0.5} Q131,${eyeY - 6} 137.5,${eyeY} Q131,${eyeY + 5} 124.5,${eyeY + 0.5} Z" fill="#ffffff"/>
      <circle cx="109.5" cy="${eyeY}" r="3.6" fill="${model.eyeColor}"/>
      <circle cx="130.5" cy="${eyeY}" r="3.6" fill="${model.eyeColor}"/>
      <circle cx="109.5" cy="${eyeY + 0.2}" r="1.8" fill="#0d1321"/>
      <circle cx="130.5" cy="${eyeY + 0.2}" r="1.8" fill="#0d1321"/>
      <circle cx="108" cy="${eyeY - 1.5}" r="1.4" fill="#ffffff"/>
      <circle cx="129" cy="${eyeY - 1.5}" r="1.4" fill="#ffffff"/>
      <path d="M101,${eyeY - 2.5} Q109,${eyeY - 7} 116,${eyeY - 1}" stroke="#160f1a" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      <path d="M124,${eyeY - 1} Q131,${eyeY - 7} 139,${eyeY - 2.5}" stroke="#160f1a" stroke-width="2.1" fill="none" stroke-linecap="round"/>
      <circle cx="134.5" cy="77.5" r="1.05" fill="#5c3a2a" opacity="0.75"/>`;
    browsSVG = isSad
      ? `<path d="M103,60.5 Q109,57 115,61.5" stroke="${model.browColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
         <path d="M125,61.5 Q131,57 137,60.5" stroke="${model.browColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
      : `<path d="M102.5,58 Q109,54.5 115.5,58.5" stroke="${model.browColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
         <path d="M124.5,58.5 Q131,54.5 137.5,58" stroke="${model.browColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    noseSVG = `<path d="M120,73 L119,78.5 Q120,79.5 121.2,78.5" stroke="${model.skinShadow}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    mouthSVG = isSad
      ? `<path d="M114,90 Q120,85 126,90" stroke="${model.lipColor}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      : `<path d="M113.5,86 Q120,90.5 126.5,86" stroke="${model.lipColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <path d="M116,86 Q120,84.2 124,86" stroke="${model.lipColor}" stroke-width="1.2" fill="none"/>`;
    cheekSVG = `<ellipse cx="104" cy="78.5" rx="4.5" ry="2.2" fill="${model.blushColor}" opacity="0.32"/><ellipse cx="136" cy="78.5" rx="4.5" ry="2.2" fill="${model.blushColor}" opacity="0.32"/>`;
  } else if (faceType === "jaw_sporty") {
    // RAKA: Mata tajam sportif + alis tebal tegas + senyum percaya diri
    eyesSVG = `
      <rect x="103.5" y="${eyeY - 4.2}" width="11.5" height="8.2" rx="4" fill="#ffffff"/>
      <rect x="125" y="${eyeY - 4.2}" width="11.5" height="8.2" rx="4" fill="#ffffff"/>
      <circle cx="109.5" cy="${eyeY}" r="3.4" fill="${model.eyeColor}"/>
      <circle cx="130.5" cy="${eyeY}" r="3.4" fill="${model.eyeColor}"/>
      <circle cx="109.5" cy="${eyeY}" r="1.7" fill="#080605"/>
      <circle cx="130.5" cy="${eyeY}" r="1.7" fill="#080605"/>
      <circle cx="108.2" cy="${eyeY - 1.4}" r="1.3" fill="#ffffff"/>
      <circle cx="129.2" cy="${eyeY - 1.4}" r="1.3" fill="#ffffff"/>
      <path d="M103,${eyeY - 4.2} L115.5,${eyeY - 3.2}" stroke="#1a110b" stroke-width="2" stroke-linecap="round"/>
      <path d="M124.5,${eyeY - 3.2} L137,${eyeY - 4.2}" stroke="#1a110b" stroke-width="2" stroke-linecap="round"/>`;
    browsSVG = isSad
      ? `<path d="M102.5,60.5 L115.5,62" stroke="${model.browColor}" stroke-width="3" stroke-linecap="round"/>
         <path d="M124.5,62 L137.5,60.5" stroke="${model.browColor}" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M102,58.5 L115.5,60.2" stroke="${model.browColor}" stroke-width="3.2" stroke-linecap="round"/>
         <path d="M124.5,60.2 L138,58.5" stroke="${model.browColor}" stroke-width="3.2" stroke-linecap="round"/>`;
    noseSVG = `<path d="M120,71 L120,78.5 L118.2,79.5" stroke="${model.skinShadow}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    mouthSVG = isSad
      ? `<path d="M113,89 Q120,84 127,89" stroke="${model.lipColor}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`
      : `<path d="M113,86.5 Q121,90.5 129,84.5" stroke="${model.lipColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    cheekSVG = "";
  } else {
    // DIMAS: Mata bulat cerah hijau-hazel + alis melengkung ramah + senyum lebar ceria
    eyesSVG = `
      <ellipse cx="109" cy="${eyeY}" rx="5.5" ry="5.8" fill="#ffffff"/>
      <ellipse cx="131" cy="${eyeY}" rx="5.5" ry="5.8" fill="#ffffff"/>
      <circle cx="109.2" cy="${eyeY + 0.3}" r="3.8" fill="${model.eyeColor}"/>
      <circle cx="130.8" cy="${eyeY + 0.3}" r="3.8" fill="${model.eyeColor}"/>
      <circle cx="109.2" cy="${eyeY + 0.5}" r="1.9" fill="#0d1410"/>
      <circle cx="130.8" cy="${eyeY + 0.5}" r="1.9" fill="#0d1410"/>
      <circle cx="107.6" cy="${eyeY - 1.6}" r="1.6" fill="#ffffff"/>
      <circle cx="129.2" cy="${eyeY - 1.6}" r="1.6" fill="#ffffff"/>`;
    browsSVG = isSad
      ? `<path d="M103,60 Q109,56 115,61" stroke="${model.browColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <path d="M125,61 Q131,56 137,60" stroke="${model.browColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M102.5,58 Q109,54.5 115.5,57.5" stroke="${model.browColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
         <path d="M124.5,57.5 Q131,54.5 137.5,58" stroke="${model.browColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    noseSVG = `<path d="M118.5,77.5 Q120,79.5 121.5,77.5" stroke="${model.skinShadow}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    mouthSVG = isSad
      ? `<path d="M113,89 Q120,83 127,89" stroke="${model.lipColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M111,83.5 Q120,93.5 129,83.5 Z" fill="#ffffff" stroke="${model.lipColor}" stroke-width="1.8" stroke-linejoin="round"/>`;
    cheekSVG = `<ellipse cx="102" cy="78" rx="4.5" ry="2.6" fill="${model.blushColor}" opacity="0.34"/><ellipse cx="138" cy="78" rx="4.5" ry="2.6" fill="${model.blushColor}" opacity="0.34"/>`;
  }

  const tearsSVG = isSad ? `
    <path d="M109,${eyeY + 6} C106,${eyeY + 12} 105,${eyeY + 17} 109,${eyeY + 19} C113,${eyeY + 17} 112,${eyeY + 12} 109,${eyeY + 6} Z" fill="#4cc9f0" opacity="0.92"/>
    <path d="M131,${eyeY + 6} C128,${eyeY + 12} 127,${eyeY + 17} 131,${eyeY + 19} C135,${eyeY + 17} 134,${eyeY + 12} 131,${eyeY + 6} Z" fill="#4cc9f0" opacity="0.92"/>` : "";

  const sparklesSVG = !isSad ? `
    <g fill="#ffe066" opacity="0.88">
      <path d="M44,68 L47,75 L54,78 L47,81 L44,88 L41,81 L34,78 L41,75 Z"/>
      <path d="M196,86 L198,91 L203,93 L198,95 L196,100 L194,95 L189,93 L194,91 Z"/>
      <path d="M188,168 L190,172 L194,174 L190,176 L188,180 L186,176 L182,174 L186,172 Z"/>
    </g>` : "";

  const headBaseSVG = `
    <g>
      <!-- Leher menyatu halus dengan bahu -->
      <rect x="112" y="94" width="16" height="22" rx="7" fill="url(#${uid}_skin)"/>
      <ellipse cx="120" cy="99" rx="9" ry="4" fill="${model.skinShadow}" opacity="0.35"/>
      <!-- Telinga (disembunyikan jika berhijab) -->
      ${!wearingHijab ? `
        <ellipse cx="${120 - earX}" cy="${eyeY + 4}" rx="${earRx}" ry="${earRy}" fill="url(#${uid}_skin)" stroke="${model.skinShadow}" stroke-width="1"/>
        <ellipse cx="${120 + earX}" cy="${eyeY + 4}" rx="${earRx}" ry="${earRy}" fill="url(#${uid}_skin)" stroke="${model.skinShadow}" stroke-width="1"/>` : ""}
      <!-- Struktur Wajah 3D-Shaded -->
      <path d="${facePath}" fill="url(#${uid}_skin)" stroke="${model.skinShadow}" stroke-width="1.1"/>
      ${cheekSVG}
      ${eyesSVG}
      ${browsSVG}
      ${noseSVG}
      ${mouthSVG}
      ${tearsSVG}
    </g>`;

  // ========================================================
  // LAYER 9: FRONT HAIR (LAKI-LAKI 6 MODEL / PEREMPUAN NON-HIJAB)
  // ========================================================
  let frontHairLayer = "";
  if (!wearingHijab && hairItem.shape !== "none") {
    if (isMale) {
      if (hairItem.shape === "pompadour") {
        frontHairLayer = `<path d="M94,63 C90,34 114,22 142,32 C150,38 148,54 145,63 C136,48 110,46 94,63 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.3"/>`;
      } else if (hairItem.shape === "taper") {
        frontHairLayer = `<path d="M96,60 C97,36 143,36 144,60 C134,48 106,48 96,60 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>`;
      } else if (hairItem.shape === "undercut") {
        frontHairLayer = `<path d="M96,58 C95,32 145,30 144,58 L134,47 L124,52 L114,46 L104,52 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>`;
      } else if (hairItem.shape === "buzz") {
        frontHairLayer = `<path d="M96,58 C98,37 142,37 144,58 Q120,49 96,58 Z" fill="url(#${uid}_hair)" opacity="0.92"/>`;
      } else if (hairItem.shape === "curly") {
        frontHairLayer = `
          <circle cx="102" cy="46" r="10" fill="url(#${uid}_hair)"/><circle cx="114" cy="41" r="11" fill="url(#${uid}_hair)"/>
          <circle cx="126" cy="41" r="11" fill="url(#${uid}_hair)"/><circle cx="138" cy="46" r="10" fill="url(#${uid}_hair)"/>`;
      } else {
        // sidepart
        frontHairLayer = `<path d="M95,62 C95,35 145,35 145,62 C137,48 122,46 112,53 C106,50 100,54 95,62 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>`;
      }
    } else {
      // Poni perempuan halus sesuai bentuk wajah
      if (hairItem.shape === "bob") {
        frontHairLayer = `<path d="M94,63 C95,35 145,35 146,63 L137,54 L126,56 L114,56 L103,54 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>`;
      } else {
        frontHairLayer = `<path d="M94,64 C95,35 145,35 146,64 C135,49 125,49 120,54 C115,49 105,49 94,64 Z" fill="url(#${uid}_hair)" stroke="${cHair.dark}" stroke-width="1.2"/>`;
      }
    }
  }

  // ========================================================
  // LAYER 10: ANATOMICALLY-FITTED KERUDUNG / HIJAB MUSLIMAH!
  // Mengikuti struktur kepala, dahi (di atas alis), pipi, & dagu Alya vs Nadia secara presisi!
  // ========================================================
  let hijabLayer = "";
  if (wearingHijab) {
    const isSyari = headItem.shape === "hijab_syari";
    const isNiqab = headItem.shape === "hijab_niqab";
    const isBergo = headItem.shape === "hijab_bergo";
    const isV = faceType === "vshape_chic";

    // Inner face opening path tailored to Alya (oval) vs Nadia (V-shape) — forehead clear above brows (y=50), cheeks framed cleanly!
    const faceOpening = isV
      ? "M120,50 C108,50 101,59 102,72 C103,85 112,97 120,99 C128,97 137,85 138,72 C139,59 132,50 120,50 Z"
      : "M120,50 C106,50 99,59 100,72 C101,86 110,97 120,97 C130,97 139,86 140,72 C141,59 134,50 120,50 Z";

    // Outer hood hugging head & jaw gracefully (NOT oversized/baggy!)
    const outerHood = isV
      ? "M120,33 C96,33 88,54 91,82 C93,95 104,104 120,105 C136,104 147,95 149,82 C152,54 144,33 120,33 Z"
      : "M120,33 C95,33 87,55 90,83 C92,96 104,104 120,104 C136,104 148,96 150,83 C153,55 145,33 120,33 Z";

    const chestEnd = isSyari ? 196 : (isNiqab ? 186 : 154);
    const chestW   = isSyari ? 54  : (isNiqab ? 49  : 42);

    hijabLayer = `
      <g>
        <!-- Kain kerudung menutup leher, bahu & dada dengan lipatan halus -->
        <path d="M97,88 C86,104 ${120 - chestW},122 ${120 - chestW + 4},${chestEnd} Q120,${chestEnd + 16} ${120 + chestW - 4},${chestEnd} C${120 + chestW},122 154,104 143,88 Q120,106 97,88 Z"
              fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.5"/>

        <!-- Ciput / Inner hijab tipis rapi di garis dahi atas -->
        <path d="M100,58 Q120,44 140,58 Q120,50 100,58 Z" fill="${cHead.dark}" opacity="0.65"/>

        <!-- Bingkai kerudung pas mengikuti struktur kepala & wajah (evenodd = wajah 100% terang & jernih!) -->
        <path fill-rule="evenodd" d="${outerHood} ${faceOpening}"
              fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.4"/>

        <!-- Lipatan lembut di bawah dagu & dada -->
        <path d="M98,108 Q120,122 142,108" fill="none" stroke="${cHead.light}" stroke-width="1.6" opacity="0.6"/>
        <path d="M92,130 Q120,144 148,130" fill="none" stroke="${cHead.dark}" stroke-width="1.3" opacity="0.32"/>

        ${headItem.shape === "hijab_square" ? `
          <!-- Ujung segitiga khas Kerudung Segi Empat -->
          <path d="M100,114 L120,162 L140,114" fill="none" stroke="${cHead.light}" stroke-width="1.3" opacity="0.45"/>` : ""}

        ${isSyari ? `
          <!-- Layer pashmina syar'i -->
          <path d="M90,152 Q120,170 150,152" fill="none" stroke="${cHead.light}" stroke-width="1.5" opacity="0.5"/>` : ""}

        ${isBergo ? `
          <!-- Pet Antem Bergo melengkung rapi di dahi -->
          <path d="M95,60 C97,36 143,36 145,60 C137,46 103,46 95,60 Z" fill="${cHead.light}" stroke="${cHead.dark}" stroke-width="1.2" opacity="0.9"/>` : ""}

        ${isNiqab ? `
          <!-- Cadar / Niqab modis tepat di bawah mata (mata & alis 100% terlihat jelas & jernih!) -->
          <path d="M99,76 Q120,79 141,76 L142,114 Q120,126 98,114 Z" fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.3"/>
          <path d="M99,76 Q120,79 141,76" fill="none" stroke="${cHead.light}" stroke-width="1.6"/>` : ""}
      </g>`;
  }

  // ========================================================
  // LAYER 11: EYEWEAR (ON TOP OF FACE & HIJAB EDGE!)
  // ========================================================
  let eyeLayer = "";
  if (eyeItem.shape !== "none") {
    const fc = eyeItem.shape === "aviator" ? "#ffd166" : cEye.dark;
    const op = eyeItem.shape === "clear" ? 0.16 : 0.34;
    if (eyeItem.shape === "visor") {
      eyeLayer = `<rect x="99" y="${eyeY - 6}" width="42" height="12" rx="5" fill="${cEye.hex}" fill-opacity="0.65" stroke="#00f5d4" stroke-width="1.8"/>`;
    } else if (eyeItem.shape === "round") {
      eyeLayer = `
        <circle cx="109" cy="${eyeY}" r="7.5" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.9"/>
        <circle cx="131" cy="${eyeY}" r="7.5" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.9"/>
        <line x1="116.5" y1="${eyeY}" x2="123.5" y2="${eyeY}" stroke="${fc}" stroke-width="1.9"/>`;
    } else if (eyeItem.shape === "cateye") {
      eyeLayer = `
        <path d="M99,${eyeY - 6} L117,${eyeY - 4} L115,${eyeY + 5} Q107,${eyeY + 8} 101,${eyeY + 2} Z" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.8"/>
        <path d="M141,${eyeY - 6} L123,${eyeY - 4} L125,${eyeY + 5} Q133,${eyeY + 8} 139,${eyeY + 2} Z" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.8"/>
        <line x1="117" y1="${eyeY - 2}" x2="123" y2="${eyeY - 2}" stroke="${fc}" stroke-width="1.8"/>`;
    } else if (eyeItem.shape === "heart") {
      eyeLayer = `
        <path d="M109,${eyeY + 6} C101,${eyeY + 1} 101,${eyeY - 6} 106,${eyeY - 6} C108,${eyeY - 6} 109,${eyeY - 4} 109,${eyeY - 4} C109,${eyeY - 4} 110,${eyeY - 6} 112,${eyeY - 6} C117,${eyeY - 6} 117,${eyeY + 1} 109,${eyeY + 6} Z" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.7"/>
        <path d="M131,${eyeY + 6} C123,${eyeY + 1} 123,${eyeY - 6} 128,${eyeY - 6} C130,${eyeY - 6} 131,${eyeY - 4} 131,${eyeY - 4} C131,${eyeY - 4} 132,${eyeY - 6} 134,${eyeY - 6} C139,${eyeY - 6} 139,${eyeY + 1} 131,${eyeY + 6} Z" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.7"/>
        <line x1="116.5" y1="${eyeY - 2}" x2="123.5" y2="${eyeY - 2}" stroke="${fc}" stroke-width="1.7"/>`;
    } else {
      eyeLayer = `
        <rect x="101" y="${eyeY - 6}" width="16" height="11" rx="3.5" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.8"/>
        <rect x="123" y="${eyeY - 6}" width="16" height="11" rx="3.5" fill="${cEye.hex}" fill-opacity="${op}" stroke="${fc}" stroke-width="1.8"/>
        <line x1="117" y1="${eyeY - 1}" x2="123" y2="${eyeY - 1}" stroke="${fc}" stroke-width="1.8"/>`;
    }
  }

  // ========================================================
  // LAYER 12: FEMALE BROS HIJAB / ANTING
  // ========================================================
  let femaleAccLayer = "";
  if (!isMale && s4Item.shape !== "none") {
    if (wearingHijab) {
      // Bros Hijab rapi di bawah dagu (atau di dada jika memakai cadar)
      const by = headItem.shape === "hijab_niqab" ? 124 : (chinY + 6);
      femaleAccLayer = `
        <g>
          <circle cx="120" cy="${by}" r="5.2" fill="${cS4.hex}" stroke="#ffd166" stroke-width="1.5"/>
          <circle cx="120" cy="${by}" r="2" fill="#ffffff"/>
          ${s4Item.shape === "brooch_flower" ? `
            <circle cx="114.5" cy="${by}" r="2.8" fill="${cS4.light}"/>
            <circle cx="125.5" cy="${by}" r="2.8" fill="${cS4.light}"/>` : ""}
        </g>`;
    } else {
      const ex = earX + 1.5;
      if (s4Item.shape === "hoop") {
        femaleAccLayer = `
          <circle cx="${120 - ex}" cy="${eyeY + 11}" r="5" fill="none" stroke="${cS4.hex}" stroke-width="2.2"/>
          <circle cx="${120 + ex}" cy="${eyeY + 11}" r="5" fill="none" stroke="${cS4.hex}" stroke-width="2.2"/>`;
      } else {
        femaleAccLayer = `
          <circle cx="${120 - ex}" cy="${eyeY + 9}" r="3.6" fill="${cS4.hex}" stroke="#ffffff" stroke-width="1"/>
          <circle cx="${120 + ex}" cy="${eyeY + 9}" r="3.6" fill="${cS4.hex}" stroke="#ffffff" stroke-width="1"/>`;
      }
    }
  }

  // ========================================================
  // LAYER 13: HEADWEAR (PECI, KOPIAH, SORBAN IMAMAH, TOPI, TIARA, MAHKOTA)
  // ========================================================
  let headLayer = "";
  if (!wearingHijab && headItem.shape !== "none") {
    if (headItem.shape === "peci_black" || headItem.shape === "peci_white") {
      const pFill = headItem.shape === "peci_black" ? "#1d1f2b" : "#f8f9fa";
      const pStroke = headItem.shape === "peci_black" ? "#0a0b10" : "#b8c0cc";
      const pBand = headItem.shape === "peci_black" ? cHead.hex : "#ffd166";
      headLayer = `
        <g>
          <path d="M95,48 L98,24 Q120,19 142,24 L145,48 Q120,53 95,48 Z" fill="${pFill}" stroke="${pStroke}" stroke-width="1.6"/>
          <path d="M95,44 Q120,49 145,44 L145,48 Q120,53 95,48 Z" fill="${pBand}"/>
        </g>`;
    } else if (headItem.shape === "kopiah") {
      headLayer = `
        <g>
          <path d="M95,49 C95,25 145,25 145,49 Q120,53 95,49 Z" fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.5"/>
          <path d="M95,44 Q120,48 145,44" stroke="${cHead.light}" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>
        </g>`;
    } else if (headItem.shape === "imamah") {
      headLayer = `
        <g>
          <path d="M140,44 L151,48 L154,102 L143,100 Z" fill="${cHead.light}" stroke="${cHead.dark}" stroke-width="1.2"/>
          <ellipse cx="120" cy="39" rx="28" ry="14" fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.5"/>
          <path d="M94,41 Q120,25 146,41" fill="none" stroke="${cHead.light}" stroke-width="3.5" opacity="0.75"/>
          <path d="M96,45 Q120,33 144,45" fill="none" stroke="${cHead.dark}" stroke-width="2" opacity="0.45"/>
        </g>`;
    } else if (headItem.shape === "cap") {
      headLayer = `
        <g>
          <path d="M95,49 C96,24 144,24 145,49 Z" fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.5"/>
          <path d="M93,48 Q122,42 154,51 Q122,55 93,48 Z" fill="${cHead.dark}"/>
          <circle cx="120" cy="27" r="2.5" fill="#ffd166"/>
        </g>`;
    } else if (headItem.shape === "fedora") {
      headLayer = `
        <g>
          <ellipse cx="120" cy="46" rx="35" ry="7" fill="${cHead.dark}"/>
          <path d="M98,45 L103,23 Q120,19 137,23 L142,45 Z" fill="url(#${uid}_head)" stroke="${cHead.dark}" stroke-width="1.4"/>
          <path d="M99,40 Q120,44 141,40 L142,45 Q120,49 98,45 Z" fill="#ffd166"/>
        </g>`;
    } else if (headItem.shape === "tiara") {
      headLayer = `
        <g>
          <path d="M99,45 L106,29 L114,39 L120,23 L126,39 L134,29 L141,45 Q120,49 99,45 Z" fill="url(#${uid}_head)" stroke="#ffd166" stroke-width="1.6"/>
          <circle cx="120" cy="33" r="3" fill="#ffffff"/>
          <circle cx="109" cy="39" r="2" fill="#ffd166"/><circle cx="131" cy="39" r="2" fill="#ffd166"/>
        </g>`;
    } else if (headItem.shape === "flower_crown") {
      headLayer = `
        <g>
          <circle cx="99" cy="44" r="6" fill="${cHead.hex}" stroke="${cHead.dark}" stroke-width="1"/><circle cx="99" cy="44" r="2.2" fill="#ffd166"/>
          <circle cx="110" cy="39" r="6.5" fill="${cHead.light}" stroke="${cHead.dark}" stroke-width="1"/><circle cx="110" cy="39" r="2.2" fill="#ffd166"/>
          <circle cx="120" cy="37" r="7" fill="${cHead.hex}" stroke="${cHead.dark}" stroke-width="1"/><circle cx="120" cy="37" r="2.5" fill="#ffd166"/>
          <circle cx="130" cy="39" r="6.5" fill="${cHead.light}" stroke="${cHead.dark}" stroke-width="1"/><circle cx="130" cy="39" r="2.2" fill="#ffd166"/>
          <circle cx="141" cy="44" r="6" fill="${cHead.hex}" stroke="${cHead.dark}" stroke-width="1"/><circle cx="141" cy="44" r="2.2" fill="#ffd166"/>
        </g>`;
    } else if (headItem.shape === "ribbon") {
      headLayer = `
        <g>
          <path d="M120,39 L101,29 L103,45 Z" fill="${cHead.hex}" stroke="${cHead.dark}" stroke-width="1.3"/>
          <path d="M120,39 L139,29 L137,45 Z" fill="${cHead.hex}" stroke="${cHead.dark}" stroke-width="1.3"/>
          <circle cx="120" cy="39" r="5" fill="${cHead.light}" stroke="${cHead.dark}" stroke-width="1.2"/>
        </g>`;
    }
  }

  return `
  <svg viewBox="0 0 240 360" width="100%" height="100%" style="max-height:100%;max-width:100%;filter:drop-shadow(0 10px 16px rgba(0,0,0,0.6));">
    <defs>
      <radialGradient id="${uid}_skin" cx="38%" cy="30%" r="70%">
        <stop offset="0%" stop-color="${model.skinLight}"/>
        <stop offset="52%" stop-color="${model.skin}"/>
        <stop offset="100%" stop-color="${model.skinShadow}"/>
      </radialGradient>
      <linearGradient id="${uid}_top" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${cTop.dark}"/>
        <stop offset="28%" stop-color="${cTop.light}"/>
        <stop offset="68%" stop-color="${cTop.hex}"/>
        <stop offset="100%" stop-color="${cTop.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_bot" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${cBot.dark}"/>
        <stop offset="30%" stop-color="${cBot.light}"/>
        <stop offset="70%" stop-color="${cBot.hex}"/>
        <stop offset="100%" stop-color="${cBot.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_head" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${cHead.light}"/>
        <stop offset="50%" stop-color="${cHead.hex}"/>
        <stop offset="100%" stop-color="${cHead.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_hair" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${cHair.light}"/>
        <stop offset="48%" stop-color="${cHair.hex}"/>
        <stop offset="100%" stop-color="${cHair.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_s4" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${cS4.light}"/>
        <stop offset="55%" stop-color="${cS4.hex}"/>
        <stop offset="100%" stop-color="${cS4.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_bag" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${cBag.light}"/>
        <stop offset="55%" stop-color="${cBag.hex}"/>
        <stop offset="100%" stop-color="${cBag.dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_shoe" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${cShoe.light}"/>
        <stop offset="55%" stop-color="${cShoe.hex}"/>
        <stop offset="100%" stop-color="${cShoe.dark}"/>
      </linearGradient>
      <radialGradient id="${uid}_glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${isSad ? '#4cc9f0' : '#ffd166'}" stop-opacity="0.6"/>
        <stop offset="65%" stop-color="#000000" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Runway Spotlight Shadow -->
    <ellipse cx="120" cy="339" rx="68" ry="13" fill="url(#${uid}_glow)"/>

    <!-- 1. Back Layer -->
    ${backLayer}

    <!-- 2. Studio-Baked 3D Body from boy.glb / girl.glb (skin-matched per character) -->
    <image href="${spriteHref}" x="0" y="0" width="240" height="360" preserveAspectRatio="xMidYMid meet"/>

    <!-- 3. Sepatu -->
    ${shoesLayer}

    <!-- 4. Bawahan (Protected) -->
    ${bottomLayer}

    <!-- 5. Atasan (Protected) -->
    ${topLayer}

    <!-- 6. Aksesori Dada & Bahu -->
    ${chestAccLayer}

    <!-- 7. Jam Tangan, Gelang, Tas & Properti -->
    ${bracLayer}
    ${bagLayer}

    <!-- 8. 4 Struktur Kepala & Wajah 3D-Shaded Berbeda (Alya, Nadia, Raka, Dimas) -->
    ${headBaseSVG}
    ${sparklesSVG}

    <!-- 9. Rambut Depan (otomatis tersembunyi rapi jika memakai Kerudung) -->
    ${frontHairLayer}

    <!-- 10. Kerudung / Hijab Muslimah (Pas mengikuti kontur wajah & kepala) -->
    ${hijabLayer}

    <!-- 11. Kacamata -->
    ${eyeLayer}

    <!-- 12. Bros Hijab / Anting -->
    ${femaleAccLayer}

    <!-- 13. Peci / Kopiah / Sorban Imamah / Topi / Tiara / Mahkota -->
    ${headLayer}
  </svg>`;
};
