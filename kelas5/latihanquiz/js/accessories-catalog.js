// Katalog Avatar 3D (Laki-laki & Perempuan), 24 Warna Kustom, & Asesoris Khusus Gender + Edisi Muslim/Muslimah
window.AVATAR_MODELS = [
  {
    id: "f1", name: "Alya (Perempuan)", gender: "female", faceType: "oval_sweet",
    skin: "#ecb292", skinLight: "#ffe2ce", skinShadow: "#c07f5c",
    eyeColor: "#5c3116", lipColor: "#d95b72", blushColor: "#ff758f", browColor: "#3b2314"
  },
  {
    id: "f2", name: "Nadia (Perempuan)", gender: "female", faceType: "vshape_chic",
    skin: "#fad6be", skinLight: "#fff4ec", skinShadow: "#cfa082",
    eyeColor: "#24568a", lipColor: "#e63973", blushColor: "#ff8fa3", browColor: "#4a2e1f"
  },
  {
    id: "m1", name: "Raka (Laki-laki)", gender: "male", faceType: "jaw_sporty",
    skin: "#dea07c", skinLight: "#f8cca8", skinShadow: "#ab6b47",
    eyeColor: "#2e1c11", lipColor: "#b56956", blushColor: "#e07a5f", browColor: "#23150d"
  },
  {
    id: "m2", name: "Dimas (Laki-laki)", gender: "male", faceType: "round_cheerful",
    skin: "#f4c6a4", skinLight: "#ffebd9", skinShadow: "#c48e6c",
    eyeColor: "#2f5d46", lipColor: "#c97462", blushColor: "#ff8585", browColor: "#3a2518"
  }
];

// 24 Warna Kustom (Modern & Islami)
window.CUSTOM_COLORS = [
  { name: "Putih Bersih",    hex: "#f8f9fa", light: "#ffffff", dark: "#bfc6ce" },
  { name: "Hitam Pekat",     hex: "#232536", light: "#4a4e69", dark: "#0f1018" },
  { name: "Emas Royal",      hex: "#ffd166", light: "#fff0b3", dark: "#c98a00" },
  { name: "Hijau Zamrud",    hex: "#06d6a0", light: "#7ef5d4", dark: "#03805e" },
  { name: "Hijau Botol",     hex: "#1b5e20", light: "#4caf50", dark: "#0d3812" },
  { name: "Hijau Sage",      hex: "#84a98c", light: "#cad2c5", dark: "#52796f" },
  { name: "Biru Dongker",    hex: "#1d3557", light: "#457b9d", dark: "#0d1b2a" },
  { name: "Biru Safir",      hex: "#3a86ff", light: "#8ec0ff", dark: "#1847b5" },
  { name: "Biru Langit",     hex: "#48cae4", light: "#ade8f4", dark: "#0077b6" },
  { name: "Toska Cerah",     hex: "#00bbf9", light: "#8ae2ff", dark: "#006f9e" },
  { name: "Pink Glamor",     hex: "#ff4d8d", light: "#ff9ec2", dark: "#b5175c" },
  { name: "Pink Dusty",      hex: "#e5989b", light: "#ffcdb2", dark: "#b5838d" },
  { name: "Merah Marun",     hex: "#800f2f", light: "#c9184a", dark: "#4a0518" },
  { name: "Merah Rubi",      hex: "#ef233c", light: "#ff7a8a", dark: "#960b1d" },
  { name: "Ungu Velvet",     hex: "#9b5de5", light: "#cfa9ff", dark: "#561696" },
  { name: "Ungu Lavender",   hex: "#b8a1d9", light: "#e5dbff", dark: "#7a5ea8" },
  { name: "Cokelat Kopi",    hex: "#6f4e37", light: "#a67b5b", dark: "#3e2723" },
  { name: "Cokelat Mocca",   hex: "#bc6c25", light: "#e5a66d", dark: "#753d0c" },
  { name: "Krem Pasir",      hex: "#e6ccb2", light: "#faedcd", dark: "#b08968" },
  { name: "Abu-abu Silver",  hex: "#adb5bd", light: "#e2e6ea", dark: "#5f676e" },
  { name: "Kuning Mustard",  hex: "#e9c46a", light: "#f6e3b4", dark: "#b08b2e" },
  { name: "Oranye Senja",    hex: "#fb8500", light: "#ffc16e", dark: "#ad5600" },
  { name: "Coral Hangat",    hex: "#ff6b6b", light: "#ffb3b3", dark: "#c0392b" },
  { name: "Hijau Zaitun",    hex: "#606c38", light: "#99a863", dark: "#343d1b" }
];

// Baju & Celana/Rok/Sarung DILINDUNGI agar tidak pernah hilang saat salah menjawab (tetap sopan!)
window.PROTECTED_SLOTS = ["top", "bottom"];
window.REMOVABLE_SLOTS = ["hair", "headwear", "eyewear", "earrings", "necklace", "bracelet", "bag", "shoes"];

// Katalog terpisah ketat berdasarkan Gender (Laki-laki vs Perempuan)
window.ACCESSORY_CATALOG = {
  male: [
    {
      slot: "hair", label: "1. Gaya Rambut",
      items: [
        { id: "m_h1", name: "Rapi Belah Samping", shape: "sidepart" },
        { id: "m_h2", name: "Pompadour Modern",   shape: "pompadour" },
        { id: "m_h3", name: "Taper Fade Rapi",    shape: "taper" },
        { id: "m_h4", name: "Undercut Keren",     shape: "undercut" },
        { id: "m_h5", name: "Cepak Santri",       shape: "buzz" },
        { id: "m_h6", name: "Ikal Natural",       shape: "curly" }
      ]
    },
    {
      slot: "headwear", label: "2. Peci & Topi",
      items: [
        { id: "m_hd1", name: "Peci Hitam Nasional", shape: "peci_black", muslim: true },
        { id: "m_hd2", name: "Peci Putih Haji",     shape: "peci_white", muslim: true },
        { id: "m_hd3", name: "Kopiah Rajut Muslim", shape: "kopiah",     muslim: true },
        { id: "m_hd4", name: "Sorban Imamah",       shape: "imamah",     muslim: true },
        { id: "m_hd5", name: "Topi Baseball",       shape: "cap" },
        { id: "m_hd6", name: "Topi Fedora Klasik",  shape: "fedora" },
        { id: "m_hd7", name: "Tanpa Topi / Peci",   shape: "none" }
      ]
    },
    {
      slot: "eyewear", label: "3. Kacamata",
      items: [
        { id: "m_ey1", name: "Aviator Keren",     shape: "aviator" },
        { id: "m_ey2", name: "Kotak Pelajar",     shape: "square" },
        { id: "m_ey3", name: "Bulat Retro",       shape: "round" },
        { id: "m_ey4", name: "Visor Sporty",      shape: "visor" },
        { id: "m_ey5", name: "Kacamata Baca",     shape: "half" },
        { id: "m_ey6", name: "Tanpa Kacamata",    shape: "none" }
      ]
    },
    {
      slot: "earrings", label: "4. Sorban Bahu & Dasi",
      items: [
        { id: "m_nk1", name: "Sorban Rida' Bahu", shape: "rida", muslim: true },
        { id: "m_nk2", name: "Syal Muslim Rajut", shape: "scarf", muslim: true },
        { id: "m_nk3", name: "Dasi Formal",       shape: "tie" },
        { id: "m_nk4", name: "Dasi Kupu-Kupu",    shape: "bowtie" },
        { id: "m_nk5", name: "Syal Batik",        shape: "batik_scarf" },
        { id: "m_nk6", name: "Tanpa Aksesori",    shape: "none" }
      ]
    },
    {
      slot: "necklace", label: "5. Kalung & Pin",
      items: [
        { id: "m_nc1", name: "Kalung Tasbih",     shape: "tasbih_neck", muslim: true },
        { id: "m_nc2", name: "Medali Juara TIK",  shape: "medal" },
        { id: "m_nc3", name: "Lanyard Pelajar",   shape: "lanyard" },
        { id: "m_nc4", name: "Pin Kerah Emas",    shape: "pin" },
        { id: "m_nc5", name: "Rantai Silver",     shape: "chain" },
        { id: "m_nc6", name: "Tanpa Kalung",      shape: "none" }
      ]
    },
    {
      slot: "top", label: "6. Baju (Tetap Sopan)", protected: true,
      items: [
        { id: "m_t1", name: "Baju Koko Modern",   shape: "koko", muslim: true },
        { id: "m_t2", name: "Gamis Jubah Pria",   shape: "jubah", muslim: true },
        { id: "m_t3", name: "Kemeja Batik Rapi",  shape: "batik" },
        { id: "m_t4", name: "Jaket Varsity",      shape: "varsity" },
        { id: "m_t5", name: "Kemeja Formal",      shape: "shirt" },
        { id: "m_t6", name: "Hoodie Kasual",      shape: "hoodie" }
      ]
    },
    {
      slot: "bottom", label: "7. Sarung & Celana", protected: true,
      items: [
        { id: "m_b1", name: "Sarung Tenun Kotak", shape: "sarung_plaid", muslim: true },
        { id: "m_b2", name: "Sarung List Emas",   shape: "sarung_gold",  muslim: true },
        { id: "m_b3", name: "Celana Sirwal",      shape: "sirwal",       muslim: true },
        { id: "m_b4", name: "Celana Chino Rapi",  shape: "chino" },
        { id: "m_b5", name: "Celana Jeans",       shape: "jeans" },
        { id: "m_b6", name: "Celana Cargo",       shape: "cargo" }
      ]
    },
    {
      slot: "bracelet", label: "8. Jam & Gelang",
      items: [
        { id: "m_br1", name: "Jam Tangan Klasik", shape: "watch_classic" },
        { id: "m_br2", name: "Jam Digital Sport", shape: "watch_sport" },
        { id: "m_br3", name: "Gelang Tasbih",     shape: "tasbih_wrist", muslim: true },
        { id: "m_br4", name: "Gelang Kulit",      shape: "leather" },
        { id: "m_br5", name: "Gelang Rantai",     shape: "metal" },
        { id: "m_br6", name: "Tanpa Jam/Gelang",  shape: "none" }
      ]
    },
    {
      slot: "bag", label: "9. Tas & Properti",
      items: [
        { id: "m_bg1", name: "Sajadah Gulung",    shape: "sajadah", muslim: true },
        { id: "m_bg2", name: "Tas Ransel Sekolah",shape: "backpack" },
        { id: "m_bg3", name: "Tas Selempang Pria",shape: "sling" },
        { id: "m_bg4", name: "Buku TIK / Mushaf", shape: "book", muslim: true },
        { id: "m_bg5", name: "Laptop Mini TIK",   shape: "laptop" },
        { id: "m_bg6", name: "Tanpa Tas",         shape: "none" }
      ]
    },
    {
      slot: "shoes", label: "10. Sepatu & Sandal",
      items: [
        { id: "m_sh1", name: "Sepatu Pantofel",   shape: "pantofel" },
        { id: "m_sh2", name: "Sandal Kulit Muslim",shape: "sandal_muslim", muslim: true },
        { id: "m_sh3", name: "Sneakers Trendi",   shape: "sneakers" },
        { id: "m_sh4", name: "Sepatu Boots",      shape: "boots" },
        { id: "m_sh5", name: "Loafers Kasual",    shape: "loafers" },
        { id: "m_sh6", name: "Sepatu Sport",      shape: "sport" }
      ]
    }
  ],

  female: [
    {
      slot: "hair", label: "1. Gaya Rambut",
      items: [
        { id: "f_h1", name: "Gelombang Panjang",  shape: "wavy" },
        { id: "f_h2", name: "Kepang Kembar",      shape: "braids" },
        { id: "f_h3", name: "Bob Berponi",        shape: "bob" },
        { id: "f_h4", name: "Sanggul Rapi",       shape: "bun" },
        { id: "f_h5", name: "Kuncir Kuda",        shape: "ponytail" },
        { id: "f_h6", name: "Ikal Lembut",        shape: "softcurl" }
      ]
    },
    {
      slot: "headwear", label: "2. Kerudung & Hiasan",
      items: [
        { id: "f_hd1", name: "Kerudung Segi Empat", shape: "hijab_square",  muslim: true, coversHair: true },
        { id: "f_hd2", name: "Hijab Pashmina Syar'i",shape: "hijab_syari",  muslim: true, coversHair: true },
        { id: "f_hd3", name: "Hijab Bergo Instan",  shape: "hijab_bergo",   muslim: true, coversHair: true },
        { id: "f_hd4", name: "Hijab Cadar Modis",   shape: "hijab_niqab",   muslim: true, coversHair: true },
        { id: "f_hd5", name: "Tiara Berlian",       shape: "tiara" },
        { id: "f_hd6", name: "Mahkota Bunga",       shape: "flower_crown" },
        { id: "f_hd7", name: "Bando Pita Cantik",   shape: "ribbon" }
      ]
    },
    {
      slot: "eyewear", label: "3. Kacamata",
      items: [
        { id: "f_ey1", name: "Cat-Eye Glamor",    shape: "cateye" },
        { id: "f_ey2", name: "Bulat Retro",       shape: "round" },
        { id: "f_ey3", name: "Kacamata Hati",     shape: "heart" },
        { id: "f_ey4", name: "Kotak Chic",        shape: "square" },
        { id: "f_ey5", name: "Kacamata Bening",   shape: "clear" },
        { id: "f_ey6", name: "Tanpa Kacamata",    shape: "none" }
      ]
    },
    {
      slot: "earrings", label: "4. Bros Hijab & Anting",
      items: [
        { id: "f_er1", name: "Bros Mutiara Hijab",shape: "brooch_pearl", muslim: true },
        { id: "f_er2", name: "Bros Bunga Emas",   shape: "brooch_flower", muslim: true },
        { id: "f_er3", name: "Anting Mutiara",    shape: "pearl" },
        { id: "f_er4", name: "Anting Kristal",    shape: "crystal" },
        { id: "f_er5", name: "Anting Hoop",       shape: "hoop" },
        { id: "f_er6", name: "Tanpa Bros/Anting", shape: "none" }
      ]
    },
    {
      slot: "necklace", label: "5. Kalung & Bros Dada",
      items: [
        { id: "f_nc1", name: "Bros Syar'i Dada",  shape: "chest_brooch", muslim: true },
        { id: "f_nc2", name: "Kalung Mutiara",    shape: "pearl_neck" },
        { id: "f_nc3", name: "Liontin Hati",      shape: "heart_pend" },
        { id: "f_nc4", name: "Kalung Bunga",      shape: "flower_neck" },
        { id: "f_nc5", name: "Choker Permata",    shape: "choker" },
        { id: "f_nc6", name: "Tanpa Kalung",      shape: "none" }
      ]
    },
    {
      slot: "top", label: "6. Gamis & Baju Sopan", protected: true,
      items: [
        { id: "f_t1", name: "Gamis Muslimah",     shape: "gamis", muslim: true },
        { id: "f_t2", name: "Tunik Panjang",      shape: "tunic", muslim: true },
        { id: "f_t3", name: "Kebaya Modern",      shape: "kebaya" },
        { id: "f_t4", name: "Blus Lengan Panjang",shape: "blouse" },
        { id: "f_t5", name: "Cardigan Rajut",     shape: "cardigan" },
        { id: "f_t6", name: "Gaun Pesta Sopan",   shape: "dress" }
      ]
    },
    {
      slot: "bottom", label: "7. Rok & Kulot Panjang", protected: true,
      items: [
        { id: "f_b1", name: "Rok Gamis Lebar",    shape: "skirt_gamis", muslim: true },
        { id: "f_b2", name: "Rok Plisket Panjang",shape: "skirt_pleat", muslim: true },
        { id: "f_b3", name: "Rok Tulle Anggun",   shape: "skirt_tulle" },
        { id: "f_b4", name: "Celana Kulot Panjang",shape: "culotte", muslim: true },
        { id: "f_b5", name: "Rok Batik Panjang",  shape: "skirt_batik" },
        { id: "f_b6", name: "Celana Palazzo",     shape: "palazzo" }
      ]
    },
    {
      slot: "bracelet", label: "8. Gelang & Tasbih",
      items: [
        { id: "f_br1", name: "Gelang Tasbih Cantik",shape: "tasbih_wrist", muslim: true },
        { id: "f_br2", name: "Gelang Mutiara",    shape: "pearl_brac" },
        { id: "f_br3", name: "Jam Tangan Elegan", shape: "watch_eleg" },
        { id: "f_br4", name: "Gelang Berlian",    shape: "diamond" },
        { id: "f_br5", name: "Gelang Bintang",    shape: "star" },
        { id: "f_br6", name: "Tanpa Gelang",      shape: "none" }
      ]
    },
    {
      slot: "bag", label: "9. Tas & Properti",
      items: [
        { id: "f_bg1", name: "Tas Tote Muslimah", shape: "tote", muslim: true },
        { id: "f_bg2", name: "Tas Clutch Pesta",  shape: "clutch" },
        { id: "f_bg3", name: "Tas Selempang Rantai",shape: "sling_chain" },
        { id: "f_bg4", name: "Tas Ransel Mini",   shape: "mini_pack" },
        { id: "f_bg5", name: "Buku TIK / Mushaf", shape: "book", muslim: true },
        { id: "f_bg6", name: "Tongkat Bintang",   shape: "wand" }
      ]
    },
    {
      slot: "shoes", label: "10. Sepatu",
      items: [
        { id: "f_sh1", name: "Sepatu Flat Pita",  shape: "flat" },
        { id: "f_sh2", name: "Sepatu Hak Rendah", shape: "heel" },
        { id: "f_sh3", name: "Sneakers Pastel",   shape: "sneakers" },
        { id: "f_sh4", name: "Boots Modis",       shape: "boots" },
        { id: "f_sh5", name: "Mary Jane Klasik",  shape: "maryjane" },
        { id: "f_sh6", name: "Sandal Selop Elegan",shape: "selop" }
      ]
    }
  ]
};

window.getAccessorySlots = function(gender) {
  return gender === "male" ? window.ACCESSORY_CATALOG.male : window.ACCESSORY_CATALOG.female;
};

// Backward-compatible default reference
window.ACCESSORY_SLOTS = window.ACCESSORY_CATALOG.female;
