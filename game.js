(() => {
  const SAVE_KEY = "barya_boom_archipelago_v2";
  const LEGACY_SAVE_KEY = "barya_boom_luzon_v1";
  const MILESTONES = [25, 50, 100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000];
  const PROFIT_MILESTONES = [
    { at: 500, mult: 2 }, { at: 750, mult: 2 }, { at: 1000, mult: 3 },
    { at: 1500, mult: 3 }, { at: 2000, mult: 5 }, { at: 3000, mult: 5 }, { at: 5000, mult: 10 }
  ];
  const ALL_BIZ_PROFIT_MILESTONES = [
    { at: 25, mult: 2 }, { at: 50, mult: 3 }, { at: 100, mult: 5 },
    { at: 250, mult: 10 }, { at: 500, mult: 25 }, { at: 1000, mult: 50 }
  ];
  const SHARE_UPGRADES = [
    { id: "su_1", icon: "🌱", name: "Unang Diskarte", desc: "×2 all profits on this island", cost: 5, profitMult: 2, speedMult: 1 },
    { id: "su_2", icon: "🤝", name: "Suki Loyalty", desc: "×3 all profits on this island", cost: 15, profitMult: 3, speedMult: 1 },
    { id: "su_3", icon: "⚡", name: "Bantay Training", desc: "×1.5 speed on this island", cost: 40, profitMult: 1, speedMult: 1.5 },
    { id: "su_4", icon: "🚚", name: "Wholesale Route", desc: "×4 all profits on this island", cost: 100, profitMult: 4, speedMult: 1 },
    { id: "su_5", icon: "🧲", name: "Barya Magnet", desc: "×5 all profits on this island", cost: 250, profitMult: 5, speedMult: 1 },
    { id: "su_6", icon: "🏎️", name: "Turbo Jeepney", desc: "×2 speed on this island", cost: 600, profitMult: 1, speedMult: 2 },
    { id: "su_7", icon: "🏪", name: "Barangay Franchise", desc: "×7 all profits on this island", cost: 1500, profitMult: 7, speedMult: 1 },
    { id: "su_8", icon: "🏙️", name: "Regional Monopoly", desc: "×10 all profits on this island", cost: 5000, profitMult: 10, speedMult: 1 },
    { id: "su_9", icon: "🌏", name: "Archipelago Chain", desc: "×15 all profits on this island", cost: 20000, profitMult: 15, speedMult: 1 },
    { id: "su_10", icon: "👑", name: "Alamat ng Negosyo", desc: "×25 all profits on this island", cost: 100000, profitMult: 25, speedMult: 1 }
  ];

  const ISLANDS = {
    luzon: {
      id: "luzon",
      name: "Luzon",
      sub: "Luzon · Urban Scale",
      divisor: 25e6,
      rushLabel: "🔥 Merienda Rush (2×)",
      rushMult: 2,
      rushDur: 15,
      rushCD: 30,
      stages: ["Humble Barangay", "Lively Market", "Booming Town", "BGC Smart City"],
      businesses: [
        { id: 0, name: "Taho Vendor", icon: "🥤", baseCost: 15, coeff: 1.10, baseTime: 0.6, baseRev: 5, manager: "Mang Ben", managerCost: 250, upgCost: 1500, upgName: "Golden Arnibal", startOwned: 1, color: "#f59e0b" },
        { id: 1, name: "Sari-Sari Store", icon: "🏪", baseCost: 120, coeff: 1.13, baseTime: 2.5, baseRev: 48, manager: "Aling Nena", managerCost: 1200, upgCost: 12000, upgName: "Air-Con Mini Mart", color: "#3b82f6" },
        { id: 2, name: "Street BBQ & Isaw", icon: "🍢", baseCost: 900, coeff: 1.12, baseTime: 5, baseRev: 320, manager: "Kuya Jun", managerCost: 7500, upgCost: 60000, upgName: "Secret Vinegar Mix", color: "#ef4444" },
        { id: 3, name: "Milk Tea & Coffee", icon: "🧋", baseCost: 6500, coeff: 1.11, baseTime: 10, baseRev: 2100, manager: "Ate Bea", managerCost: 45000, upgCost: 300000, upgName: "Ube Pearl Series", color: "#a855f7" },
        { id: 4, name: "Modern Jeepney Line", icon: "🚌", baseCost: 48000, coeff: 1.13, baseTime: 20, baseRev: 14500, manager: "Boss Toti", managerCost: 280000, upgCost: 1.5e6, upgName: "Solar E-Jeep Fleet", color: "#14b8a6" },
        { id: 5, name: "Ukay & Dropship Hub", icon: "📦", baseCost: 360000, coeff: 1.12, baseTime: 45, baseRev: 98000, manager: "Madam Joy", managerCost: 1.8e6, upgCost: 9e6, upgName: "24/7 Live Selling", color: "#ec4899" },
        { id: 6, name: "Samgyup & Food Park", icon: "🍲", baseCost: 2.8e6, coeff: 1.11, baseTime: 120, baseRev: 750000, manager: "Chef Marco", managerCost: 14e6, upgCost: 60e6, upgName: "Weekend Night Plaza", color: "#f97316" },
        { id: 7, name: "Esports & Creator Studio", icon: "🎮", baseCost: 22e6, coeff: 1.11, baseTime: 300, baseRev: 6.2e6, manager: "Coach Gab", managerCost: 110e6, upgCost: 450e6, upgName: "Pro Broadcast Arena", color: "#6366f1" },
        { id: 8, name: "Digital Wallet & FinTech", icon: "📱", baseCost: 180e6, coeff: 1.10, baseTime: 900, baseRev: 58e6, manager: "Engr. Carla", managerCost: 900e6, upgCost: 3.5e9, upgName: "Zero-Fee QR Rails", color: "#0ea5e9" },
        { id: 9, name: "Archipelagic Conglomerate", icon: "🏙️", baseCost: 1.6e9, coeff: 1.10, baseTime: 2100, baseRev: 850e6, manager: "Donya Tessa", managerCost: 8e9, upgCost: 30e9, upgName: "Manila Bay Smart City", color: "#eab308" }
      ]
    },
    visayas: {
      id: "visayas",
      name: "Visayas",
      sub: "Visayas · Tourism & Craft",
      divisor: 50e6,
      rushLabel: "🎉 Peak Season Fiesta (3×)",
      rushMult: 3,
      rushDur: 12,
      rushCD: 40,
      stages: ["Quiet Cove", "Island Market", "Festival Port", "Eco-Luxury Resort Hub"],
      businesses: [
        { id: 0, name: "Halo-Halo Stand", icon: "🍧", baseCost: 25, coeff: 1.12, baseTime: 1.0, baseRev: 7, manager: "Ate Lorna", managerCost: 450, upgCost: 2800, upgName: "Ube Halaya Topping", startOwned: 1, color: "#06b6d4" },
        { id: 1, name: "Pasalubong Stall", icon: "🧺", baseCost: 210, coeff: 1.14, baseTime: 3.5, baseRev: 68, manager: "Manang Tess", managerCost: 2200, upgCost: 20000, upgName: "Airport Duty-Free", color: "#f59e0b" },
        { id: 2, name: "Cebu Lechon House", icon: "🍖", baseCost: 1600, coeff: 1.14, baseTime: 8, baseRev: 480, manager: "Kuya Pong", managerCost: 13500, upgCost: 105000, upgName: "Crispy Heritage Skin", color: "#ef4444" },
        { id: 3, name: "Artisan Guitar Shop", icon: "🎸", baseCost: 12000, coeff: 1.13, baseTime: 14, baseRev: 3000, manager: "Tatay Rudy", managerCost: 80000, upgCost: 540000, upgName: "Concert Acoustic Line", color: "#d97706" },
        { id: 4, name: "Island Pump Boat", icon: "⛵", baseCost: 88000, coeff: 1.15, baseTime: 32, baseRev: 24000, manager: "Kapitan Boy", managerCost: 500000, upgCost: 2.8e6, upgName: "Glass-Bottom Fleet", color: "#0ea5e9" },
        { id: 5, name: "Boutique Heritage Hotel", icon: "🏛️", baseCost: 660000, coeff: 1.14, baseTime: 90, baseRev: 195000, manager: "Ma'am Clara", managerCost: 3.4e6, upgCost: 18e6, upgName: "Cliffside Villa Wing", color: "#ec4899" },
        { id: 6, name: "Dive & Surf Outfitter", icon: "🏄", baseCost: 5.2e6, coeff: 1.14, baseTime: 240, baseRev: 1.7e6, manager: "Coach Kai", managerCost: 26e6, upgCost: 120e6, upgName: "Reef Eco-Sanctuary", color: "#14b8a6" },
        { id: 7, name: "Inter-Island Fast Craft", icon: "⛴️", baseCost: 42e6, coeff: 1.14, baseTime: 600, baseRev: 15e6, manager: "Capt. Rico", managerCost: 210e6, upgCost: 950e6, upgName: "Smart Pier Terminal", color: "#3b82f6" },
        { id: 8, name: "IT Outsourcing Campus", icon: "💻", baseCost: 350e6, coeff: 1.13, baseTime: 1800, baseRev: 140e6, manager: "Engr. Mika", managerCost: 1.6e9, upgCost: 7e9, upgName: "Cebu Cyberpark Tower", color: "#6366f1" },
        { id: 9, name: "Eco-Luxury Resort & Marina", icon: "🏝️", baseCost: 3.2e9, coeff: 1.13, baseTime: 3600, baseRev: 2.1e9, manager: "Don Rafael", managerCost: 15e9, upgCost: 60e9, upgName: "Solar Private Island", color: "#10b981" }
      ]
    },
    mindanao: {
      id: "mindanao",
      name: "Mindanao",
      sub: "Mindanao · Agri-Tech & Ports",
      divisor: 150e6,
      rushLabel: "🚢 Export Shipment Ready!",
      rushMult: 2,
      rushDur: 15,
      rushCD: 45,
      stages: ["Roadside Harvest", "Highland Co-op", "Export Valley", "ASEAN Trade Gateway"],
      businesses: [
        { id: 0, name: "Buko & Fruit Cart", icon: "🥥", baseCost: 50, coeff: 1.14, baseTime: 1.5, baseRev: 12, manager: "Mang Dante", managerCost: 1100, upgCost: 7500, upgName: "Chilled Orchard Kiosk", startOwned: 1, color: "#10b981" },
        { id: 1, name: "Coffee & Cacao Plot", icon: "☕", baseCost: 420, coeff: 1.16, baseTime: 4.5, baseRev: 105, manager: "Ate Marivic", managerCost: 5200, upgCost: 45000, upgName: "Single-Origin Roaster", color: "#b45309" },
        { id: 2, name: "Durian Fruit Depot", icon: "🍈", baseCost: 3200, coeff: 1.16, baseTime: 10, baseRev: 780, manager: "Kuya Arnel", managerCost: 32000, upgCost: 240000, upgName: "Vacuum Export Packs", color: "#84cc16" },
        { id: 3, name: "Abaca Textile Loom", icon: "🧵", baseCost: 25000, coeff: 1.15, baseTime: 20, baseRev: 5400, manager: "Lola Sabel", managerCost: 190000, upgCost: 1.2e6, upgName: "Eco-Fashion Studio", color: "#f97316" },
        { id: 4, name: "Cold-Water Tuna Fleet", icon: "🐟", baseCost: 190000, coeff: 1.17, baseTime: 45, baseRev: 44000, manager: "Capt. Junjun", managerCost: 1.2e6, upgCost: 6.5e6, upgName: "Sashimi-Grade Dock", color: "#0ea5e9" },
        { id: 5, name: "Highland Eco-Lodge", icon: "⛰️", baseCost: 1.5e6, coeff: 1.16, baseTime: 120, baseRev: 350000, manager: "Guide Leo", managerCost: 8.5e6, upgCost: 42e6, upgName: "Canopy Zip-Line Park", color: "#059669" },
        { id: 6, name: "Agri-Drone Co-op", icon: "🚁", baseCost: 12e6, coeff: 1.16, baseTime: 300, baseRev: 3.1e6, manager: "Engr. Paolo", managerCost: 65e6, upgCost: 300e6, upgName: "Autonomous Smart Grid", color: "#6366f1" },
        { id: 7, name: "Micro-Hydro & Solar", icon: "⚡", baseCost: 95e6, coeff: 1.16, baseTime: 780, baseRev: 28e6, manager: "Dir. Nadia", managerCost: 500e6, upgCost: 2.2e9, upgName: "Green Valley Microgrid", color: "#eab308" },
        { id: 8, name: "Cold-Chain Logistics", icon: "🚛", baseCost: 800e6, coeff: 1.15, baseTime: 2100, baseRev: 260e6, manager: "Boss Rey", managerCost: 3.8e9, upgCost: 16e9, upgName: "Rail-to-Port Express", color: "#3b82f6" },
        { id: 9, name: "Container Port Hub", icon: "🚢", baseCost: 7.5e9, coeff: 1.15, baseTime: 4800, baseRev: 4.5e9, manager: "Sec. Helena", managerCost: 35e9, upgCost: 140e9, upgName: "ASEAN Deep-Water Pier", color: "#0d9488" }
      ]
    },
    festival: {
      id: "festival",
      name: "Paskong Pinoy",
      sub: "Limited-Time Festival Event",
      divisor: 75e6,
      rushLabel: "⭐ Simbang Gabi Rush (3×)",
      rushMult: 3,
      rushDur: 10,
      rushCD: 45,
      stages: ["Simbang Gabi Stall", "Parol Street", "Noche Buena Plaza", "Giant Lantern Capital"],
      businesses: [
        { id: 0, name: "Puto Bumbong Cart", icon: "🟣", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Marites", managerCost: 750, upgCost: 4500, upgName: "Muscovado & Cheese", startOwned: 1, color: "#9333ea" },
        { id: 1, name: "Bibingka & Salabat", icon: "🥞", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Obet", managerCost: 4500, upgCost: 32000, upgName: "Salted Egg Special", color: "#f59e0b" },
        { id: 2, name: "Parol Lantern Shop", icon: "⭐", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Tatay Berto", managerCost: 32000, upgCost: 220000, upgName: "LED Capiz Shells", color: "#ef4444" },
        { id: 3, name: "Noche Buena Hamon", icon: "🍖", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Chef Lita", managerCost: 240000, upgCost: 1.5e6, upgName: "Pineapple Honey Glaze", color: "#e11d48" },
        { id: 4, name: "Caroling Barkada", icon: "🎶", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Kuya Mikko", managerCost: 1.8e6, upgCost: 11e6, upgName: "Acoustic Jeepney Tour", color: "#10b981" },
        { id: 5, name: "Giant Lantern Plaza", icon: "🎆", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Tina", managerCost: 16e6, upgCost: 85e6, upgName: "Synchronized Light Show", color: "#fbbf24" }
      ]
    }
  };

  const festUnitsOwned = () => state.islands.festival.owned.reduce((a, b) => a + b, 0);
  const festBizOwned = (idx) => state.islands.festival.owned[idx] || 0;
  const festManagersHired = () => state.islands.festival.managers.filter(Boolean).length;
  const festUpgradesOwned = () => state.islands.festival.upgrades.filter(Boolean).length;

  const FEST_MONTH_ORDER = [
    "sinulog",     // Jan (0)
    "panagbenga",  // Feb (1)
    "arawngdavao", // Mar (2)
    "moriones",    // Apr (3)
    "pahiyas",     // May (4)
    "pintados",    // Jun (5)
    "sandugo",     // Jul (6)
    "kadayawan",   // Aug (7)
    "penafrancia", // Sep (8)
    "masskara",    // Oct (9)
    "higantes",    // Nov (10)
    "pasko"        // Dec (11)
  ];
  const FEST_MONTH_NAMES = {
    sinulog: "January", panagbenga: "February", arawngdavao: "March", moriones: "April",
    pahiyas: "May", pintados: "June", sandugo: "July", kadayawan: "August",
    penafrancia: "September", masskara: "October", higantes: "November", pasko: "December"
  };
  function getCalendarFestIndex(date = new Date()) {
    const tid = FEST_MONTH_ORDER[date.getMonth()];
    const idx = FESTIVAL_ROTATION.findIndex(f => f.id === tid);
    return idx >= 0 ? idx : 0;
  }
  function getNextMonthStartMs(date = new Date()) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 1, 0, 0, 0, 0).getTime();
  }
  const FESTIVAL_TRACKS_BY_THEME = {
    pasko: [
      { id: 0, goal: 100000, label: "₱100K Simbang Gabi", reward: "+₱25K Luzon & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.cash += 25000; state.islands.luzon.lifetimeEarned += 25000; addXp(50); } },
      { id: 1, goal: 30, label: "30 Puto Bumbong", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Pasko Bantay", reward: "+2 Luzon Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.shares += 2; } },
      { id: 3, goal: 1000000, label: "₱1M Aguinaldo", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 40, label: "40 Parol Lanterns", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: () => festBizOwned(2), apply: () => { state.islands.visayas.shares += 3; } },
      { id: 5, goal: 4, label: "4 Noche Upgrades", reward: "+1 Sticker Box & +75 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(75); } },
      { id: 6, goal: 5000000, label: "₱5M Ber-Months", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Pasko Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Pasko Bantay", reward: "+₱1M Luzon Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.cash += 1e6; state.islands.luzon.lifetimeEarned += 1e6; } },
      { id: 9, goal: 25000000, label: "₱25M Misa de Gallo", reward: "+5 Luzon & Visayas Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.visayas.shares += 5; } },
      { id: 10, goal: 500, label: "500 Pasko Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 100000000, label: "₱100M Giant Lantern", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    sinulog: [
      { id: 0, goal: 150000, label: "₱150K Pit Señor!", reward: "+₱35K Visayas & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.cash += 35000; state.islands.visayas.lifetimeEarned += 35000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Street Puso", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(1), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Sinulog Bantay", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.shares += 3; } },
      { id: 3, goal: 1200000, label: "₱1.2M Mango Ave", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Tribal Drums", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 3; } },
      { id: 5, goal: 5, label: "5 Fiesta Upgrades", reward: "+1 Sticker Box & +100 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(100); } },
      { id: 6, goal: 6000000, label: "₱6M Lechon Feast", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Sinulog Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Sinulog Bantay", reward: "+₱1.5M Visayas Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.cash += 1.5e6; state.islands.visayas.lifetimeEarned += 1.5e6; } },
      { id: 9, goal: 30000000, label: "₱30M Grand Parade", reward: "+5 Visayas & Mindanao Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.shares += 5; state.islands.mindanao.shares += 5; } },
      { id: 10, goal: 500, label: "500 Sinulog Units", reward: "+3 Credits & +175 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(175); } },
      { id: 11, goal: 120000000, label: "₱120M Sinulog King", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    pahiyas: [
      { id: 0, goal: 120000, label: "₱120K Harvest Start", reward: "+₱30K Mindanao & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.mindanao.cash += 30000; state.islands.mindanao.lifetimeEarned += 30000; addXp(50); } },
      { id: 1, goal: 50, label: "50 Kiping Wafers", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Harvest Bantay", reward: "+3 Mindanao Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.shares += 3; } },
      { id: 3, goal: 900000, label: "₱900K Habhab Alley", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Lambanog Bars", reward: "+4 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 4; } },
      { id: 5, goal: 4, label: "4 Craft Upgrades", reward: "+1 Sticker Box & +80 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(80); } },
      { id: 6, goal: 4500000, label: "₱4.5M Barrio Bounty", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Harvest Units", reward: "+4 Visayas Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.visayas.shares += 4; } },
      { id: 8, goal: 6, label: "6 Harvest Bantay", reward: "+₱1.2M Mindanao Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.cash += 1.2e6; state.islands.mindanao.lifetimeEarned += 1.2e6; } },
      { id: 9, goal: 20000000, label: "₱20M Kiping Arch", reward: "+5 Luzon & Mindanao Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.mindanao.shares += 5; } },
      { id: 10, goal: 500, label: "500 Harvest Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 80000000, label: "₱80M Lucban Legend", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    panagbenga: [
      { id: 0, goal: 100000, label: "₱100K Bloom Opening", reward: "+₱25K Luzon & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.cash += 25000; state.islands.luzon.lifetimeEarned += 25000; addXp(50); } },
      { id: 1, goal: 30, label: "30 Strawberry Taho", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Baguio Bantay", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.shares += 3; } },
      { id: 3, goal: 1000000, label: "₱1M Session Road", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 40, label: "40 Ube Jam Jars", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: () => festBizOwned(2), apply: () => { state.islands.visayas.shares += 3; } },
      { id: 5, goal: 4, label: "4 Petal Upgrades", reward: "+1 Sticker Box & +75 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(75); } },
      { id: 6, goal: 5000000, label: "₱5M Pine Breeze", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Bloom Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Baguio Bantay", reward: "+₱1M Luzon Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.cash += 1e6; state.islands.luzon.lifetimeEarned += 1e6; } },
      { id: 9, goal: 25000000, label: "₱25M Street Dance", reward: "+5 Luzon & Visayas Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.visayas.shares += 5; } },
      { id: 10, goal: 500, label: "500 Bloom Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 100000000, label: "₱100M Flower Float", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    arawngdavao: [
      { id: 0, goal: 120000, label: "₱120K Civic Kickoff", reward: "+₱30K Mindanao & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.mindanao.cash += 30000; state.islands.mindanao.lifetimeEarned += 30000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Durian Ice Cream", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Dabaw Bantay", reward: "+3 Mindanao Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.shares += 3; } },
      { id: 3, goal: 1100000, label: "₱1.1M Roxas Market", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Waling-Waling", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 3; } },
      { id: 5, goal: 4, label: "4 Civic Upgrades", reward: "+1 Sticker Box & +80 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(80); } },
      { id: 6, goal: 5200000, label: "₱5.2M Eagle Pride", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Dabaw Units", reward: "+4 Visayas Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.visayas.shares += 4; } },
      { id: 8, goal: 6, label: "6 Dabaw Bantay", reward: "+₱1.2M Mindanao Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.cash += 1.2e6; state.islands.mindanao.lifetimeEarned += 1.2e6; } },
      { id: 9, goal: 22000000, label: "₱22M Parada Dabaw", reward: "+5 Luzon & Mindanao Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.mindanao.shares += 5; } },
      { id: 10, goal: 500, label: "500 Dabaw Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 90000000, label: "₱90M Davao Icon", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    moriones: [
      { id: 0, goal: 100000, label: "₱100K Island Vigil", reward: "+₱25K Luzon & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.cash += 25000; state.islands.luzon.lifetimeEarned += 25000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Carved Masks", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(1), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Morion Bantay", reward: "+2 Visayas Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.shares += 2; } },
      { id: 3, goal: 950000, label: "₱950K Boac Plaza", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Arrowroot Tins", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 3; } },
      { id: 5, goal: 4, label: "4 Artisan Upgrades", reward: "+1 Sticker Box & +75 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(75); } },
      { id: 6, goal: 4800000, label: "₱4.8M Centurion March", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Morion Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Morion Bantay", reward: "+₱1M Luzon Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.cash += 1e6; state.islands.luzon.lifetimeEarned += 1e6; } },
      { id: 9, goal: 20000000, label: "₱20M Heritage Stage", reward: "+5 Luzon & Visayas Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.visayas.shares += 5; } },
      { id: 10, goal: 500, label: "500 Morion Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 85000000, label: "₱85M Morion Master", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    pintados: [
      { id: 0, goal: 140000, label: "₱140K Leyte Drumbeat", reward: "+₱32K Visayas & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.cash += 32000; state.islands.visayas.lifetimeEarned += 32000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Binagol Stalls", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Pintados Bantay", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.shares += 3; } },
      { id: 3, goal: 1200000, label: "₱1.2M Tacloban Beat", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 War Drums", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 3; } },
      { id: 5, goal: 5, label: "5 Kasadyaan Upgrades", reward: "+1 Sticker Box & +95 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(95); } },
      { id: 6, goal: 5800000, label: "₱5.8M Torch Dance", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Pintados Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Pintados Bantay", reward: "+₱1.4M Visayas Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.cash += 1.4e6; state.islands.visayas.lifetimeEarned += 1.4e6; } },
      { id: 9, goal: 28000000, label: "₱28M Grand Ritual", reward: "+5 Visayas & Mindanao Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.shares += 5; state.islands.mindanao.shares += 5; } },
      { id: 10, goal: 500, label: "500 Pintados Units", reward: "+3 Credits & +160 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(160); } },
      { id: 11, goal: 110000000, label: "₱110M Pintados Champ", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    sandugo: [
      { id: 0, goal: 130000, label: "₱130K Bohol Treaty", reward: "+₱30K Visayas & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.cash += 30000; state.islands.visayas.lifetimeEarned += 30000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Kalamay Shells", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Sandugo Bantay", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.shares += 3; } },
      { id: 3, goal: 1050000, label: "₱1.1M Peanut Kisses", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Loboc Rafts", reward: "+3 Mindanao Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.mindanao.shares += 3; } },
      { id: 5, goal: 4, label: "4 Heritage Upgrades", reward: "+1 Sticker Box & +85 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(85); } },
      { id: 6, goal: 5100000, label: "₱5.1M River Cruise", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Sandugo Units", reward: "+4 Luzon Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.luzon.shares += 4; } },
      { id: 8, goal: 6, label: "6 Sandugo Bantay", reward: "+₱1.2M Visayas Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.cash += 1.2e6; state.islands.visayas.lifetimeEarned += 1.2e6; } },
      { id: 9, goal: 24000000, label: "₱24M Bay Street", reward: "+5 Visayas & Luzon Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.shares += 5; state.islands.luzon.shares += 5; } },
      { id: 10, goal: 500, label: "500 Sandugo Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 95000000, label: "₱95M Bohol Legend", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    kadayawan: [
      { id: 0, goal: 120000, label: "₱120K Harvest Blessing", reward: "+₱30K Mindanao & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.mindanao.cash += 30000; state.islands.mindanao.lifetimeEarned += 30000; addXp(50); } },
      { id: 1, goal: 50, label: "50 Lanzones Baskets", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Harvest Bantay", reward: "+3 Mindanao Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.shares += 3; } },
      { id: 3, goal: 1000000, label: "₱1M Fruit Row", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 T'nalak Booths", reward: "+4 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 4; } },
      { id: 5, goal: 4, label: "4 Bounty Upgrades", reward: "+1 Sticker Box & +85 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(85); } },
      { id: 6, goal: 4800000, label: "₱4.8M Tablea Feast", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Kadayawan Units", reward: "+4 Visayas Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.visayas.shares += 4; } },
      { id: 8, goal: 6, label: "6 Harvest Bantay", reward: "+₱1.3M Mindanao Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.mindanao.cash += 1.3e6; state.islands.mindanao.lifetimeEarned += 1.3e6; } },
      { id: 9, goal: 23000000, label: "₱23M Indak-Indak", reward: "+5 Mindanao & Luzon Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.mindanao.shares += 5; state.islands.luzon.shares += 5; } },
      { id: 10, goal: 500, label: "500 Kadayawan Units", reward: "+3 Credits & +155 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(155); } },
      { id: 11, goal: 95000000, label: "₱95M Harvest Crown", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    penafrancia: [
      { id: 0, goal: 110000, label: "₱110K Translacion", reward: "+₱28K Luzon & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.cash += 28000; state.islands.luzon.lifetimeEarned += 28000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Pili Nut Stalls", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(0), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Naga Bantay", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.shares += 3; } },
      { id: 3, goal: 950000, label: "₱950K Candle Alley", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Chili Grills", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.visayas.shares += 3; } },
      { id: 5, goal: 4, label: "4 Fluvial Upgrades", reward: "+1 Sticker Box & +80 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(80); } },
      { id: 6, goal: 4600000, label: "₱4.6M Kinalas Rush", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Fluvial Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Naga Bantay", reward: "+₱1.1M Luzon Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.cash += 1.1e6; state.islands.luzon.lifetimeEarned += 1.1e6; } },
      { id: 9, goal: 21000000, label: "₱21M Pagoda Voyage", reward: "+5 Luzon & Visayas Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.visayas.shares += 5; } },
      { id: 10, goal: 500, label: "500 Fluvial Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 88000000, label: "₱88M Bicol Beacon", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    masskara: [
      { id: 0, goal: 150000, label: "₱150K Smile Kickoff", reward: "+₱35K Visayas & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.cash += 35000; state.islands.visayas.lifetimeEarned += 35000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Smiling Masks", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(1), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Bacolod Bantay", reward: "+3 Visayas Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.shares += 3; } },
      { id: 3, goal: 1250000, label: "₱1.2M Inasal Strip", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Neon Percussion", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.luzon.shares += 3; } },
      { id: 5, goal: 5, label: "5 Carnival Upgrades", reward: "+1 Sticker Box & +100 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(100); } },
      { id: 6, goal: 6000000, label: "₱6M Lacson Party", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 MassKara Units", reward: "+4 Mindanao Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.mindanao.shares += 4; } },
      { id: 8, goal: 6, label: "6 Bacolod Bantay", reward: "+₱1.5M Visayas Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.visayas.cash += 1.5e6; state.islands.visayas.lifetimeEarned += 1.5e6; } },
      { id: 9, goal: 30000000, label: "₱30M Electric Parade", reward: "+5 Visayas & Mindanao Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.visayas.shares += 5; state.islands.mindanao.shares += 5; } },
      { id: 10, goal: 500, label: "500 MassKara Units", reward: "+3 Credits & +175 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(175); } },
      { id: 11, goal: 120000000, label: "₱120M MassKara Star", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ],
    higantes: [
      { id: 0, goal: 100000, label: "₱100K Angono March", reward: "+₱25K Luzon & +50 XP", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.cash += 25000; state.islands.luzon.lifetimeEarned += 25000; addXp(50); } },
      { id: 1, goal: 40, label: "40 Paper-Mache Art", reward: "+1 Free Sticker Box", fmt: fmtNum, getCur: () => festBizOwned(1), apply: () => { grantFreeBoxSticker(); } },
      { id: 2, goal: 3, label: "3 Angono Bantay", reward: "+3 Luzon Shares", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.shares += 3; } },
      { id: 3, goal: 900000, label: "₱900K Balaw-Balaw", reward: "+1 Global Trade Credit", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 1; } },
      { id: 4, goal: 30, label: "30 Bamboo Brigades", reward: "+3 Mindanao Shares", fmt: fmtNum, getCur: () => festBizOwned(3), apply: () => { state.islands.mindanao.shares += 3; } },
      { id: 5, goal: 4, label: "4 Puppet Upgrades", reward: "+1 Sticker Box & +75 XP", fmt: fmtNum, getCur: festUpgradesOwned, apply: () => { grantFreeBoxSticker(); addXp(75); } },
      { id: 6, goal: 4500000, label: "₱4.5M Itik Feast", reward: "+2 Global Trade Credits", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.tradeCredits += 2; } },
      { id: 7, goal: 280, label: "280 Higantes Units", reward: "+4 Visayas Shares", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.islands.visayas.shares += 4; } },
      { id: 8, goal: 6, label: "6 Angono Bantay", reward: "+₱1M Luzon Cash", fmt: fmtNum, getCur: festManagersHired, apply: () => { state.islands.luzon.cash += 1e6; state.islands.luzon.lifetimeEarned += 1e6; } },
      { id: 9, goal: 22000000, label: "₱22M Grand Puppet", reward: "+5 Luzon & Visayas Shares", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 5; state.islands.visayas.shares += 5; } },
      { id: 10, goal: 500, label: "500 Higantes Units", reward: "+3 Credits & +150 XP", fmt: fmtNum, getCur: festUnitsOwned, apply: () => { state.tradeCredits += 3; addXp(150); } },
      { id: 11, goal: 85000000, label: "₱85M Higantes Icon", reward: "+10 All Shares & ⭐ Crown", fmt: fmtPeso, getCur: () => state.islands.festival.lifetimeEarned, apply: () => { state.islands.luzon.shares += 10; state.islands.visayas.shares += 10; state.islands.mindanao.shares += 10; state.parolCrown = true; } }
    ]
  };
  function getActiveFestThemeId() {
    const f = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
    return f ? f.id : "pasko";
  }
  function getActiveFestMilestones() {
    return FESTIVAL_TRACKS_BY_THEME[getActiveFestThemeId()] || FESTIVAL_TRACKS_BY_THEME.pasko;
  }
  function getActiveFestClaimed() {
    if (!state.festClaimedByTheme || typeof state.festClaimedByTheme !== "object") {
      state.festClaimedByTheme = Object.fromEntries(FESTIVAL_ROTATION.map(f => [f.id, Array(12).fill(false)]));
    }
    const tid = getActiveFestThemeId();
    const ms = getActiveFestMilestones();
    if (!Array.isArray(state.festClaimedByTheme[tid]) || state.festClaimedByTheme[tid].length !== ms.length) {
      const old = Array.isArray(state.festClaimedByTheme[tid]) ? state.festClaimedByTheme[tid] : [];
      state.festClaimedByTheme[tid] = ms.map((_, i) => Boolean(old[i]));
    }
    return state.festClaimedByTheme[tid];
  }

  const FESTIVAL_ROTATION = [
    {
      id: "pasko",
      emoji: "🎄",
      name: "Paskong Pinoy",
      sub: "Rotating Festival · Nationwide (Dec)",
      rushLabel: "⭐ Simbang Gabi Rush (3×)",
      sky: ["#4c0519", "#881337", "#b45309"],
      stages: ["Simbang Gabi Stall", "Parol Street", "Noche Buena Plaza", "Giant Lantern Capital"],
      businesses: [
        { id: 0, name: "Puto Bumbong Cart", icon: "🟣", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Marites", managerCost: 750, upgCost: 4500, upgName: "Muscovado & Cheese", startOwned: 1, color: "#9333ea" },
        { id: 1, name: "Bibingka & Salabat", icon: "🥞", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Obet", managerCost: 4500, upgCost: 32000, upgName: "Salted Egg Special", color: "#f59e0b" },
        { id: 2, name: "Parol Lantern Shop", icon: "⭐", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Tatay Berto", managerCost: 32000, upgCost: 220000, upgName: "LED Capiz Shells", color: "#ef4444" },
        { id: 3, name: "Noche Buena Hamon", icon: "🍖", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Chef Lita", managerCost: 240000, upgCost: 1.5e6, upgName: "Pineapple Honey Glaze", color: "#e11d48" },
        { id: 4, name: "Caroling Barkada", icon: "🎶", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Kuya Mikko", managerCost: 1.8e6, upgCost: 11e6, upgName: "Acoustic Jeepney Tour", color: "#10b981" },
        { id: 5, name: "Giant Lantern Plaza", icon: "🎆", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Tina", managerCost: 16e6, upgCost: 85e6, upgName: "Synchronized Light Show", color: "#fbbf24" }
      ]
    },
    {
      id: "sinulog",
      emoji: "🥁",
      name: "Sinulog Fiesta",
      sub: "Rotating Festival · Cebu (Jan)",
      rushLabel: "🥁 Pit Señor Rush (3×)",
      sky: ["#1e1b4b", "#701a75", "#ca8a04"],
      stages: ["Candle Booth", "Drum Corps Corner", "Mango Ave Parade", "Grand Sinulog Stadium"],
      businesses: [
        { id: 0, name: "Sinulog Face Paint", icon: "🎨", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Kim", managerCost: 750, upgCost: 4500, upgName: "Glitter Tribal Set", startOwned: 1, color: "#ec4899" },
        { id: 1, name: "Street Puso & BBQ", icon: "🍢", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Kuya Dodong", managerCost: 4500, upgCost: 32000, upgName: "Spicy Cebu Sauce", color: "#f97316" },
        { id: 2, name: "Sinulog Tee Stall", icon: "👕", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Manang Fe", managerCost: 32000, upgCost: 220000, upgName: "Gold Foil Prints", color: "#3b82f6" },
        { id: 3, name: "Tribal Drum Troupe", icon: "🥁", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Coach Jojo", managerCost: 240000, upgCost: 1.5e6, upgName: "Thunder Bass Section", color: "#eab308" },
        { id: 4, name: "Lechon Festival Tent", icon: "🍖", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Chef Rico", managerCost: 1.8e6, upgCost: 11e6, upgName: "Carcar Heritage Pit", color: "#ef4444" },
        { id: 5, name: "Grand Parade Float", icon: "👑", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Dir. Liza", managerCost: 16e6, upgCost: 85e6, upgName: "Golden Sun Arch", color: "#a855f7" }
      ]
    },
    {
      id: "pahiyas",
      emoji: "🌺",
      name: "Pahiyas Harvest",
      sub: "Rotating Festival · Lucban (May)",
      rushLabel: "🌺 Harvest Fiesta Rush (3×)",
      sky: ["#064e3b", "#15803d", "#ca8a04"],
      stages: ["Rice Wafer Table", "Suman Alley", "Kiping House Row", "Grand Harvest Plaza"],
      businesses: [
        { id: 0, name: "Kiping Wafer Stall", icon: "🍃", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Tess", managerCost: 750, upgCost: 4500, upgName: "Rainbow Rice Dye", startOwned: 1, color: "#10b981" },
        { id: 1, name: "Lucban Longganisa", icon: "🌭", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Tony", managerCost: 4500, upgCost: 32000, upgName: "Garlic Herb Links", color: "#f97316" },
        { id: 2, name: "Pancit Habhab Cart", icon: "🍜", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Lola Rosa", managerCost: 32000, upgCost: 220000, upgName: "Fresh Banana Leaves", color: "#84cc16" },
        { id: 3, name: "Lambanog Tasting Bar", icon: "🥥", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Kuya Arvin", managerCost: 240000, upgCost: 1.5e6, upgName: "Bubblegum & Mango", color: "#06b6d4" },
        { id: 4, name: "Bamboo Craft Market", icon: "🧺", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Tatay Enteng", managerCost: 1.8e6, upgCost: 11e6, upgName: "Woven Sun Hats", color: "#d97706" },
        { id: 5, name: "Kiping Arch Mansion", icon: "🌺", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Arch. Bea", managerCost: 16e6, upgCost: 85e6, upgName: "Prize-Winning Facade", color: "#ec4899" }
      ]
    },
    {
      id: "panagbenga",
      emoji: "🌸",
      name: "Panagbenga Bloom",
      sub: "Rotating Festival · Baguio (Feb)",
      rushLabel: "🌸 Petal Parade Rush (3×)",
      sky: ["#831843", "#be185d", "#fbbf24"],
      stages: ["Session Road Cart", "Burnham Flower Stall", "Mines View Alley", "Grand Bloom Plaza"],
      businesses: [
        { id: 0, name: "Strawberry Taho", icon: "🍓", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Grace", managerCost: 750, upgCost: 4500, upgName: "La Trinidad Jam", startOwned: 1, color: "#ec4899" },
        { id: 1, name: "Baguio Bouquet", icon: "🌸", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Manang Lorie", managerCost: 4500, upgCost: 32000, upgName: "Everlasting Arch", color: "#f472b6" },
        { id: 2, name: "Ube Jam Jar", icon: "💜", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Kuya Rico", managerCost: 32000, upgCost: 220000, upgName: "Good Shepherd Batch", color: "#9333ea" },
        { id: 3, name: "Cordillera Weave", icon: "🧶", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Lola Minda", managerCost: 240000, upgCost: 1.5e6, upgName: "Handwoven Shawls", color: "#e11d48" },
        { id: 4, name: "Floral Street Parade", icon: "🎺", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Coach Dan", managerCost: 1.8e6, upgCost: 11e6, upgName: "Golden Brass Corps", color: "#f59e0b" },
        { id: 5, name: "Grand Flower Float", icon: "🌺", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Ben", managerCost: 16e6, upgCost: 85e6, upgName: "10,000 Roses Crown", color: "#fb7185" }
      ]
    },
    {
      id: "arawngdavao",
      emoji: "🌿",
      name: "Araw ng Dabaw",
      sub: "Rotating Festival · Davao (Mar)",
      rushLabel: "🌿 Civic Fiesta Rush (3×)",
      sky: ["#064e3b", "#047857", "#f59e0b"],
      stages: ["Roxas Kiosk", "Orchard Walkway", "San Pedro Square", "Eagle Civic Arena"],
      businesses: [
        { id: 0, name: "Durian Ice Cream", icon: "🍈", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Joy", managerCost: 750, upgCost: 4500, upgName: "Puyat Cream Scoop", startOwned: 1, color: "#84cc16" },
        { id: 1, name: "Pomelo Crate Cart", icon: "🍊", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Cardo", managerCost: 4500, upgCost: 32000, upgName: "Sweet Pink Export", color: "#f97316" },
        { id: 2, name: "Kinilaw Grill", icon: "🐟", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Chef Aris", managerCost: 32000, upgCost: 220000, upgName: "Tabon-Tabon Mix", color: "#0ea5e9" },
        { id: 3, name: "Waling-Waling Stand", icon: "🪷", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Manang Fe", managerCost: 240000, upgCost: 1.5e6, upgName: "Orchid Showcase", color: "#c026d3" },
        { id: 4, name: "Civic Brass Band", icon: "🎷", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Dir. Marco", managerCost: 1.8e6, upgCost: 11e6, upgName: "City Hall Fanfare", color: "#eab308" },
        { id: 5, name: "Parada Dabaw Float", icon: "🏛️", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Gov. Elena", managerCost: 16e6, upgCost: 85e6, upgName: "Golden Eagle Arch", color: "#10b981" }
      ]
    },
    {
      id: "moriones",
      emoji: "🎭",
      name: "Moriones Lent",
      sub: "Rotating Festival · Marinduque (Apr)",
      rushLabel: "🎭 Centurion March Rush (3×)",
      sky: ["#450a0a", "#991b1b", "#d97706"],
      stages: ["Boac Village Lane", "Carver's Courtyard", "Centurion Street", "Marinduque Grand Stage"],
      businesses: [
        { id: 0, name: "Bibingka Leaf Stall", icon: "🥞", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Nita", managerCost: 750, upgCost: 4500, upgName: "Smoky Banana Wrap", startOwned: 1, color: "#d97706" },
        { id: 1, name: "Carved Mask Booth", icon: "🎭", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Tatay Ruben", managerCost: 4500, upgCost: 32000, upgName: "Dapdap Wood Finish", color: "#dc2626" },
        { id: 2, name: "Calamansi Cooler", icon: "🍋", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Kuya Jayson", managerCost: 32000, upgCost: 220000, upgName: "Honey Ginger Twist", color: "#eab308" },
        { id: 3, name: "Arrowroot Cookie Tin", icon: "🍪", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Lola Beth", managerCost: 240000, upgCost: 1.5e6, upgName: "Uraro Heritage Box", color: "#b45309" },
        { id: 4, name: "Centurion Procession", icon: "🛡️", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Capt. Romy", managerCost: 1.8e6, upgCost: 11e6, upgName: "Bronze Helmet Corps", color: "#7f1d1d" },
        { id: 5, name: "Plaza Passion Stage", icon: "⛪", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Dir. Tomas", managerCost: 16e6, upgCost: 85e6, upgName: "Grand Amphitheater", color: "#f59e0b" }
      ]
    },
    {
      id: "pintados",
      emoji: "🔥",
      name: "Pintados-Kasadyaan",
      sub: "Rotating Festival · Leyte (Jun)",
      rushLabel: "🔥 War Drum Rush (3×)",
      sky: ["#431407", "#c2410c", "#facc15"],
      stages: ["Binagol Corner", "Tribal Art Row", "Tacloban Drum Strip", "Pintados Grand Arena"],
      businesses: [
        { id: 0, name: "Binagol Sweet Stall", icon: "🥥", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Luz", managerCost: 750, upgCost: 4500, upgName: "Taro & Cream Shell", startOwned: 1, color: "#b45309" },
        { id: 1, name: "Henna Body Art", icon: "🖌️", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Kuya Miko", managerCost: 4500, upgCost: 32000, upgName: "Ancient Ink Pattern", color: "#ea580c" },
        { id: 2, name: "Moron Chocolate Roll", icon: "🍫", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Manang Remy", managerCost: 32000, upgCost: 220000, upgName: "Tablea Marble Swirl", color: "#78350f" },
        { id: 3, name: "War Drum Ensemble", icon: "🥁", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Coach Tony", managerCost: 240000, upgCost: 1.5e6, upgName: "Leyte Thunder Beats", color: "#dc2626" },
        { id: 4, name: "Torchlit Street Dance", icon: "🔥", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Dir. Paulo", managerCost: 1.8e6, upgCost: 11e6, upgName: "Firework Choreography", color: "#f97316" },
        { id: 5, name: "Pintados Grand Arena", icon: "👑", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Gov. Mara", managerCost: 16e6, upgCost: 85e6, upgName: "Golden Warrior Crown", color: "#facc15" }
      ]
    },
    {
      id: "sandugo",
      emoji: "⛵",
      name: "Sandugo Heritage",
      sub: "Rotating Festival · Bohol (Jul)",
      rushLabel: "⛵ River Cruise Rush (3×)",
      sky: ["#0c4a6e", "#0284c7", "#fcd34d"],
      stages: ["Kalamay Stand", "Loboc River Dock", "Treaty Boulevard", "Tagbilaran Bay Plaza"],
      businesses: [
        { id: 0, name: "Kalamay Shell Stall", icon: "🥥", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Celia", managerCost: 750, upgCost: 4500, upgName: "Jagna Sealed Duo", startOwned: 1, color: "#0ea5e9" },
        { id: 1, name: "Peanut Kisses Shop", icon: "🥜", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Rudy", managerCost: 4500, upgCost: 32000, upgName: "Chocolate Hill Box", color: "#d97706" },
        { id: 2, name: "Tarsier Souvenir Hub", icon: "🐒", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Kuya Neil", managerCost: 32000, upgCost: 220000, upgName: "Eco Plush Series", color: "#0891b2" },
        { id: 3, name: "Loboc River Raft", icon: "⛵", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Capt. Boyet", managerCost: 240000, upgCost: 1.5e6, upgName: "Floating Buffet Band", color: "#0284c7" },
        { id: 4, name: "Blood Compact Mural", icon: "🎨", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Maestro Jun", managerCost: 1.8e6, upgCost: 11e6, upgName: "Bronze Heritage Art", color: "#6366f1" },
        { id: 5, name: "Tagbilaran Bay Parade", icon: "🎆", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Cora", managerCost: 16e6, upgCost: 85e6, upgName: "Fireworks Over Sea", color: "#38bdf8" }
      ]
    },
    {
      id: "kadayawan",
      emoji: "🍇",
      name: "Kadayawan Bounty",
      sub: "Rotating Festival · Davao (Aug)",
      rushLabel: "🍇 Abundance Rush (3×)",
      sky: ["#3b0764", "#15803d", "#facc15"],
      stages: ["Fruit Stand Row", "Tablea Roasting Yard", "Indak-Indak Avenue", "Kadayawan Grand Plaza"],
      businesses: [
        { id: 0, name: "Lanzones Basket", icon: "🍇", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Rose", managerCost: 750, upgCost: 4500, upgName: "Camiguin Honey Crate", startOwned: 1, color: "#a855f7" },
        { id: 1, name: "Mangosteen Stand", icon: "🟣", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Boy", managerCost: 4500, upgCost: 32000, upgName: "Queen Fruit Pack", color: "#7e22ce" },
        { id: 2, name: "Cacao Tablea Roaster", icon: "☕", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Lola Nena", managerCost: 32000, upgCost: 220000, upgName: "Single-Estate Sikwate", color: "#b45309" },
        { id: 3, name: "T'nalak Craft Booth", icon: "🧵", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Ate Sabel", managerCost: 240000, upgCost: 1.5e6, upgName: "Dreamweaver Loom", color: "#dc2626" },
        { id: 4, name: "Indak-Indak Troupe", icon: "💃", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Coach Rey", managerCost: 1.8e6, upgCost: 11e6, upgName: "Golden Harvest Dance", color: "#16a34a" },
        { id: 5, name: "Floral Harvest Float", icon: "🌻", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Dir. Tina", managerCost: 16e6, upgCost: 85e6, upgName: "Sunflower Pavilion", color: "#eab308" }
      ]
    },
    {
      id: "penafrancia",
      emoji: "🕯️",
      name: "Peñafrancia Fluvial",
      sub: "Rotating Festival · Naga / Bicol (Sep)",
      rushLabel: "🕯️ Fluvial Light Rush (3×)",
      sky: ["#1e1b4b", "#3730a3", "#f59e0b"],
      stages: ["Pili Brittle Cart", "Candlelight Pier", "Bicol River Bank", "Basilica Light Plaza"],
      businesses: [
        { id: 0, name: "Pili Nut Brittle", icon: "🌰", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Marilou", managerCost: 750, upgCost: 4500, upgName: "Crispy Sugar Glaze", startOwned: 1, color: "#d97706" },
        { id: 1, name: "Kinalas Noodle Bowl", icon: "🍜", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Mang Dodong", managerCost: 4500, upgCost: 32000, upgName: "Naga Special Broth", color: "#ef4444" },
        { id: 2, name: "Glowing Candle Stall", icon: "🕯️", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Manang Pilar", managerCost: 32000, upgCost: 220000, upgName: "Gold Wax Votives", color: "#facc15" },
        { id: 3, name: "Chili Express Grill", icon: "🌶️", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Chef Alvin", managerCost: 240000, upgCost: 1.5e6, upgName: "Siling Labuyo Glaze", color: "#dc2626" },
        { id: 4, name: "Pagoda River Crew", icon: "🛶", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Capt. Nonoy", managerCost: 1.8e6, upgCost: 11e6, upgName: "Illuminated Voyadores", color: "#3b82f6" },
        { id: 5, name: "Basilica Light Plaza", icon: "✨", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Rector Luis", managerCost: 16e6, upgCost: 85e6, upgName: "Thousand Lantern Sky", color: "#fbbf24" }
      ]
    },
    {
      id: "masskara",
      emoji: "😊",
      name: "MassKara Carnival",
      sub: "Rotating Festival · Bacolod (Oct)",
      rushLabel: "😊 Electric Smile Rush (3×)",
      sky: ["#581c87", "#db2777", "#fde047"],
      stages: ["Inasal Corner", "Mask Maker Row", "Lacson Neon Strip", "MassKara Grand Stage"],
      businesses: [
        { id: 0, name: "Chicken Inasal Grill", icon: "🍗", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Kuya Toto", managerCost: 750, upgCost: 4500, upgName: "Annatto Chicken Oil", startOwned: 1, color: "#f97316" },
        { id: 1, name: "Smiling Mask Cart", icon: "😊", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Ate Bea", managerCost: 4500, upgCost: 32000, upgName: "LED Feather Crown", color: "#facc15" },
        { id: 2, name: "Napoleones Pastry Box", icon: "🧁", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Manang Gina", managerCost: 32000, upgCost: 220000, upgName: "Silky Sugar Layer", color: "#ec4899" },
        { id: 3, name: "Neon Street Percussion", icon: "🥁", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Coach Vince", managerCost: 240000, upgCost: 1.5e6, upgName: "Bass Glow Drums", color: "#a855f7" },
        { id: 4, name: "Electric MassKara Crew", icon: "🎉", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Dir. Kim", managerCost: 1.8e6, upgCost: 11e6, upgName: "Laser Costume Suite", color: "#06b6d4" },
        { id: 5, name: "Lacson Grand Carnival", icon: "🎆", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Chito", managerCost: 16e6, upgCost: 85e6, upgName: "City of Smiles Dome", color: "#fbbf24" }
      ]
    },
    {
      id: "higantes",
      emoji: "🗿",
      name: "Higantes Fiesta",
      sub: "Rotating Festival · Angono, Rizal (Nov)",
      rushLabel: "🗿 Giant Parade Rush (3×)",
      sky: ["#0f172a", "#0369a1", "#f59e0b"],
      stages: ["Balaw-Balaw Stand", "Artist Studio Alley", "Puppet Boulevard", "Angono Town Plaza"],
      businesses: [
        { id: 0, name: "Balaw-Balaw Dip", icon: "🦐", baseCost: 40, coeff: 1.13, baseTime: 1.2, baseRev: 10, manager: "Ate Cora", managerCost: 750, upgCost: 4500, upgName: "Buro Signature Jar", startOwned: 1, color: "#0ea5e9" },
        { id: 1, name: "Paper-Mache Workshop", icon: "🎨", baseCost: 450, coeff: 1.15, baseTime: 3.5, baseRev: 95, manager: "Tatay Vic", managerCost: 4500, upgCost: 32000, upgName: "Glossy Mural Paint", color: "#f97316" },
        { id: 2, name: "Itik Adobo Bistro", icon: "🦆", baseCost: 4200, coeff: 1.16, baseTime: 8, baseRev: 750, manager: "Chef Jun", managerCost: 32000, upgCost: 220000, upgName: "Crispy Garlic Duck", color: "#d97706" },
        { id: 3, name: "Bamboo Pole Brigade", icon: "🎋", baseCost: 38000, coeff: 1.16, baseTime: 18, baseRev: 6200, manager: "Kuya Bert", managerCost: 240000, upgCost: 1.5e6, upgName: "Painted Banner Poles", color: "#16a34a" },
        { id: 4, name: "Giant Puppet Troupe", icon: "🗿", baseCost: 360000, coeff: 1.15, baseTime: 40, baseRev: 52000, manager: "Maestro Leo", managerCost: 1.8e6, upgCost: 11e6, upgName: "12-Foot Kings & Queens", color: "#2563eb" },
        { id: 5, name: "Town Plaza Grand March", icon: "👑", baseCost: 3.5e6, coeff: 1.15, baseTime: 90, baseRev: 460000, manager: "Mayor Remy", managerCost: 16e6, upgCost: 85e6, upgName: "Art Capital Monument", color: "#eab308" }
      ]
    }
  ];

  const STICKERS = [
    // Set 1: Street Flavors (10)
    { id: "taho", icon: "🥤", name: "Golden Taho", set: "Street Flavors", rarity: "Common", profitPct: 5, speedPct: 0 },
    { id: "halo", icon: "🍧", name: "Supreme Halo-Halo", set: "Street Flavors", rarity: "Common", profitPct: 5, speedPct: 0 },
    { id: "isaw", icon: "🍢", name: "Midnight Isaw", set: "Street Flavors", rarity: "Common", profitPct: 5, speedPct: 0 },
    { id: "ube", icon: "🧋", name: "Ube Pearl Cup", set: "Street Flavors", rarity: "Rare", profitPct: 10, speedPct: 5 },
    { id: "kwekkwek", icon: "🟠", name: "Kwek-Kwek Skewer", set: "Street Flavors", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "fishball", icon: "🍡", name: "Fishball Cart", set: "Street Flavors", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "balut", icon: "🥚", name: "Balut Basket", set: "Street Flavors", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "turon", icon: "🍌", name: "Caramel Turon", set: "Street Flavors", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "sorbetes", icon: "🍦", name: "Dirty Ice Cream", set: "Street Flavors", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "mangga", icon: "🥭", name: "Mangga & Bagoong", set: "Street Flavors", rarity: "Rare", profitPct: 4, speedPct: 1 },

    // Set 2: Icons & Rides (10)
    { id: "jeep", icon: "🚌", name: "Neon E-Jeep", set: "Icons & Rides", rarity: "Common", profitPct: 0, speedPct: 5 },
    { id: "bangka", icon: "⛵", name: "Cove Bangka", set: "Icons & Rides", rarity: "Common", profitPct: 0, speedPct: 5 },
    { id: "sarisari", icon: "🏪", name: "24/7 Sari-Sari", set: "Icons & Rides", rarity: "Rare", profitPct: 10, speedPct: 5 },
    { id: "sun", icon: "☀️", name: "Eight-Ray Sun", set: "Icons & Rides", rarity: "Mythic", profitPct: 20, speedPct: 10 },
    { id: "trike", icon: "🛺", name: "Chrome Tricycle", set: "Icons & Rides", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "kalesa", icon: "🐎", name: "Intramuros Kalesa", set: "Icons & Rides", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "habal", icon: "🛵", name: "Habal-Habal Ride", set: "Icons & Rides", rarity: "Common", profitPct: 0, speedPct: 2 },
    { id: "pedicab", icon: "🚲", name: "Pedicab Express", set: "Icons & Rides", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "vinta", icon: "🛶", name: "Zamboanga Vinta", set: "Icons & Rides", rarity: "Mythic", profitPct: 8, speedPct: 3 },
    { id: "roro", icon: "⛴️", name: "Inter-Island RoRo", set: "Icons & Rides", rarity: "Rare", profitPct: 3, speedPct: 2 },

    // Set 3: Fiesta & Heritage (10)
    { id: "parol", icon: "⭐", name: "Capiz Parol", set: "Fiesta & Heritage", rarity: "Rare", profitPct: 10, speedPct: 5 },
    { id: "drum", icon: "🥁", name: "Sinulog Drum", set: "Fiesta & Heritage", rarity: "Rare", profitPct: 10, speedPct: 5 },
    { id: "kiping", icon: "🌺", name: "Lucban Kiping", set: "Fiesta & Heritage", rarity: "Rare", profitPct: 10, speedPct: 5 },
    { id: "eagle", icon: "🦅", name: "Golden Agila", set: "Fiesta & Heritage", rarity: "Mythic", profitPct: 25, speedPct: 10 },
    { id: "ati", icon: "🎭", name: "Ati-Atihan Mask", set: "Fiesta & Heritage", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "masskara", icon: "😊", name: "MassKara Smile", set: "Fiesta & Heritage", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "higantes", icon: "🗿", name: "Angono Higantes", set: "Fiesta & Heritage", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "panagbenga", icon: "🌸", name: "Panagbenga Float", set: "Fiesta & Heritage", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "kadayawan", icon: "🍇", name: "Kadayawan Bounty", set: "Fiesta & Heritage", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "banderitas", icon: "🎊", name: "Fiesta Banderitas", set: "Fiesta & Heritage", rarity: "Mythic", profitPct: 7, speedPct: 3 },

    // Set 4: Lutong Bahay (10)
    { id: "adobo", icon: "🍗", name: "Classic Adobo", set: "Lutong Bahay", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "sinigang", icon: "🍲", name: "Pork Sinigang", set: "Lutong Bahay", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "lechon", icon: "🍖", name: "Crispy Lechon", set: "Lutong Bahay", rarity: "Mythic", profitPct: 8, speedPct: 2 },
    { id: "karekare", icon: "🥘", name: "Peanut Kare-Kare", set: "Lutong Bahay", rarity: "Rare", profitPct: 3, speedPct: 1 },
    { id: "pancit", icon: "🍜", name: "Long-Life Pancit", set: "Lutong Bahay", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "lumpia", icon: "🥟", name: "Lumpia Shanghai", set: "Lutong Bahay", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "bicolex", icon: "🌶️", name: "Bicol Express", set: "Lutong Bahay", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "bulalo", icon: "🥣", name: "Tagaytay Bulalo", set: "Lutong Bahay", rarity: "Rare", profitPct: 3, speedPct: 1 },
    { id: "sisig", icon: "🍳", name: "Sizzling Sisig", set: "Lutong Bahay", rarity: "Rare", profitPct: 4, speedPct: 2 },
    { id: "arroz", icon: "🍚", name: "Rainy Arroz Caldo", set: "Lutong Bahay", rarity: "Common", profitPct: 1, speedPct: 1 },

    // Set 5: Kakanin & Sweets (10)
    { id: "bibingka", icon: "🥞", name: "Bibingka Glow", set: "Kakanin & Sweets", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "putobumbong", icon: "🟣", name: "Puto Bumbong", set: "Kakanin & Sweets", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "suman", icon: "🎋", name: "Suman Malagkit", set: "Kakanin & Sweets", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "ensaymada", icon: "🧁", name: "Gold Ensaymada", set: "Kakanin & Sweets", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "lecheflan", icon: "🍮", name: "Silky Leche Flan", set: "Kakanin & Sweets", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "pandesal", icon: "🥖", name: "Hot Pandesal", set: "Kakanin & Sweets", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "polvoron", icon: "🍪", name: "Tin Polvoron", set: "Kakanin & Sweets", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "ubehalaya", icon: "💜", name: "Ube Halaya Jar", set: "Kakanin & Sweets", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "bukopie", icon: "🥧", name: "Laguna Buko Pie", set: "Kakanin & Sweets", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "pastillas", icon: "🍬", name: "Pastillas Wrap", set: "Kakanin & Sweets", rarity: "Common", profitPct: 1, speedPct: 1 },

    // Set 6: Island Wonders (10)
    { id: "mayon", icon: "🌋", name: "Mayon Cone", set: "Island Wonders", rarity: "Mythic", profitPct: 10, speedPct: 3 },
    { id: "choco", icon: "⛰️", name: "Chocolate Hills", set: "Island Wonders", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "taal", icon: "🏝️", name: "Taal Lake View", set: "Island Wonders", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "banaue", icon: "🌾", name: "Banaue Terraces", set: "Island Wonders", rarity: "Mythic", profitPct: 8, speedPct: 3 },
    { id: "puerto", icon: "🕳️", name: "Underground River", set: "Island Wonders", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "elnido", icon: "🏖️", name: "El Nido Lagoon", set: "Island Wonders", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "tubbataha", icon: "🐠", name: "Tubbataha Reef", set: "Island Wonders", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "mtapo", icon: "🏔️", name: "Mt. Apo Summit", set: "Island Wonders", rarity: "Mythic", profitPct: 9, speedPct: 2 },
    { id: "batanes", icon: "🏠", name: "Batanes Stone", set: "Island Wonders", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "siargao", icon: "🏄", name: "Siargao Cloud 9", set: "Island Wonders", rarity: "Rare", profitPct: 3, speedPct: 2 },

    // Set 7: Wildlife & Flora (10)
    { id: "tarsier", icon: "🐒", name: "Bohol Tarsier", set: "Wildlife & Flora", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "tamaraw", icon: "🐃", name: "Mindoro Tamaraw", set: "Wildlife & Flora", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "carabao", icon: "🐂", name: "Carabao Buddy", set: "Wildlife & Flora", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "pawikan", icon: "🐢", name: "Pawikan Turtle", set: "Wildlife & Flora", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "butanding", icon: "🐋", name: "Donsol Butanding", set: "Wildlife & Flora", rarity: "Mythic", profitPct: 8, speedPct: 3 },
    { id: "sampaguita", icon: "🤍", name: "Sampaguita Lei", set: "Wildlife & Flora", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "narra", icon: "🌳", name: "Golden Narra", set: "Wildlife & Flora", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "waling", icon: "🪷", name: "Waling-Waling", set: "Wildlife & Flora", rarity: "Rare", profitPct: 3, speedPct: 1 },
    { id: "durian", icon: "🍈", name: "Davao Durian", set: "Wildlife & Flora", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "maya", icon: "🐦", name: "Maya Songbird", set: "Wildlife & Flora", rarity: "Common", profitPct: 1, speedPct: 1 },

    // Set 8: Laro ng Lahi (10)
    { id: "tsinelas", icon: "🩴", name: "Tsinelas Aim", set: "Laro ng Lahi", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "sipa", icon: "🪶", name: "Sipa Shuttle", set: "Laro ng Lahi", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "sungka", icon: "🐚", name: "Sungka Board", set: "Laro ng Lahi", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "trumpo", icon: "🌀", name: "Trumpo Spin", set: "Laro ng Lahi", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "saranggola", icon: "🪁", name: "Summer Kite", set: "Laro ng Lahi", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "holen", icon: "🔮", name: "Lucky Holen", set: "Laro ng Lahi", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "teks", icon: "🃏", name: "Vintage Teks", set: "Laro ng Lahi", rarity: "Rare", profitPct: 3, speedPct: 1 },
    { id: "tinik", icon: "🦘", name: "Luksong Tinik", set: "Laro ng Lahi", rarity: "Common", profitPct: 0, speedPct: 2 },
    { id: "piko", icon: "🖍️", name: "Chalk Piko", set: "Laro ng Lahi", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "patintero", icon: "🏃", name: "Patintero Dash", set: "Laro ng Lahi", rarity: "Common", profitPct: 0, speedPct: 2 },

    // Set 9: Music & Craft (10)
    { id: "guitar", icon: "🎸", name: "Cebu Guitar", set: "Music & Craft", rarity: "Rare", profitPct: 4, speedPct: 2 },
    { id: "bandurria", icon: "🎻", name: "Bandurria Sound", set: "Music & Craft", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "kulintang", icon: "🔔", name: "Kulintang Gong", set: "Music & Craft", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "tinikling", icon: "🥢", name: "Bamboo Tinikling", set: "Music & Craft", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "rattan", icon: "🧺", name: "Rattan Basket", set: "Music & Craft", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "chime", icon: "🎐", name: "Capiz Windchime", set: "Music & Craft", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "inabel", icon: "🧵", name: "Ilocos Inabel", set: "Music & Craft", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "tnalak", icon: "🧶", name: "Dream T'nalak", set: "Music & Craft", rarity: "Mythic", profitPct: 8, speedPct: 2 },
    { id: "barong", icon: "👔", name: "Piña Barong", set: "Music & Craft", rarity: "Rare", profitPct: 3, speedPct: 1 },
    { id: "baybayin", icon: "📜", name: "Baybayin Scroll", set: "Music & Craft", rarity: "Mythic", profitPct: 9, speedPct: 3 },

    // Set 10: Modern Diskarte (10)
    { id: "sukicard", icon: "💳", name: "VIP Suki Card", set: "Modern Diskarte", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "timbangan", icon: "⚖️", name: "Palengke Scale", set: "Modern Diskarte", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "alkansya", icon: "🐷", name: "Gold Alkansya", set: "Modern Diskarte", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "baryapouch", icon: "🪙", name: "Barya Pouch", set: "Modern Diskarte", rarity: "Common", profitPct: 2, speedPct: 0 },
    { id: "solar", icon: "🔋", name: "Solar Roof", set: "Modern Diskarte", rarity: "Common", profitPct: 1, speedPct: 1 },
    { id: "drone", icon: "🚁", name: "Drone Courier", set: "Modern Diskarte", rarity: "Rare", profitPct: 3, speedPct: 2 },
    { id: "ewallet", icon: "📱", name: "Tap E-Wallet", set: "Modern Diskarte", rarity: "Common", profitPct: 1, speedPct: 2 },
    { id: "barako", icon: "☕", name: "Kapeng Barako", set: "Modern Diskarte", rarity: "Common", profitPct: 2, speedPct: 1 },
    { id: "plaza", icon: "🏛️", name: "Town Plaza", set: "Modern Diskarte", rarity: "Rare", profitPct: 4, speedPct: 1 },
    { id: "legend", icon: "👑", name: "Barya Legend", set: "Modern Diskarte", rarity: "Mythic", profitPct: 12, speedPct: 5 }
  ];

  const CUSTOM_SVG = {
    "⚡": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="18" fill="#fef08a" stroke="#854d0e" stroke-width="2.6"/><path d="M27 8L14 26h10l-3 14 14-19H25l2-13Z" fill="#f59e0b" stroke="#451a03" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    "⛰️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="35" cy="12" r="5" fill="#fde047" stroke="#854d0e" stroke-width="2"/><path d="M4 39L19 13l9 15 6-9 10 20Z" fill="#15803d" stroke="#14532d" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 13l4.5 7.5-3.5 2-2-2.5-3 2.5-1.5-2Z" fill="#ecfdf5"/><path d="M17 39l7-11 7 11Z" fill="#92400e" stroke="#451a03" stroke-width="2.2" stroke-linejoin="round"/><rect x="22.5" y="33" width="3" height="6" fill="#fef08a"/></svg>`,
    "⛴️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M4 38c4 2 8-2 12 0s8-2 12 0 8-2 12 0 4 0 4 0" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/><path d="M6 26h36l-4 10H10Z" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 31h32" stroke="#ef4444" stroke-width="2.8"/><rect x="13" y="16" width="22" height="10" rx="2" fill="#38bdf8" stroke="#1e3a8a" stroke-width="2.4"/><rect x="17" y="19" width="4" height="4" rx="0.8" fill="#fef08a"/><rect x="23" y="19" width="4" height="4" rx="0.8" fill="#fef08a"/><rect x="29" y="19" width="4" height="4" rx="0.8" fill="#fef08a"/><rect x="20" y="9" width="8" height="7" rx="1.5" fill="#f97316" stroke="#7c2d12" stroke-width="2.2"/></svg>`,
    "🌭": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-28 24 24)"><rect x="6" y="17" width="36" height="14" rx="7" fill="#fde68a" stroke="#78350f" stroke-width="2.6"/><rect x="4" y="19.5" width="40" height="9" rx="4.5" fill="#b91c1c" stroke="#450a0a" stroke-width="2.4"/><path d="M11 24c2.5-3 5-3 7.5 0s5 3 7.5 0 5-3 7.5 0 3.5 1 4.5 0" fill="none" stroke="#facc15" stroke-width="2.8" stroke-linecap="round"/></g><path d="M16 11c0-2.5 2-4 2-6m10 5c0-2 1.5-3.5 1.5-5" stroke="#a8a29e" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🍃": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M9 37C8 19 21 8 40 9c1 19-10 32-28 31a4 4 0 0 1-3-3Z" fill="#22c55e" stroke="#14532d" stroke-width="2.8" stroke-linejoin="round"/><path d="M10 38L33 15" stroke="#bbf7d0" stroke-width="2.6" stroke-linecap="round"/><path d="M21 27l7 1m-1-7l-1-7m-10 17l-1-6" stroke="#14532d" stroke-width="2" stroke-linecap="round"/></svg>`,
    "🍈": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 5v7" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/><path d="M24 10l4 3 5-1 1 5 5 2-2 5 4 4-4 4 2 5-5 2-1 5-5-1-4 3-4-3-5 1-1-5-5-2 2-5-4-4 4-4-2-5 5-2 1-5 5 1Z" fill="#84cc16" stroke="#365314" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="24" cy="27" rx="10" ry="11" fill="#a3e635" opacity="0.65"/><path d="M20 22l2 2m4-4l2 2m-8 8l2 2m6-2l2 2m-5-5l2 2" stroke="#365314" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🍖": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M31 15l8-8a3 3 0 0 1 4 4l-8 8Z" fill="#fef3c7" stroke="#78350f" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="28" r="13" fill="#b45309" stroke="#451a03" stroke-width="2.8"/><ellipse cx="19" cy="27" rx="8" ry="7" fill="#d97706" opacity="0.7"/><circle cx="16" cy="24" r="3" fill="#fef08a" opacity="0.45"/><path d="M12 31c3 3 9 4 13 2" fill="none" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🍜": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M26 17L41 7m-10 12L42 13" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/><path d="M14 21c1-4 5-6 10-6s9 2 10 6" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/><path d="M17 21c2-2 5-3 7-3s5 1 7 3" fill="none" stroke="#facc15" stroke-width="2.8" stroke-linecap="round"/><path d="M7 22h34v4c0 8.5-7.5 15-17 15S7 34.5 7 26v-4Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 27h26" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/><rect x="17" y="40" width="14" height="3" rx="1.5" fill="#991b1b"/></svg>`,
    "🎄": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="36" width="8" height="7" rx="1.5" fill="#78350f" stroke="#451a03" stroke-width="2.4"/><path d="M24 10L10 36h28Z" fill="#16a34a" stroke="#14532d" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 10L13 28h22Z" fill="#22c55e"/><circle cx="24" cy="9" r="4" fill="#fde047" stroke="#854d0e" stroke-width="2.2"/><circle cx="20" cy="23" r="2.3" fill="#ef4444"/><circle cx="28" cy="27" r="2.3" fill="#facc15"/><circle cx="17" cy="32" r="2.3" fill="#38bdf8"/><circle cx="30" cy="33" r="2.1" fill="#f43f5e"/></svg>`,
    "🎆": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="18" fill="#1e1b4b" stroke="#312e81" stroke-width="2.6"/><path d="M24 9v6m0 18v6M9 24h6m18 0h6m-24-11 4 4m14 14 4 4m0-22-4 4m-14 14-4 4" stroke="#facc15" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="24" r="4.5" fill="#fb7185" stroke="#fff" stroke-width="1.8"/><circle cx="15" cy="14" r="2" fill="#38bdf8"/><circle cx="35" cy="16" r="2" fill="#4ade80"/><circle cx="14" cy="34" r="2" fill="#fde047"/><circle cx="33" cy="35" r="2" fill="#c084fc"/></svg>`,
    "🎨": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 7C13.5 7 6 14.5 6 24c0 9.5 7.5 17 17 17 3 0 5-2 5-4.5 0-1.3-.5-2.4-1.3-3.2-.7-.8-.2-2 .9-2H31c6 0 11-4.5 11-10.3C42 13 34 7 24 7Z" fill="#fde68a" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/><circle cx="15" cy="23" r="3.2" fill="#ef4444"/><circle cx="20" cy="15" r="3.2" fill="#facc15"/><circle cx="29" cy="14" r="3.2" fill="#22c55e"/><circle cx="35" cy="20" r="3.2" fill="#3b82f6"/><circle cx="17" cy="33" r="3" fill="#1e293b"/></svg>`,
    "🎶": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M18 33V13l20-5v20" fill="none" stroke="#4c1d95" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 19l20-5" stroke="#7c3aed" stroke-width="3"/><circle cx="13" cy="34" r="5.5" fill="#ec4899" stroke="#4c1d95" stroke-width="2.6"/><circle cx="33" cy="29" r="5.5" fill="#f59e0b" stroke="#4c1d95" stroke-width="2.6"/></svg>`,
    "🎸": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-40 24 24)"><rect x="21" y="4" width="6" height="20" rx="2" fill="#78350f" stroke="#451a03" stroke-width="2.2"/><rect x="20" y="2" width="8" height="5" rx="1.5" fill="#451a03"/><path d="M15 26c0-4 4-6 9-6s9 2 9 6c0 2-1.5 3.5-2.5 5 2 2 3.5 4.5 3.5 7.5 0 4.5-4.5 7.5-10 7.5s-10-3-10-7.5c0-3 1.5-5.5 3.5-7.5-1-1.5-2.5-3-2.5-5Z" fill="#ea580c" stroke="#451a03" stroke-width="2.6"/><circle cx="24" cy="31" r="3.2" fill="#451a03"/><rect x="20" y="38" width="8" height="2.6" rx="1" fill="#fde68a"/></g></svg>`,
    "🏄": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M4 35c5-4 10 4 15 0s10 4 15 0 8 2 10 0v7H4Z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="24" cy="24" rx="7" ry="16" transform="rotate(35 24 24)" fill="#facc15" stroke="#854d0e" stroke-width="2.6"/><path d="M32 12L16 36" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><path d="M10 31c3-2 6 2 9 0" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🏛️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M6 19L24 7l18 12Z" fill="#fef3c7" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/><rect x="8" y="19" width="32" height="4" fill="#d97706" stroke="#78350f" stroke-width="2.2"/><rect x="11" y="23" width="4" height="14" fill="#fffbeb" stroke="#78350f" stroke-width="2"/><rect x="22" y="23" width="4" height="14" fill="#fffbeb" stroke="#78350f" stroke-width="2"/><rect x="33" y="23" width="4" height="14" fill="#fffbeb" stroke="#78350f" stroke-width="2"/><rect x="6" y="37" width="36" height="5" rx="1.5" fill="#b45309" stroke="#451a03" stroke-width="2.4"/></svg>`,
    "🏝️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M5 38c6-3 12 3 18 0s12 3 20 0v5H5Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 37c2-7 8-10 14-10s12 3 13 10Z" fill="#fde047" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/><path d="M23 29c-1-6 1-11 4-15" fill="none" stroke="#92400e" stroke-width="3.4" stroke-linecap="round"/><path d="M27 14c-4-4-9-4-12-1m12 1c-1-5 4-8 8-6m-8 6c5-2 9 0 10 4m-10-4c-5 0-8 2-9 6" fill="none" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    "🐟": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M33 24l10-8v16Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="21" cy="24" rx="14" ry="9" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.6"/><path d="M14 21c2 4 2 8 0 10" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/><circle cx="14" cy="22" r="2.2" fill="#0f172a"/><circle cx="13.4" cy="21.4" r="0.8" fill="#fff"/></svg>`,
    "👑": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M8 33L5 14l11 9 8-12 8 12 11-9-3 19Z" fill="#facc15" stroke="#854d0e" stroke-width="2.6" stroke-linejoin="round"/><rect x="8" y="33" width="32" height="6" rx="2" fill="#eab308" stroke="#854d0e" stroke-width="2.4"/><circle cx="24" cy="26" r="2.8" fill="#ef4444"/><circle cx="15" cy="28" r="2" fill="#3b82f6"/><circle cx="33" cy="28" r="2" fill="#22c55e"/></svg>`,
    "👕": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M15 9h5a4 4 0 0 0 8 0h5l9 8-5 6-4-3v19H15V20l-4 3-5-6Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 19l2 4 4.5.5-3.2 3 .9 4.5L24 29l-4.2 2 .9-4.5-3.2-3 4.5-.5Z" fill="#facc15"/></svg>`,
    "💻": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="10" width="30" height="21" rx="3" fill="#38bdf8" stroke="#0f172a" stroke-width="2.6"/><rect x="13" y="14" width="22" height="13" rx="1.5" fill="#0f172a"/><path d="M17 19l3 2.5-3 2.5m6 0h6" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 31h38l-3 7H8Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
    "🚁": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M8 12h32M24 12v6" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><path d="M8 25h10l3-5h11a9 9 0 0 1 9 9c0 4-3 6-7 6H20a4 4 0 0 1-4-4v-1H8Z" fill="#22c55e" stroke="#14532d" stroke-width="2.6" stroke-linejoin="round"/><path d="M30 22h5a4 4 0 0 1 4 4v2H30Z" fill="#bae6fd" stroke="#14532d" stroke-width="2"/><path d="M18 39h20M23 35v4m10-4v4" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    "🚛": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="14" width="25" height="20" rx="2" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="2.6"/><path d="M29 20h9l6 6v8H29Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 23h5l4 4h-9Z" fill="#fef08a"/><path d="M16 19v10m-5-5h10" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><circle cx="13" cy="35" r="4.5" fill="#1e293b" stroke="#0f172a" stroke-width="2"/><circle cx="35" cy="35" r="4.5" fill="#1e293b" stroke="#0f172a" stroke-width="2"/></svg>`,
    "🚢": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M4 39c5 2 9-2 14 0s9-2 14 0 9-2 12 0" fill="none" stroke="#0284c7" stroke-width="2.8" stroke-linecap="round"/><path d="M5 27h38l-5 10H10Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/><rect x="10" y="19" width="8" height="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><rect x="19" y="19" width="8" height="8" fill="#facc15" stroke="#854d0e" stroke-width="2"/><rect x="14" y="12" width="8" height="7" fill="#22c55e" stroke="#14532d" stroke-width="2"/><rect x="30" y="13" width="8" height="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/><rect x="32" y="16" width="4" height="3" fill="#38bdf8"/></svg>`,
    "🟣": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="25" width="26" height="16" rx="3" fill="#a3e635" stroke="#365314" stroke-width="2.6"/><path d="M11 33h26" stroke="#65a30d" stroke-width="2"/><rect x="15" y="12" width="6" height="14" rx="3" fill="#a855f7" stroke="#581c87" stroke-width="2.2"/><rect x="23" y="9" width="6" height="17" rx="3" fill="#9333ea" stroke="#581c87" stroke-width="2.2"/><rect x="30" y="14" width="5" height="12" rx="2.5" fill="#c084fc" stroke="#581c87" stroke-width="2"/><path d="M18 11l3-4m6 2l2-4" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🥞": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="34" rx="18" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2.6"/><ellipse cx="24" cy="27" rx="15" ry="7.5" fill="#f59e0b" stroke="#78350f" stroke-width="2.6"/><ellipse cx="24" cy="22" rx="13" ry="6" fill="#fde047" stroke="#92400e" stroke-width="2.2"/><rect x="19" y="19" width="10" height="4" rx="1" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/></svg>`,
    "🥥": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="26" r="15" fill="#84cc16" stroke="#365314" stroke-width="2.8"/><ellipse cx="24" cy="18" rx="10" ry="4.5" fill="#f8fafc" stroke="#365314" stroke-width="2.2"/><path d="M27 18l5-11h5" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 31c3 4 10 5 15 3" fill="none" stroke="#4d7c0f" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    "🦅": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M4 22l12 3-7 8 11-2 4 7 4-7 11 2-7-8 12-3-14-3-6-6-6 6Z" fill="#78350f" stroke="#451a03" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="16" r="7" fill="#fef3c7" stroke="#451a03" stroke-width="2.4"/><path d="M21 16h6l-3 5Z" fill="#f59e0b" stroke="#451a03" stroke-width="1.8" stroke-linejoin="round"/><circle cx="21.5" cy="14" r="1.2" fill="#0f172a"/><circle cx="26.5" cy="14" r="1.2" fill="#0f172a"/><path d="M19 10l2 2m3-3v3m5-2l-2 2" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "🧵": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="13" width="22" height="22" rx="2" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.6"/><path d="M13 18h22M13 23h22M13 28h22" stroke="#fca5a5" stroke-width="2.2"/><rect x="10" y="9" width="28" height="5" rx="2" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><rect x="10" y="34" width="28" height="5" rx="2" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><path d="M35 28c6 0 7 9 1 11" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    "🧺": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M14 21c0-9 20-9 20 0" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/><path d="M8 21h32l-4 18a3 3 0 0 1-3 2H15a3 3 0 0 1-3-2Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 28h26M12 34h24M19 21l2 20m8-20l-2 20" stroke="#92400e" stroke-width="2" stroke-linecap="round"/></svg>`,
    "🥤": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M13 15h22l-3 25a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3l-3-25Z" fill="#fffbeb" stroke="#451a03" stroke-width="2.8"/><path d="M15.4 31h17.2l-1 9a2 2 0 0 1-2 2H18.4a2 2 0 0 1-2-2l-1-9Z" fill="#d97706"/><circle cx="20" cy="36" r="2.2" fill="#451a03"/><circle cx="26" cy="38" r="2.2" fill="#451a03"/><circle cx="29" cy="34" r="2" fill="#451a03"/><rect x="11" y="12" width="26" height="5" rx="2.5" fill="#f59e0b" stroke="#451a03" stroke-width="2.6"/><path d="M28 12l4-8h4" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "🏪": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="18" width="34" height="23" rx="3" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2.8"/><path d="M5 18l4-9h30l4 9Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.6" stroke-linejoin="round"/><path d="M13 18l2-9m9 9v-9m11 9l-2-9" stroke="#fff" stroke-width="3"/><rect x="13" y="24" width="14" height="10" rx="2" fill="#fef08a" stroke="#1e3a8a" stroke-width="2.2"/><rect x="30" y="26" width="7" height="15" rx="1.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2"/></svg>`,
    "🍢": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M11 39L37 11" stroke="#92400e" stroke-width="3" stroke-linecap="round"/><ellipse cx="19" cy="30" rx="4.5" ry="3.5" transform="rotate(-45 19 30)" fill="#b91c1c" stroke="#450a0a" stroke-width="2.2"/><ellipse cx="25" cy="24" rx="4.5" ry="3.5" transform="rotate(-45 25 24)" fill="#ea580c" stroke="#450a0a" stroke-width="2.2"/><ellipse cx="31" cy="18" rx="4.5" ry="3.5" transform="rotate(-45 31 18)" fill="#d97706" stroke="#450a0a" stroke-width="2.2"/><path d="M16 14c0-3 2-5 2-7m8 6c0-3 2-4 2-6" stroke="#f97316" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/></svg>`,
    "🧋": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M14 16h20l-2.5 24a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3L14 16Z" fill="#e9d5ff" stroke="#581c87" stroke-width="2.8"/><path d="M15.8 31h16.4l-.8 9a2 2 0 0 1-2 2h-10.8a2 2 0 0 1-2-2l-.8-9Z" fill="#9333ea"/><circle cx="20" cy="36" r="2.2" fill="#3b0764"/><circle cx="25" cy="38" r="2.2" fill="#3b0764"/><circle cx="29" cy="35" r="2" fill="#3b0764"/><path d="M14 16c0-5 4.5-8 10-8s10 3 10 8Z" fill="#f3e8ff" stroke="#581c87" stroke-width="2.6"/><path d="M26 15l3-10" stroke="#ec4899" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    "🚌": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="13" width="34" height="22" rx="5" fill="#f59e0b" stroke="#78350f" stroke-width="2.8"/><rect x="11" y="17" width="26" height="8" rx="2" fill="#bae6fd" stroke="#1e3a8a" stroke-width="2.2"/><rect x="7" y="27" width="34" height="4" fill="#2563eb"/><circle cx="13" cy="32" r="2.4" fill="#fef08a"/><circle cx="35" cy="32" r="2.4" fill="#fef08a"/><circle cx="15" cy="37" r="4" fill="#1e293b"/><circle cx="33" cy="37" r="4" fill="#1e293b"/></svg>`,
    "📦": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M8 15l16-8 16 8v19L24 42 8 34V15Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.8" stroke-linejoin="round"/><path d="M8 15l16 8 16-8M24 23v19" fill="none" stroke="#78350f" stroke-width="2.4"/><path d="M16 11l16 8" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/></svg>`,
    "🍲": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M8 23h32v6c0 7-6 12-16 12S8 36 8 29v-6Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2.8"/><ellipse cx="24" cy="23" rx="16" ry="5" fill="#fef08a" stroke="#7c2d12" stroke-width="2.5"/><path d="M18 14c0-3 2-4 2-6m8 6c0-3 2-4 2-6" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/><rect x="4" y="22" width="5" height="4" rx="2" fill="#7c2d12"/><rect x="39" y="22" width="5" height="4" rx="2" fill="#7c2d12"/></svg>`,
    "🎮": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="15" width="36" height="20" rx="10" fill="#6366f1" stroke="#312e81" stroke-width="2.8"/><path d="M15 21v8m-4-4h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="23" r="2.2" fill="#fde047"/><circle cx="35" cy="27" r="2.2" fill="#fb7185"/></svg>`,
    "📱": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="6" width="22" height="36" rx="4" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.8"/><rect x="16" y="11" width="16" height="24" rx="1.5" fill="#e0f2fe"/><text x="24" y="27" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1" font-family="sans-serif">₱</text><circle cx="24" cy="38.5" r="1.8" fill="#e0f2fe"/></svg>`,
    "🏙️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="21" width="12" height="20" rx="1.5" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/><path d="M19 41V11l9-5 9 5v30H19Z" fill="#facc15" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"/><rect x="24" y="15" width="3" height="4" fill="#fff"/><rect x="30" y="15" width="3" height="4" fill="#fff"/><rect x="24" y="23" width="3" height="4" fill="#fff"/><rect x="30" y="23" width="3" height="4" fill="#fff"/><rect x="24" y="31" width="3" height="4" fill="#fff"/><rect x="30" y="31" width="3" height="4" fill="#fff"/></svg>`,
    "🍧": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M10 24c0-7 6-12 14-12s14 5 14 12Z" fill="#e879f9" stroke="#701a75" stroke-width="2.6"/><path d="M11 24h26l-3 14a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3l-3-14Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.6"/><circle cx="24" cy="11" r="4" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><path d="M29 18l6-9" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    "⭐": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 5l5.5 11.2 12.3 1.8-8.9 8.6 2.1 12.2L24 33l-11 5.8 2.1-12.2-8.9-8.6 12.3-1.8L24 5Z" fill="#fde047" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/><circle cx="24" cy="24" r="5" fill="#ef4444" stroke="#fff" stroke-width="2"/></svg>`,
    "🥁": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="17" width="28" height="21" rx="4" fill="#ec4899" stroke="#831843" stroke-width="2.6"/><ellipse cx="24" cy="17" rx="14" ry="5" fill="#fef3c7" stroke="#831843" stroke-width="2.6"/><path d="M13 22l6 12 6-12 6 12 5-10" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    "🌺": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="15" r="7" fill="#f43f5e" stroke="#881337" stroke-width="2.2"/><circle cx="33" cy="23" r="7" fill="#fb923c" stroke="#9a3412" stroke-width="2.2"/><circle cx="29" cy="33" r="7" fill="#facc15" stroke="#854d0e" stroke-width="2.2"/><circle cx="19" cy="33" r="7" fill="#22c55e" stroke="#14532d" stroke-width="2.2"/><circle cx="15" cy="23" r="7" fill="#a855f7" stroke="#581c87" stroke-width="2.2"/><circle cx="24" cy="24" r="5.5" fill="#fef08a" stroke="#b45309" stroke-width="2.2"/></svg>`,
    "⛵": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 8v21h14L24 8Z" fill="#f8fafc" stroke="#0c4a6e" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 30h30l-5 8H14l-5-8Z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 39c6-3 12 3 18 0s12 3 18 0" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    "☕": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M10 18h22v12a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9V18Z" fill="#b45309" stroke="#451a03" stroke-width="2.6"/><path d="M32 21h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#451a03" stroke-width="2.8"/><path d="M16 12c0-2 2-3 2-5m6 5c0-2 2-3 2-5" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "☀️": `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="10" fill="#fde047" stroke="#b45309" stroke-width="2.6"/><path d="M24 5v5m0 28v5M5 24h5m28 0h5M10.5 10.5l3.5 3.5m20 20l3.5 3.5m0-27l-3.5 3.5m-20 20l-3.5 3.5" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>`
  };

  function getIconHTML(emoji, cls = "svg-ico") {
    const svg = CUSTOM_SVG[emoji];
    if (svg) return svg.replace("<svg ", `<svg class="${cls}" `);
    return `<span style="font-size:${cls.includes("lg") ? "34px" : cls.includes("sm") ? "22px" : "28px"}; line-height:1;">${emoji}</span>`;
  }

  function makeIslandState(islandKey) {
    const cfg = ISLANDS[islandKey];
    return {
      cash: 0,
      runEarned: 0,
      lifetimeEarned: 0,
      shares: 0,
      owned: cfg.businesses.map(b => b.startOwned || 0),
      managers: cfg.businesses.map(() => false),
      upgrades: cfg.businesses.map(() => false),
      progress: cfg.businesses.map(() => 0),
      running: cfg.businesses.map(() => false),
      rushRemaining: 0,
      rushCooldown: 0
    };
  }

  function makeInitialState() {
    return {
      activeIsland: "luzon",
      buyMode: "1",
      speedMult: 1,
      muted: false,
      bgmEnabled: true,
      bgmVolume: 0.35,
      tradeCredits: 0,
      tradeProfitLv: 0,
      tutorialDone: false,
      unlockedIslands: { luzon: true, visayas: false, mindanao: false, festival: false },
      xp: 0, // Permanent global speed bonus earned from Mindanao Export Shipments
      exportProgress: 0,
      parolCrown: false,
      festIndex: getCalendarFestIndex(),
      stickers: [],
      boxCooldown: 0,
      festClaimedByTheme: Object.fromEntries(FESTIVAL_ROTATION.map(f => [f.id, Array(12).fill(false)])),
      festEndsAt: getNextMonthStartMs(),
      streakDay: 0,
      streakLastDate: "",
      achievements: [],
      stats: { taps: 0, playSeconds: 0, purchases: 0, prestiges: 0, exports: 0 },
      islands: {
        luzon: makeIslandState("luzon"),
        visayas: makeIslandState("visayas"),
        mindanao: makeIslandState("mindanao"),
        festival: makeIslandState("festival")
      },
      lastSaved: Date.now()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const base = makeInitialState();
        if (parsed.islands) {
          ["luzon", "visayas", "mindanao", "festival"].forEach(k => {
            if (parsed.islands[k]) {
              base.islands[k] = Object.assign(makeIslandState(k), parsed.islands[k]);
            }
          });
        }
        return Object.assign(base, {
          activeIsland: ISLANDS[parsed.activeIsland] ? parsed.activeIsland : "luzon",
          buyMode: parsed.buyMode || "1",
          speedMult: parsed.speedMult === 5 ? 5 : 1,
          muted: Boolean(parsed.muted),
          bgmEnabled: parsed.bgmEnabled === undefined ? true : Boolean(parsed.bgmEnabled),
          bgmVolume: typeof parsed.bgmVolume === "number" ? Math.max(0, Math.min(1, parsed.bgmVolume)) : 0.35,
          tradeCredits: Number(parsed.tradeCredits) || 0,
          tradeProfitLv: Number(parsed.tradeProfitLv) || 0,
          tutorialDone: !!parsed.tutorialDone,
          unlockedIslands: Object.assign(
            { luzon: true, visayas: false, mindanao: false, festival: false },
            parsed.unlockedIslands || {}
          ),
          xp: Math.max(0, Number(parsed.xp) || 0),
          exportProgress: Number(parsed.exportProgress) || 0,
          parolCrown: Boolean(parsed.parolCrown),
          festIndex: getCalendarFestIndex(),
          stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
          boxCooldown: Number(parsed.boxCooldown) || 0,
          festClaimedByTheme: (() => {
            const out = Object.fromEntries(FESTIVAL_ROTATION.map(f => [f.id, Array(12).fill(false)]));
            if (parsed.festClaimedByTheme && typeof parsed.festClaimedByTheme === "object") {
              FESTIVAL_ROTATION.forEach(f => {
                const tk = f.id;
                if (Array.isArray(parsed.festClaimedByTheme[tk])) {
                  out[tk] = Array.from({ length: 12 }, (_, i) => Boolean(parsed.festClaimedByTheme[tk][i]));
                }
              });
            } else if (Array.isArray(parsed.festClaimed)) {
              const tid = (FESTIVAL_ROTATION[(Number(parsed.festIndex) % FESTIVAL_ROTATION.length) || 0] || { id: "pasko" }).id;
              out[tid] = Array.from({ length: 12 }, (_, i) => Boolean(parsed.festClaimed[i]));
            }
            return out;
          })(),
          festEndsAt: getNextMonthStartMs(),
          streakDay: Math.max(0, Math.min(7, Number(parsed.streakDay) || 0)),
          streakLastDate: typeof parsed.streakLastDate === "string" ? parsed.streakLastDate : "",
          achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
          stats: Object.assign({ taps: 0, playSeconds: 0, purchases: 0, prestiges: 0, exports: 0 }, parsed.stats || {}),
          lastSaved: Number(parsed.lastSaved) || Date.now()
        });
      }
      // Migrate v1 Luzon save if present
      const legacyRaw = localStorage.getItem(LEGACY_SAVE_KEY);
      if (legacyRaw) {
        const leg = JSON.parse(legacyRaw);
        const base = makeInitialState();
        base.buyMode = leg.buyMode || "1";
        base.muted = Boolean(leg.muted);
        base.islands.luzon = Object.assign(makeIslandState("luzon"), {
          cash: leg.cash || 0,
          runEarned: leg.runEarned || 0,
          lifetimeEarned: leg.lifetimeEarned || 0,
          shares: leg.shares || 0,
          owned: leg.owned || base.islands.luzon.owned,
          managers: leg.managers || base.islands.luzon.managers,
          upgrades: leg.upgrades || base.islands.luzon.upgrades
        });
        return base;
      }
    } catch (e) {}
    return makeInitialState();
  }

  let state = loadState();
  let activeTab = "businesses";
  let pendingConfirm = null;

  function applyActiveFestivalTheme() {
    const f = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
    ISLANDS.festival.name = f.name;
    ISLANDS.festival.sub = f.sub;
    ISLANDS.festival.rushLabel = f.rushLabel;
    ISLANDS.festival.stages = f.stages;
    ISLANDS.festival.businesses = f.businesses;
    ISLANDS.festival.emoji = f.emoji;
    ISLANDS.festival.sky = f.sky;
    ISLANDS.festival.themeId = f.id;
  }

  function getStickerBonuses() {
    let profitPct = 0;
    let speedPct = 0;
    STICKERS.forEach(st => {
      if (state.stickers.includes(st.id)) {
        profitPct += st.profitPct;
        speedPct += st.speedPct;
      }
    });
    return { profitPct, speedPct };
  }

  function curCfg() { return ISLANDS[state.activeIsland]; }
  function curIsland() { return state.islands[state.activeIsland]; }

  // Audio Engine (Web Audio API — zero external sound files)
  let audioCtx = null;
  let bgmBus = null;
  let bgmTimer = null;
  let bgmStep = 0;
  let noiseBuf = null;

  function ensureRawAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();

      // Warm master music bus: gentle low-pass + soft studio echo delay
      bgmBus = audioCtx.createGain();
      bgmBus.gain.value = (state.bgmEnabled ? state.bgmVolume : 0) * 0.42;

      const lpf = audioCtx.createBiquadFilter();
      lpf.type = "lowpass";
      lpf.frequency.value = 1850;
      lpf.Q.value = 0.7;

      const delay = audioCtx.createDelay();
      delay.delayTime.value = 0.27;
      const fb = audioCtx.createGain();
      fb.gain.value = 0.22;
      const wet = audioCtx.createGain();
      wet.gain.value = 0.26;

      bgmBus.connect(lpf);
      lpf.connect(audioCtx.destination);
      lpf.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(wet);
      wet.connect(audioCtx.destination);

      // Short filtered white-noise buffer for shaker / tambourine
      const len = Math.floor(audioCtx.sampleRate * 0.08);
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    if (bgmBus) {
      const target = (state.bgmEnabled && !document.hidden) ? state.bgmVolume * 0.42 : 0.0001;
      bgmBus.gain.setTargetAtTime(target, audioCtx.currentTime, 0.06);
    }
    return audioCtx;
  }

  function ensureAudio() {
    if (state.muted) return null;
    return ensureRawAudio();
  }

  // Island-specific sunny acoustic chord progressions (frequencies in Hz)
  const ISLAND_TRACKS = {
    luzon: {
      stepMs: 265, // ~113 BPM 8th-note groove
      chords: [
        [261.63, 329.63, 392.00, 523.25], // C
        [196.00, 293.66, 392.00, 493.88], // G
        [220.00, 261.63, 329.63, 440.00], // Am
        [174.61, 261.63, 349.23, 440.00]  // F
      ],
      bass: [130.81, 98.00, 110.00, 87.31],
      melody: [523.25, 0, 659.25, 587.33, 523.25, 0, 392.00, 0, 440.00, 0, 523.25, 659.25, 587.33, 0, 493.88, 0]
    },
    visayas: {
      stepMs: 278, // breezy tropical island ~108 BPM
      chords: [
        [196.00, 246.94, 293.66, 392.00], // G
        [293.66, 369.99, 440.00, 587.33], // D
        [164.81, 246.94, 329.63, 392.00], // Em
        [261.63, 329.63, 392.00, 523.25]  // C
      ],
      bass: [98.00, 146.83, 82.41, 130.81],
      melody: [392.00, 493.88, 587.33, 0, 739.99, 0, 587.33, 0, 659.25, 587.33, 493.88, 0, 523.25, 0, 392.00, 0]
    },
    mindanao: {
      stepMs: 288, // warm pentatonic kulintang groove ~104 BPM
      chords: [
        [174.61, 220.00, 261.63, 349.23], // F
        [261.63, 329.63, 392.00, 523.25], // C
        [293.66, 349.23, 440.00, 587.33], // Dm
        [233.08, 293.66, 349.23, 466.16]  // Bb
      ],
      bass: [87.31, 130.81, 146.83, 116.54],
      melody: [349.23, 0, 440.00, 523.25, 392.00, 0, 349.23, 0, 440.00, 523.25, 587.33, 0, 523.25, 0, 440.00, 0]
    },
    festival: {
      stepMs: 242, // joyful upbeat fiesta ~124 BPM
      chords: [
        [293.66, 369.99, 440.00, 587.33], // D
        [220.00, 277.18, 329.63, 440.00], // A
        [246.94, 293.66, 369.99, 493.88], // Bm
        [196.00, 246.94, 293.66, 392.00]  // G
      ],
      bass: [146.83, 110.00, 123.47, 98.00],
      melody: [587.33, 659.25, 739.99, 0, 880.00, 0, 739.99, 659.25, 587.33, 0, 739.99, 880.00, 987.77, 0, 783.99, 0]
    }
  };

  function playBgmNote(freq, dur, type, vol, toFreq = null) {
    if (!audioCtx || !bgmBus || !freq) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (toFreq) osc.frequency.exponentialRampToValueAtTime(toFreq, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(bgmBus);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playShaker(vol = 0.07) {
    if (!audioCtx || !bgmBus || !noiseBuf) return;
    const now = audioCtx.currentTime;
    const srcNode = audioCtx.createBufferSource();
    srcNode.buffer = noiseBuf;
    const hpf = audioCtx.createBiquadFilter();
    hpf.type = "highpass";
    hpf.frequency.value = 5200;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    srcNode.connect(hpf);
    hpf.connect(g);
    g.connect(bgmBus);
    srcNode.start(now);
  }

  function bgmTick() {
    if (!state.bgmEnabled || document.hidden || !audioCtx || audioCtx.state !== "running") return;
    const track = ISLAND_TRACKS[state.activeIsland] || ISLAND_TRACKS.luzon;
    const stepInBar = bgmStep % 8;
    const bar = Math.floor(bgmStep / 8) % 4;
    const chord = track.chords[bar];

    // Warm bossa-style bass on beat 1 & gentle syncopated lift
    if (stepInBar === 0 || stepInBar === 4) {
      playBgmNote(track.bass[bar], 0.34, "sine", stepInBar === 0 ? 0.24 : 0.14);
    }
    // Ukulele / acoustic marimba off-beat strum
    if (stepInBar === 2 || stepInBar === 6) {
      chord.forEach((f, idx) => {
        setTimeout(() => playBgmNote(f, 0.22, "triangle", 0.065), idx * 14);
      });
    }
    // Kalimba / marimba lead melody
    const melNote = track.melody[bgmStep % track.melody.length];
    if (melNote) {
      playBgmNote(melNote, 0.26, "sine", 0.13);
      playBgmNote(melNote * 2, 0.10, "triangle", 0.028);
    }
    // Gentle shaker / tambourine pulse
    if (stepInBar % 2 === 1) {
      playShaker(state.activeIsland === "festival" ? 0.095 : 0.05);
    }
    // Subtle soft kick thump on bar downbeat for fiesta energy
    if (state.activeIsland === "festival" && (stepInBar === 0 || stepInBar === 4)) {
      playBgmNote(120, 0.12, "sine", 0.22, 48);
    }

    bgmStep++;
    bgmTimer = setTimeout(bgmTick, track.stepMs);
  }

  function startBgm() {
    ensureRawAudio();
    if (bgmTimer) {
      clearTimeout(bgmTimer);
      bgmTimer = null;
    }
    if (state.bgmEnabled && !document.hidden) {
      bgmTick();
    }
  }

  function updateMusicButtons() {
    const tog = document.getElementById("bgmToggle");
    if (tog) {
      tog.textContent = state.bgmEnabled ? "🎵 On" : "🔇 Off";
      tog.classList.toggle("music-on", state.bgmEnabled);
    }
    const sl = document.getElementById("bgmVolSlider");
    if (sl) sl.value = Math.round(state.bgmVolume * 100);
    if (audioCtx && bgmBus) {
      const target = (state.bgmEnabled && !document.hidden) ? state.bgmVolume * 0.42 : 0.0001;
      bgmBus.gain.setTargetAtTime(target, audioCtx.currentTime, 0.06);
    }
  }

  function playTone(freq, dur = 0.08, type = "sine", vol = 0.06, slideTo = null) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  function sfxTap() {
    playTone(340, 0.035, "triangle", 0.035, 420);
  }
  function sfxError() {
    playTone(190, 0.09, "sine", 0.05, 130);
  }
  let coinCombo = 0;
  let lastCoinAt = 0;
  function sfxCoin() {
    const now = Date.now();
    coinCombo = (now - lastCoinAt < 900) ? Math.min(8, coinCombo + 1) : 0;
    lastCoinAt = now;
    const base = 780 * Math.pow(1.06, coinCombo);
    playTone(base, 0.09, "triangle", 0.055, base * 1.35);
    playTone(base * 1.5, 0.07, "sine", 0.03, base * 2.0);
    playTone(base * 2.0, 0.05, "sine", 0.015, base * 2.5);
  }
  function sfxBuy() {
    const j = 1 + (Math.random() - 0.5) * 0.04;
    playTone(587 * j, 0.07, "triangle", 0.055, 784 * j);
    setTimeout(() => playTone(1046 * j, 0.11, "sine", 0.045, 1319 * j), 42);
  }
  function sfxHire() {
    [392, 494, 587, 784].forEach((f, i) => setTimeout(() => playTone(f, 0.15, "triangle", 0.06, f * 1.05), i * 50));
    setTimeout(() => playTone(1046, 0.22, "sine", 0.04), 220);
  }
  function sfxMilestone() {
    [523, 659, 784, 1046, 1319].forEach((f, i) => setTimeout(() => playTone(f, 0.2, "triangle", 0.068, f * 1.04), i * 55));
    setTimeout(() => playTone(1568, 0.28, "sine", 0.04), 290);
  }
  function sfxSticker(rarity) {
    if (rarity === "Mythic") {
      [523, 659, 784, 1046, 1319, 1568, 2093].forEach((f, i) => setTimeout(() => playTone(f, 0.26, "triangle", 0.075, f * 1.03), i * 58));
    } else if (rarity === "Rare") {
      [587, 740, 880, 1175, 1480].forEach((f, i) => setTimeout(() => playTone(f, 0.21, "sine", 0.065), i * 58));
    } else {
      [587, 740, 880].forEach((f, i) => setTimeout(() => playTone(f, 0.16, "sine", 0.055), i * 58));
    }
  }
  function sfxRush() {
    playTone(130, 0.14, "sine", 0.09, 60);
    playTone(440, 0.14, "sawtooth", 0.035, 880);
    setTimeout(() => playTone(660, 0.2, "triangle", 0.06, 1320), 90);
  }
  function sfxPrestige() {
    [392, 523, 659, 784, 1046, 1319].forEach((f, i) => setTimeout(() => playTone(f, 0.25, "triangle", 0.068), i * 72));
  }

    // Formatting helpers
  const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc"];
  function fmtPeso(n) {
    if (!Number.isFinite(n) || n < 0) return "₱0";
    if (n < 1000) return "₱" + (n >= 100 ? Math.floor(n) : (n < 10 && n % 1 !== 0 ? n.toFixed(1) : Math.floor(n)));
    const tier = Math.min(SUFFIXES.length - 1, Math.floor(Math.log10(n) / 3));
    const val = n / Math.pow(1000, tier);
    return "₱" + (val >= 100 ? val.toFixed(0) : val >= 10 ? val.toFixed(1) : val.toFixed(2)) + SUFFIXES[tier];
  }

  function fmtNum(n) {
    if (!Number.isFinite(n)) return "0";
    if (n < 1000) return Math.floor(n).toString();
    const tier = Math.min(SUFFIXES.length - 1, Math.floor(Math.log10(n) / 3));
    return (n / Math.pow(1000, tier)).toFixed(tier > 0 ? 2 : 0) + SUFFIXES[tier];
  }

  function fmtTime(sec) {
    if (sec < 1) return sec.toFixed(1) + "s";
    if (sec < 60) return Math.ceil(sec) + "s";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    if (m < 60) return `${m}m ${s}s`;
    const h = Math.floor(m / 60);
    return `${h}h ${m % 60}m`;
  }

  // Cross-island synergies
  function getVisayasTourismBonus() {
    const totalVis = state.islands.visayas.owned.reduce((a, b) => a + b, 0);
    return Math.floor(totalVis / 100) * 0.15; // +15% to Luzon per 100 Visayas levels
  }

  function getGlobalTradeSpeedMult() {
    return 1 + state.tradeCredits * 0.10; // +10% global speed per Mindanao Export Credit
  }
  function getGlobalTradeProfitMult() {
    return 1 + (state.tradeProfitLv || 0) * 0.25; // +25% permanent global profit per Export Charter
  }

  function getAllMilestoneHalvings(isl) {
    const minOwned = Math.min(...isl.owned);
    return MILESTONES.filter(m => minOwned >= m).length;
  }


  function getShareTreeBonuses(isl) {
    const owned = (isl && isl.shareUpgrades) ? isl.shareUpgrades : {};
    let profitMult = 1;
    let speedMult = 1;
    SHARE_UPGRADES.forEach(u => {
      if (owned[u.id]) {
        profitMult *= u.profitMult;
        speedMult *= u.speedMult;
      }
    });
    return { profitMult, speedMult };
  }

  function getBizMilestoneProfitMult(isl, i) {
    let m = 1;
    const n = isl.owned[i] || 0;
    PROFIT_MILESTONES.forEach(pm => { if (n >= pm.at) m *= pm.mult; });
    return m;
  }

  function getAllBizProfitMult(isl) {
    let m = 1;
    const minOwned = Math.min(...isl.owned);
    ALL_BIZ_PROFIT_MILESTONES.forEach(pm => { if (minOwned >= pm.at) m *= pm.mult; });
    return m;
  }

  function buildShareUpgradesDOM() {
    const grid = document.getElementById("shareUpgradeGrid");
    if (!grid) return;
    const key = state.activeIsland;
    const isl = curIsland();
    if (!isl.shareUpgrades) isl.shareUpgrades = {};
    grid.innerHTML = "";
    SHARE_UPGRADES.forEach(u => {
      const owned = !!isl.shareUpgrades[u.id];
      const canAfford = !owned && isl.shares >= u.cost;
      const card = document.createElement("div");
      card.className = "item-card share-upg-card" + (owned ? " owned" : "");
      card.innerHTML = `
        <div class="item-icon">${getIconHTML(u.icon, "svg-ico-md")}</div>
        <div class="item-info">
          <div class="item-title">${u.name}</div>
          <div class="item-desc">${u.desc}</div>
        </div>
        <button class="share-buy-btn ${owned ? "is-owned" : (canAfford ? "can-afford" : "")}" ${owned || !canAfford ? "disabled" : ""}>
          ${owned ? "✓ Active" : `📈 ${fmtNum(u.cost)}`}
        </button>
      `;
      const btn = card.querySelector("button");
      if (!owned) {
        btn.addEventListener("click", () => {
          const curIsl = state.islands[key];
          if (!curIsl.shareUpgrades) curIsl.shareUpgrades = {};
          if (curIsl.shareUpgrades[u.id] || curIsl.shares < u.cost) return;
          const executeBuy = () => {
            curIsl.shares -= u.cost;
            curIsl.shareUpgrades[u.id] = true;
            addXp(60);
            sfxMilestone();
            spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 24);
            showToast(`✨ Unlocked ${u.name}! (${u.desc})`);
            saveState();
            buildShareUpgradesDOM();
            renderUI();
          };
          if (u.cost > curIsl.shares * 0.5) {
            openModal(
              `Spend ${fmtNum(u.cost)} Shares?`,
              `This spends over half of your current ${ISLANDS[key].name} Shares (passive bonus drops temporarily), in exchange for a permanent "${u.name}" boost (${u.desc}) that survives all future resets!`,
              executeBuy
            );
          } else {
            executeBuy();
          }
        });
      }
      grid.appendChild(card);
    });
  }

  function getCycleTime(key, i) {
    const cfg = ISLANDS[key];
    const isl = state.islands[key];
    const b = cfg.businesses[i];
    const indivHalvings = MILESTONES.filter(m => isl.owned[i] >= m).length;
    const totalHalvings = Math.min(6, indivHalvings) + Math.min(6, getAllMilestoneHalvings(isl));
    let t = b.baseTime / Math.pow(2, totalHalvings);
    t /= (getGlobalTradeSpeedMult() * (1 + getStickerBonuses().speedPct / 100) * getShareTreeBonuses(isl).speedMult);
    if (isl.rushRemaining > 0) t /= 2;
    return Math.max(0.05, t);
  }

  function getUnitPayout(key, i) {
    const cfg = ISLANDS[key];
    const isl = state.islands[key];
    const b = cfg.businesses[i];
    if (isl.owned[i] <= 0) return 0;
    const upgMult = isl.upgrades[i] ? 3 : 1;
    const shareMult = 1 + isl.shares * 0.05;
    const rushMult = isl.rushRemaining > 0 ? cfg.rushMult : 1;
    const synergyMult = key === "luzon" ? (1 + getVisayasTourismBonus()) : 1;
    const stkMult = 1 + getStickerBonuses().profitPct / 100;
    const msProfitMult = getBizMilestoneProfitMult(isl, i) * getAllBizProfitMult(isl);
    const shareTreeMult = getShareTreeBonuses(isl).profitMult;
    return b.baseRev * isl.owned[i] * upgMult * shareMult * shareTreeMult * msProfitMult * rushMult * synergyMult * stkMult * getAchievementMult() * getRankProfitMult() * getGlobalTradeProfitMult();
  }

  function getTotalPerSec(key) {
    const cfg = ISLANDS[key];
    const isl = state.islands[key];
    let sum = 0;
    for (let i = 0; i < cfg.businesses.length; i++) {
      if (isl.owned[i] > 0 && isl.managers[i]) {
        sum += getUnitPayout(key, i) / getCycleTime(key, i);
      }
    }
    return sum * state.speedMult;
  }

  function getCostForQty(key, i, qty) {
    const b = ISLANDS[key].businesses[i];
    const r = b.coeff;
    const first = b.baseCost * Math.pow(r, state.islands[key].owned[i]);
    if (qty <= 0) return 0;
    if (qty === 1) return first;
    return first * (Math.pow(r, qty) - 1) / (r - 1);
  }

  function getBuyPlan(key, i) {
    if (state.buyMode === "1") return { qty: 1, cost: getCostForQty(key, i, 1) };
    if (state.buyMode === "10") return { qty: 10, cost: getCostForQty(key, i, 10) };
    const b = ISLANDS[key].businesses[i];
    const r = b.coeff;
    const first = b.baseCost * Math.pow(r, state.islands[key].owned[i]);
    const cash = state.islands[key].cash;
    if (cash < first) return { qty: 1, cost: first };
    const rawQty = Math.floor(Math.log(1 + cash * (r - 1) / first) / Math.log(r));
    let qty = Math.max(1, rawQty);
    while (qty > 1 && getCostForQty(key, i, qty) > cash + 1e-6) qty--;
    return { qty, cost: getCostForQty(key, i, qty) };
  }

  function getClaimableShares(key) {
    const isl = state.islands[key];
    const potentialTotal = Math.floor(Math.sqrt(isl.lifetimeEarned / ISLANDS[key].divisor));
    return Math.max(0, potentialTotal - isl.shares);
  }

  function saveState() {
    try {
      state.lastSaved = Date.now();
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // Toast & floating text
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function spawnFloat(x, y, text, isMilestone = false) {
    const el = document.createElement("div");
    el.className = "float-txt" + (isMilestone ? " milestone" : "");
    el.textContent = text;
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), isMilestone ? 1200 : 760);
  }

  function spawnConfetti(x, y, count = 20) {
    const palette = ["#facc15", "#ef4444", "#3b82f6", "#22c55e", "#f97316", "#ec4899"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      const isPeso = i % 5 === 0;
      el.textContent = isPeso ? "₱" : "●";
      el.style.color = isPeso ? "#ca8a04" : palette[i % palette.length];
      el.style.fontSize = isPeso ? "14px" : (8 + Math.random() * 6) + "px";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 48 + Math.random() * 95;
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
      el.style.setProperty("--dy", (Math.sin(angle) * dist - 28).toFixed(1) + "px");
      el.style.setProperty("--rot", (Math.random() * 360 - 180).toFixed(0) + "deg");
      el.style.setProperty("--dur", (750 + Math.random() * 380).toFixed(0) + "ms");
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  function openModal(title, copy, onConfirm) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalCopy").textContent = copy;
    pendingConfirm = onConfirm;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    pendingConfirm = null;
  }

  // Rebuild DOM when switching islands
  function rebuildIslandDOM() {
    if (typeof buildShareUpgradesDOM === 'function') buildShareUpgradesDOM();
    const cfg = curCfg();
    const key = state.activeIsland;
    document.body.setAttribute("data-active-island", key);
    if (typeof updateFloatingIslandsLabel === "function" && document.getElementById("fiCurrentLabel")) updateFloatingIslandsLabel();

    // Businesses
    const bizGrid = document.getElementById("bizGrid");
    bizGrid.innerHTML = "";
    cfg.businesses.forEach(b => {
      const card = document.createElement("div");
      card.className = "biz-card";
      card.id = `biz-card-${b.id}`;
      card.innerHTML = `
        <button class="biz-icon-btn" id="biz-icon-${b.id}" title="Run ${b.name}">
          ${getIconHTML(b.icon, 'svg-ico')}
          <span class="biz-count-badge" id="biz-count-${b.id}">0</span>
        </button>
        <div class="biz-body">
          <div class="biz-top">
            <div class="biz-name">${b.name}</div>
            <div class="biz-milestone" id="biz-ms-${b.id}">2× at 25</div>
          </div>
          <div class="prog-track" id="biz-track-${b.id}">
            <div class="prog-fill" id="biz-fill-${b.id}"></div>
            <div class="prog-text">
              <span id="biz-rev-${b.id}">₱0</span>
              <span id="biz-auto-${b.id}"></span>
            </div>
          </div>
          <div class="biz-actions">
            <button class="buy-btn" id="biz-buy-${b.id}">
              <span id="biz-buy-lbl-${b.id}">Buy ×1</span>
              <span id="biz-buy-cost-${b.id}">₱0</span>
            </button>
            <div class="timer-pill" id="biz-timer-${b.id}">0.6s</div>
          </div>
        </div>
      `;
      bizGrid.appendChild(card);

      const triggerRun = (ev) => {
        const isl = curIsland();
        if (isl.owned[b.id] <= 0) return;
        if (!isl.running[b.id]) {
          isl.running[b.id] = true;
          state.stats.taps = (state.stats.taps || 0) + 1;
          sfxCoin();
          if (ev && ev.clientX) {
            spawnFloat(ev.clientX, ev.clientY, "+" + fmtPeso(getUnitPayout(key, b.id)));
          }
          addSkylineSpark(b.id, b.color);
          const iconEl = document.getElementById(`biz-icon-${b.id}`);
          iconEl.classList.remove("pop-anim");
          void iconEl.offsetWidth;
          iconEl.classList.add("pop-anim");
        }
      };

      document.getElementById(`biz-icon-${b.id}`).addEventListener("click", triggerRun);
      document.getElementById(`biz-track-${b.id}`).addEventListener("click", triggerRun);

      document.getElementById(`biz-buy-${b.id}`).addEventListener("click", () => {
        const isl = curIsland();
        const plan = getBuyPlan(key, b.id);
        if (isl.cash + 1e-6 >= plan.cost) {
          const prevMs = MILESTONES.filter(m => isl.owned[b.id] >= m).length;
          isl.cash = Math.max(0, isl.cash - plan.cost);
          isl.owned[b.id] += plan.qty;
          state.stats.purchases = (state.stats.purchases || 0) + plan.qty;
          addXp(Math.min(25, plan.qty));
          const nextMs = MILESTONES.filter(m => isl.owned[b.id] >= m).length;
          if (nextMs > prevMs) {
            showToast(`${b.name} speed doubled! ⚡`);
            addXp(30);
            sfxMilestone();
            const buyEl = document.getElementById(`biz-buy-${b.id}`);
            if (buyEl) {
              const r = buyEl.getBoundingClientRect();
              spawnConfetti(r.left + r.width / 2, r.top + r.height / 2, 22);
              spawnFloat(r.left + r.width / 2 - 40, r.top - 10, "2× SPEED! ⚡", true);
            }
          } else {
            sfxBuy();
          }
          if (isl.managers[b.id]) isl.running[b.id] = true;
          addSkylineSpark(b.id, b.color);
          saveState();
          renderUI();
        }
      });
    });

    // Bantay
    const bGrid = document.getElementById("bantayGrid");
    bGrid.innerHTML = "";
    cfg.businesses.forEach(b => {
      const row = document.createElement("div");
      row.className = "item-row";
      row.id = `bantay-row-${b.id}`;
      row.innerHTML = `
        <div class="item-left">
          <div class="item-emoji">${getIconHTML(b.icon, "svg-ico-sm")}</div>
          <div>
            <div class="item-title">${b.manager}</div>
            <div class="item-desc">Automates ${b.name}</div>
          </div>
        </div>
        <button class="hire-btn" id="bantay-btn-${b.id}">${fmtPeso(b.managerCost)}</button>
      `;
      bGrid.appendChild(row);
      document.getElementById(`bantay-btn-${b.id}`).addEventListener("click", () => {
        const isl = curIsland();
        if (isl.managers[b.id] || isl.cash < b.managerCost) return;
        isl.cash -= b.managerCost;
        isl.managers[b.id] = true;
          addXp(25);
        if (isl.owned[b.id] > 0) isl.running[b.id] = true;
        sfxHire();
        showToast(`${b.manager} hired! ${b.name} is now auto-running.`);
        saveState();
        renderUI();
      });
    });

    // Upgrades
    const uGrid = document.getElementById("upgradeGrid");
    uGrid.innerHTML = "";
    cfg.businesses.forEach(b => {
      const row = document.createElement("div");
      row.className = "item-row";
      row.id = `upg-row-${b.id}`;
      row.innerHTML = `
        <div class="item-left">
          <div class="item-emoji">${getIconHTML(b.icon, "svg-ico-sm")}</div>
          <div>
            <div class="item-title">${b.upgName}</div>
            <div class="item-desc">${b.name} profit ×3</div>
          </div>
        </div>
        <button class="hire-btn" id="upg-btn-${b.id}">${fmtPeso(b.upgCost)}</button>
      `;
      uGrid.appendChild(row);
      document.getElementById(`upg-btn-${b.id}`).addEventListener("click", () => {
        const isl = curIsland();
        if (isl.upgrades[b.id] || isl.cash < b.upgCost) return;
        isl.cash -= b.upgCost;
        isl.upgrades[b.id] = true;
        sfxHire();
        showToast(`${b.upgName} unlocked! ${b.name} ×3!`);
        saveState();
        renderUI();
      });
    });

    document.getElementById("activeIslandShareLabel").textContent = `${cfg.name} Shares`;
    document.getElementById("bantayHeading").textContent = `Hire ${cfg.name} Bantay managers to automate payouts`;
    document.getElementById("upgHeading").textContent = `${cfg.name} Multiplier Upgrades (×3 profit)`;

    // Toggle festival milestone track
    const eventTrack = document.getElementById("eventTrack");
    eventTrack.classList.toggle("hidden", key !== "festival");
    if (key === "festival") {
      const mRow = document.getElementById("milestoneRow");
      mRow.innerHTML = "";
      getActiveFestMilestones().forEach(m => {
        const chip = document.createElement("div");
        chip.className = "ms-chip";
        chip.id = `ms-chip-${m.id}`;
        chip.innerHTML = `
          <div class="ms-goal">${m.label}</div>
          <div class="ms-reward">${m.reward}</div>
          <button class="ms-btn" id="ms-btn-${m.id}">Locked</button>
        `;
        mRow.appendChild(chip);
        document.getElementById(`ms-btn-${m.id}`).addEventListener("click", () => {
          const claimedArr = getActiveFestClaimed();
          if (claimedArr[m.id] || m.getCur() < m.goal) return;
          claimedArr[m.id] = true;
          m.apply();
          sfxPrestige();
          showToast(`🎁 Claimed: ${m.reward}!`);
          for (let k = 0; k < 8; k++) addSkylineSpark(Math.floor(Math.random() * 6), "#fde68a");
          saveState();
          renderUI();
        });
      });
    }
  }

  // UI Rendering
  function setText(el, val) {
    if (el && el.textContent !== val) el.textContent = val;
  }
  function setDisabled(el, val) {
    const b = !!val;
    if (el && el.disabled !== b) el.disabled = b;
  }

  function renderUI() {
    const key = state.activeIsland;
    const cfg = curCfg();
    const isl = curIsland();

    if (typeof updateIslandLockUI === "function") updateIslandLockUI();
    setText(document.getElementById("cashDisplay"), fmtPeso(isl.cash));
    setText(document.getElementById("rateDisplay"), fmtPeso(getTotalPerSec(key)) + " / sec");

    const bonusPct = isl.shares * 5;
    setText(document.getElementById("puhunanPillText"), `${fmtNum(isl.shares)} Shares (+${bonusPct}%)`);
    document.getElementById("activeSharesVal").textContent = fmtNum(isl.shares);
    document.getElementById("shareBonusVal").textContent = `+${bonusPct}%`;
    const claimable = getClaimableShares(key);
    document.getElementById("claimableSharesVal").textContent = `+${fmtNum(claimable)}`;
    document.getElementById("lifetimeVal").textContent = fmtPeso(isl.lifetimeEarned);

    const pBtn = document.getElementById("prestigeBtn");
    setDisabled(pBtn, claimable <= 0);
    setText(pBtn, claimable > 0 ? `Reset & Claim +${fmtNum(claimable)} Shares` : `Need ${fmtPeso(cfg.divisor)} Lifetime`);

    // Cross-island synergy pill
    const tourBonus = Math.round(getVisayasTourismBonus() * 100);
    const speedBonus = state.tradeCredits * 10;
    const synEl = document.getElementById("synergyPill");
    const crown = state.parolCrown ? " ⭐" : "";
    const _sTitle = (key === "luzon" && tourBonus > 0)
      ? `Tourism +${tourBonus}% · Trade +${speedBonus}% Speed${crown}`
      : `Global Trade: ${state.tradeCredits} (+${speedBonus}% Speed)${crown}`;
    if (synEl.title !== _sTitle) synEl.title = _sTitle;
    const _sv = `+${speedBonus}%`;
    const _sl = `Trade${crown}`;
    const _svEl = document.getElementById("synVal"); if (_svEl && _svEl.textContent !== _sv) _svEl.textContent = _sv;
    const _slEl = document.getElementById("synLbl"); if (_slEl && _slEl.textContent !== _sl) _slEl.textContent = _sl;

    // Live Festival Countdown (aligned to the 1st day of every month)
    if (!state.festEndsAt || Date.now() >= state.festEndsAt) {
      if (state.festEndsAt && Date.now() >= state.festEndsAt) {
        state.festIndex = getCalendarFestIndex();
        applyActiveFestivalTheme();
        if (key === "festival") rebuildIslandDOM();
      }
      state.festEndsAt = getNextMonthStartMs();
    }
    const leftMs = Math.max(0, state.festEndsAt - Date.now());
    const d = Math.floor(leftMs / 86400000);
    const h = Math.floor((leftMs % 86400000) / 3600000);
    const m = Math.floor((leftMs % 3600000) / 60000);
    document.getElementById("festTimer").textContent = leftMs > 0 ? (d > 0 ? `${d}d ${h}h` : `${h}h ${m}m`) : "Ended";

    // Festival milestone track updates
    if (key === "festival") {
      const activeMs = getActiveFestMilestones();
      const activeClaimed = getActiveFestClaimed();
      activeMs.forEach(ms => {
        const chip = document.getElementById(`ms-chip-${ms.id}`);
        const btn = document.getElementById(`ms-btn-${ms.id}`);
        if (!chip || !btn) return;
        const curVal = ms.getCur();
        const claimed = !!activeClaimed[ms.id];
        const ready = !claimed && curVal >= ms.goal;
        const fmtFn = ms.fmt || fmtNum;
        chip.classList.toggle("claimed", claimed);
        chip.classList.toggle("ready", ready);
        btn.classList.toggle("claimable", ready);
        setDisabled(btn, !ready);
        setText(btn, claimed ? "Claimed ✓" : (ready ? "Claim Gift!" : `${fmtFn(Math.min(curVal, ms.goal))} / ${fmtFn(ms.goal)}`));
      });
      document.getElementById("eventBadgeStatus").textContent = state.parolCrown
        ? "⭐ Parol Crown earned! All rewards unlocked for your main islands."
        : `${activeClaimed.filter(Boolean).length} / ${activeMs.length} tracks claimed · Complete objectives for permanent bonuses`;
    }

    // Regional Event / Rush Button
    const rBtn = document.getElementById("rushBtn");
    let _rDis = false, _rCls = "rush-circle-btn ready", _rTitle = "", _rIco = "🔥", _rVal = "2×", _rLbl = "Boost!";
    if (key === "mindanao") {
      const totalMindanao = state.islands.mindanao.owned.reduce((a, b) => a + b, 0);
      if (totalMindanao < 50) {
        _rDis = true; _rCls = "rush-circle-btn cooldown";
        _rTitle = `Export unlocks at ${totalMindanao}/50 Mindanao units`;
        _rIco = "🚢"; _rVal = `${totalMindanao}/50`; _rLbl = "Export";
      } else if (state.exportProgress >= 100) {
        _rDis = false; _rCls = "rush-circle-btn running";
        _rTitle = "Claim Export Credit (+10% Global Speed!)";
        _rIco = "🚢"; _rVal = "+10%"; _rLbl = "Claim!";
      } else {
        _rDis = true; _rCls = "rush-circle-btn cooldown";
        _rTitle = `Loading Export… ${Math.floor(state.exportProgress)}%`;
        _rIco = "🚢"; _rVal = `${Math.floor(state.exportProgress)}%`; _rLbl = "Loading";
      }
    } else {
      if (isl.rushRemaining > 0) {
        _rDis = true; _rCls = "rush-circle-btn running";
        _rTitle = `${cfg.rushLabel} ACTIVE (${Math.ceil(isl.rushRemaining)}s left)`;
        _rIco = "🔥"; _rVal = `${cfg.rushMult}×`; _rLbl = `${Math.ceil(isl.rushRemaining)}s`;
      } else if (isl.rushCooldown > 0) {
        _rDis = true; _rCls = "rush-circle-btn cooldown";
        _rTitle = `${cfg.name} Rush recharging (${Math.ceil(isl.rushCooldown)}s)`;
        _rIco = "⏳"; _rVal = `${Math.ceil(isl.rushCooldown)}s`; _rLbl = "Wait";
      } else {
        _rDis = false; _rCls = "rush-circle-btn ready";
        _rTitle = cfg.rushLabel;
        _rIco = "🔥"; _rVal = `${cfg.rushMult}×`; _rLbl = "Boost!";
      }
    }
    if (rBtn.disabled !== _rDis) rBtn.disabled = _rDis;
    if (rBtn.className !== _rCls) rBtn.className = _rCls;
    if (rBtn.title !== _rTitle) rBtn.title = _rTitle;
    const _ri = document.getElementById("rushIco"); if (_ri && _ri.textContent !== _rIco) _ri.textContent = _rIco;
    const _rv = document.getElementById("rushVal"); if (_rv && _rv.textContent !== _rVal) _rv.textContent = _rVal;
    const _rl = document.getElementById("rushLbl"); if (_rl && _rl.textContent !== _rLbl) _rl.textContent = _rLbl;

    // Skyline tag
    const totalSlots = cfg.businesses.length;
    const builtCount = isl.owned.filter(c => c > 0).length;
    const ratio = builtCount / totalSlots;
    const stageIdx = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.3 ? 1 : 0;

    // Businesses
    cfg.businesses.forEach(b => {
      const i = b.id;
      const owned = isl.owned[i];
      const card = document.getElementById(`biz-card-${i}`);
      if (!card) return;
      card.classList.toggle("locked", owned === 0);
      card.classList.toggle("automated", isl.managers[i]);
      card.style.borderLeftColor = owned > 0 ? b.color : "#cbd5e1";
      const iconBtn = document.getElementById(`biz-icon-${i}`);
      if (owned > 0) {
        iconBtn.style.background = b.color + "22";
        iconBtn.style.borderColor = b.color + "88";
      } else {
        iconBtn.style.background = "#e2e8f0";
        iconBtn.style.borderColor = "#cbd5e1";
      }

      setDisabled(document.getElementById(`biz-icon-${i}`), owned === 0);
      setText(document.getElementById(`biz-count-${i}`), String(owned));

      const nextMs = MILESTONES.find(m => owned < m);
      setText(document.getElementById(`biz-ms-${i}`), nextMs ? `2× at ${nextMs}` : "MAX speed");

      const cycle = getCycleTime(key, i);
      const rev = owned > 0 ? getUnitPayout(key, i) : b.baseRev;
      setText(document.getElementById(`biz-rev-${i}`), owned > 0 ? fmtPeso(rev) : `Base ${fmtPeso(b.baseRev)}`);
      setText(document.getElementById(`biz-auto-${i}`), isl.managers[i] ? "AUTO" : (owned > 0 ? "TAP" : "LOCKED"));

      const fill = document.getElementById(`biz-fill-${i}`);
      if (isl.managers[i] && owned > 0 && cycle <= 0.25) {
        fill.classList.add("superfast");
      } else {
        fill.classList.remove("superfast");
        const pct = Math.min(100, (isl.progress[i] / cycle) * 100);
        fill.style.width = pct + "%";
      }

      const plan = getBuyPlan(key, i);
      const canBuy = isl.cash + 1e-6 >= plan.cost;
      const buyBtn = document.getElementById(`biz-buy-${i}`);
      setDisabled(buyBtn, !canBuy);
      buyBtn.classList.toggle("can-afford", canBuy);
      setText(document.getElementById(`biz-buy-lbl-${i}`), `Buy ×${plan.qty}`);
      setText(document.getElementById(`biz-buy-cost-${i}`), fmtPeso(plan.cost));
      setText(document.getElementById(`biz-timer-${i}`), fmtTime(cycle));
    });

    // Bantay badges
    let affordableBantay = 0;
    cfg.businesses.forEach(b => {
      const i = b.id;
      const row = document.getElementById(`bantay-row-${i}`);
      const btn = document.getElementById(`bantay-btn-${i}`);
      if (!row || !btn) return;
      const hired = isl.managers[i];
      row.classList.toggle("owned", hired);
      if (hired) {
        setDisabled(btn, true);
        btn.classList.remove("can-afford");
        setText(btn, "Hired ✓");
      } else {
        const can = isl.cash >= b.managerCost;
        if (can) affordableBantay++;
        setDisabled(btn, !can);
        btn.classList.toggle("can-afford", can);
        setText(btn, fmtPeso(b.managerCost));
      }
    });
    const bDot = document.getElementById("bantayDot");
    bDot.textContent = affordableBantay;
    bDot.classList.toggle("hidden", affordableBantay === 0);

    // Upgrades badges
    let affordableUpg = 0;
    cfg.businesses.forEach(b => {
      const i = b.id;
      const row = document.getElementById(`upg-row-${i}`);
      const btn = document.getElementById(`upg-btn-${i}`);
      if (!row || !btn) return;
      const bought = isl.upgrades[i];
      row.classList.toggle("owned", bought);
      if (bought) {
        setDisabled(btn, true);
        btn.classList.remove("can-afford");
        setText(btn, "Owned ✓");
      } else {
        const can = isl.cash >= b.upgCost;
        if (can) affordableUpg++;
        setDisabled(btn, !can);
        btn.classList.toggle("can-afford", can);
        setText(btn, fmtPeso(b.upgCost));
      }
    });
    const uDot = document.getElementById("upgradeDot");
    const totalNotif = affordableUpg + (claimable > 0 ? 1 : 0);
    uDot.textContent = totalNotif;
    uDot.classList.toggle("hidden", totalNotif === 0);

    // Festival nav/title label sync
    const fTheme = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
    document.getElementById("festNavLabel").textContent = `${fTheme.emoji} ${fTheme.name}`;
    const evTitle = document.getElementById("eventTrackTitle");
    if (evTitle) evTitle.textContent = `${fTheme.emoji} ${fTheme.name} — Limited-Time Rewards Track`;

    // Stickers tab UI
    const sb = getStickerBonuses();
    document.getElementById("stickerCountVal").textContent = `${state.stickers.length} / ${STICKERS.length} Collected`;
    document.getElementById("stickerBarFill").style.width = `${(state.stickers.length / STICKERS.length) * 100}%`;
    document.getElementById("stickerBonusSummary").textContent = `Active Bonus: +${sb.profitPct}% Profit · +${sb.speedPct}% Speed`;
    const boxBtn = document.getElementById("balikbayanBtn");
    const canOpenBox = state.boxCooldown <= 0 && state.stickers.length < STICKERS.length;
    setDisabled(boxBtn, !canOpenBox);
    if (state.stickers.length >= STICKERS.length) {
      setText(boxBtn, "🎉 Album Complete!");
    } else if (state.boxCooldown > 0) {
      setText(boxBtn, `📦 Next Box (${Math.ceil(state.boxCooldown)}s)`);
    } else {
      setText(boxBtn, "📦 Open Balikbayan Box");
    }
    const sDot = document.getElementById("stickerDot");
    sDot.textContent = "1";
    sDot.classList.toggle("hidden", !canOpenBox);
  }

  let activeStickerSet = "All";
  function buildStickersDOM() {
    const filterBar = document.getElementById("stickerFilterBar");
    const grid = document.getElementById("stickerGrid");
    if (!grid) return;
    const sets = ["All", ...Array.from(new Set(STICKERS.map(s => s.set)))];
    if (filterBar) {
      filterBar.innerHTML = "";
      sets.forEach(setName => {
        const subset = setName === "All" ? STICKERS : STICKERS.filter(s => s.set === setName);
        const ownedCount = subset.filter(s => state.stickers.includes(s.id)).length;
        const btn = document.createElement("button");
        btn.className = "stk-filter-btn" + (activeStickerSet === setName ? " active" : "");
        const setIcons = {
          "All": "🗂️",
          "Street Flavors": "🍢",
          "Icons & Rides": "🚌",
          "Fiesta & Heritage": "🎭",
          "Lutong Bahay": "🍲",
          "Kakanin & Sweets": "🍮",
          "Island Wonders": "🌋",
          "Wildlife & Flora": "🦅",
          "Laro ng Lahi": "🪁",
          "Music & Craft": "🎸",
          "Modern Diskarte": "👑"
        };
        const ico = setIcons[setName] || "✨";
        btn.title = `${setName} (${ownedCount}/${subset.length})`;
        btn.innerHTML = `<span class="stk-cat-ico">${ico}</span><span>${setName === "All" ? "All" : ""} ${ownedCount}/${subset.length}</span>`;
        btn.addEventListener("click", () => {
          activeStickerSet = setName;
          sfxTap();
          buildStickersDOM();
    buildShareUpgradesDOM();
        });
        filterBar.appendChild(btn);
      });
    }
    grid.innerHTML = "";
    const list = activeStickerSet === "All" ? STICKERS : STICKERS.filter(s => s.set === activeStickerSet);
    list.forEach(st => {
      const owned = state.stickers.includes(st.id);
      const card = document.createElement("div");
      card.className = `stk-card rarity-${st.rarity} ${owned ? "unlocked" : "locked"}`;
      const bonusTxt = [
        st.profitPct ? `+${st.profitPct}% Profit` : "",
        st.speedPct ? `+${st.speedPct}% Spd` : ""
      ].filter(Boolean).join(" · ");
      card.innerHTML = `
        <span class="stk-rarity">${st.rarity}</span>
        <div class="stk-icon">${owned ? getIconHTML(st.icon, "svg-ico-lg") : "❔"}</div>
        <div class="stk-name">${owned ? st.name : "Locked"}</div>
        <div class="stk-bonus">${bonusTxt}</div>
        <div class="stk-set">${st.set}</div>
      `;
      grid.appendChild(card);
    });
  }

  // Living Regional Skyline Canvas
  const canvas = document.getElementById("skyline");
  const ctx2d = canvas.getContext("2d");
  let skySparks = [];
  let vehX = 0;

  function resizeSkyline() { return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(120, Math.floor(rect.height * dpr));
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addSkylineSpark(bizId, color) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const slotW = rect.width / curCfg().businesses.length;
    skySparks.push({
      x: slotW * bizId + slotW / 2 + (Math.random() - 0.5) * 18,
      y: rect.height - 34,
      vy: -38 - Math.random() * 25,
      alpha: 1,
      color: color || "#fde68a"
    });
  }

  function drawSkylineDisabled(dt) {
    const w = canvas.parentElement.getBoundingClientRect().width;
    const h = canvas.parentElement.getBoundingClientRect().height;
    const key = state.activeIsland;
    const cfg = curCfg();
    const isl = curIsland();
    const builtCount = isl.owned.filter(c => c > 0).length;

    const sky = ctx2d.createLinearGradient(0, 0, 0, h);
    if (isl.rushRemaining > 0) {
      sky.addColorStop(0, "#7c2d12");
      sky.addColorStop(0.55, "#ea580c");
      sky.addColorStop(1, "#fde68a");
    } else if (key === "visayas") {
      sky.addColorStop(0, "#0e7490");
      sky.addColorStop(0.6, "#22d3ee");
      sky.addColorStop(1, "#fed7aa");
    } else if (key === "festival") {
      const fSky = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length].sky;
      sky.addColorStop(0, fSky[0]);
      sky.addColorStop(0.55, fSky[1]);
      sky.addColorStop(1, fSky[2]);
    } else if (key === "mindanao") {
      sky.addColorStop(0, "#064e3b");
      sky.addColorStop(0.6, "#059669");
      sky.addColorStop(1, "#fde68a");
    } else if (builtCount >= 7) {
      sky.addColorStop(0, "#0f172a");
      sky.addColorStop(0.55, "#1d4ed8");
      sky.addColorStop(1, "#f59e0b");
    } else {
      sky.addColorStop(0, "#1e3a8a");
      sky.addColorStop(0.65, "#3b82f6");
      sky.addColorStop(1, "#fbbf24");
    }
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h);

    // Sun glow
    ctx2d.fillStyle = "rgba(254, 243, 199, 0.28)";
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.4, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = "#fef3c7";
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.4, 22, 0, Math.PI * 2);
    ctx2d.fill();

    // Mindanao lush mountain ridge behind buildings
    if (key === "mindanao") {
      ctx2d.fillStyle = "rgba(6, 78, 59, 0.55)";
      ctx2d.beginPath();
      ctx2d.moveTo(0, h - 20);
      ctx2d.lineTo(w * 0.18, h - 85);
      ctx2d.lineTo(w * 0.36, h - 52);
      ctx2d.lineTo(w * 0.58, h - 105);
      ctx2d.lineTo(w * 0.82, h - 60);
      ctx2d.lineTo(w, h - 80);
      ctx2d.lineTo(w, h - 20);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Drifting ambient clouds / twinkling stars for visual depth
    const nowSec = performance.now() / 1000;
    if (key === "festival" || builtCount >= 7) {
      for (let st = 0; st < 18; st++) {
        const sx = (st * 73 + 29) % w;
        const sy = 14 + (st * 23) % (h * 0.45);
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(nowSec * 1.4 + st));
        ctx2d.fillStyle = `rgba(254, 249, 195, ${tw.toFixed(2)})`;
        ctx2d.fillRect(sx, sy, 2, 2);
      }
    } else {
      ctx2d.fillStyle = "rgba(255, 255, 255, 0.18)";
      for (let cl = 0; cl < 3; cl++) {
        const cx = ((nowSec * (10 + cl * 4)) + cl * (w * 0.38)) % (w + 90) - 45;
        const cy = 28 + cl * 16;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.arc(cx + 14, cy - 4, 17, 0, Math.PI * 2);
        ctx2d.arc(cx + 28, cy + 1, 13, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Palm tree silhouettes on Visayas/Mindanao edges
    if (key === "visayas" || key === "mindanao") {
      [22, w - 26].forEach((px, idx) => {
        ctx2d.strokeStyle = "rgba(15, 23, 42, 0.48)";
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(px, h - 22);
        ctx2d.quadraticCurveTo(px + (idx === 0 ? 8 : -8), h - 55, px + (idx === 0 ? 12 : -12), h - 78);
        ctx2d.stroke();
        const tx = px + (idx === 0 ? 12 : -12);
        const ty = h - 78;
        ctx2d.fillStyle = "rgba(6, 78, 59, 0.65)";
        [-0.9, -0.3, 0.4, 1.0].forEach(ang => {
          ctx2d.beginPath();
          ctx2d.ellipse(tx + Math.cos(ang) * 10, ty + Math.sin(ang) * 5, 11, 3.5, ang, 0, Math.PI * 2);
          ctx2d.fill();
        });
      });
    }

    // Rotating Festival decorations (Parols / Confetti / Kiping)
    if (key === "festival") {
      const fTheme = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
      for (let p = 0; p < 5; p++) {
        const px = w * (0.12 + p * 0.19);
        const py = 46 + (p % 2) * 14;
        ctx2d.save();
        ctx2d.translate(px, py);
        if (fTheme.id === "pasko") {
          ctx2d.rotate(Math.sin(nowSec + p) * 0.15);
          ctx2d.fillStyle = p % 2 === 0 ? "#fde047" : "#fb7185";
          ctx2d.beginPath();
          for (let k = 0; k < 10; k++) {
            const rad = k % 2 === 0 ? 12 : 5;
            const ang = (k * Math.PI) / 5 - Math.PI / 2;
            if (k === 0) ctx2d.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx2d.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx2d.closePath();
          ctx2d.fill();
        } else if (fTheme.id === "sinulog") {
          const confColors = ["#fde047", "#ec4899", "#38bdf8", "#a855f7", "#f97316"];
          ctx2d.fillStyle = confColors[p % confColors.length];
          ctx2d.rotate(nowSec * 1.6 + p);
          ctx2d.fillRect(-8, -3, 16, 6);
          ctx2d.fillRect(-3, -8, 6, 16);
        } else {
          // Pahiyas kiping leaf wafers
          const kipColors = ["#f43f5e", "#facc15", "#22c55e", "#fb923c", "#a855f7"];
          ctx2d.fillStyle = kipColors[p % kipColors.length];
          ctx2d.rotate(Math.sin(nowSec * 1.2 + p) * 0.18);
          ctx2d.beginPath();
          ctx2d.moveTo(0, -12);
          ctx2d.quadraticCurveTo(10, 0, 0, 14);
          ctx2d.quadraticCurveTo(-10, 0, 0, -12);
          ctx2d.fill();
        }
        ctx2d.restore();
      }
    }

    // Distant Philippine landmark silhouettes
    if (key === "luzon") {
      ctx2d.fillStyle = "rgba(30, 58, 138, 0.28)";
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.56, h - 24);
      ctx2d.quadraticCurveTo(w * 0.68, h - 104, w * 0.72, h - 120);
      ctx2d.quadraticCurveTo(w * 0.76, h - 104, w * 0.88, h - 24);
      ctx2d.closePath();
      ctx2d.fill();
    } else if (key === "visayas") {
      ctx2d.fillStyle = "rgba(15, 118, 110, 0.28)";
      [0.2, 0.36, 0.52, 0.7].forEach((pos, idx) => {
        ctx2d.beginPath();
        ctx2d.ellipse(w * pos, h - 24, 62 + idx * 8, 34 + (idx % 2) * 14, 0, Math.PI, 0);
        ctx2d.fill();
      });
    }

    const roadY = h - 24;
    const slotCount = cfg.businesses.length;
    const slotW = w / slotCount;
    for (let i = 0; i < slotCount; i++) {
      const owned = isl.owned[i];
      const bx = i * slotW + slotW * 0.12;
      const bw = slotW * 0.76;
      if (owned > 0) {
        const heightBoost = Math.min(20, Math.floor(owned / 15) * 4);
        const bh = 30 + i * 7 + heightBoost;
        ctx2d.fillStyle = cfg.businesses[i].color;
        ctx2d.fillRect(bx, roadY - bh, bw, bh);
        ctx2d.fillStyle = "rgba(15, 23, 42, 0.18)";
        ctx2d.fillRect(bx + bw - 6, roadY - bh, 6, bh);
        if (i < 4) {
          ctx2d.fillStyle = "#fff7ed";
          ctx2d.beginPath();
          ctx2d.moveTo(bx - 4, roadY - bh);
          ctx2d.lineTo(bx + bw / 2, roadY - bh - 12);
          ctx2d.lineTo(bx + bw + 4, roadY - bh);
          ctx2d.closePath();
          ctx2d.fill();
          ctx2d.fillStyle = "#b91c1c";
          ctx2d.fillRect(bx - 3, roadY - bh, bw + 6, 4);
        } else if (i >= 8) {
          ctx2d.fillStyle = "rgba(255,255,255,0.45)";
          ctx2d.beginPath();
          ctx2d.moveTo(bx, roadY - bh);
          ctx2d.lineTo(bx + bw * 0.25, roadY - bh - 14);
          ctx2d.lineTo(bx + bw * 0.75, roadY - bh - 14);
          ctx2d.lineTo(bx + bw, roadY - bh);
          ctx2d.closePath();
          ctx2d.fill();
        } else {
          ctx2d.fillStyle = "#1e293b";
          ctx2d.fillRect(bx - 3, roadY - bh - 5, bw + 6, 5);
        }
        ctx2d.fillStyle = "rgba(254, 249, 195, 0.9)";
        const cols = Math.max(2, Math.floor(bw / 14));
        const rows = Math.max(1, Math.floor((bh - 12) / 14));
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx2d.fillRect(bx + 6 + c * ((bw - 12) / cols), roadY - bh + 9 + r * 13, 5, 7);
          }
        }
      } else {
        ctx2d.fillStyle = "rgba(15, 23, 42, 0.24)";
        ctx2d.fillRect(bx, roadY - 6, bw, 6);
      }
    }

    if (key !== "visayas") {
      [w * 0.22, w * 0.5, w * 0.78].forEach(lx => {
        ctx2d.fillStyle = "rgba(254, 240, 138, 0.16)";
        ctx2d.beginPath();
        ctx2d.moveTo(lx, roadY - 26);
        ctx2d.lineTo(lx - 20, roadY);
        ctx2d.lineTo(lx + 20, roadY);
        ctx2d.closePath();
        ctx2d.fill();
      });
    }

    // Bottom strip (Road for Luzon/Mindanao, shimmering ocean for Visayas)
    if (key === "visayas") {
      ctx2d.fillStyle = "#0369a1";
      ctx2d.fillRect(0, roadY, w, 22);
      ctx2d.fillStyle = "rgba(186, 230, 253, 0.55)";
      for (let x = 0; x < w; x += 28) {
        ctx2d.fillRect((x + vehX * 0.3) % w, roadY + 6, 14, 2);
      }
    } else {
      ctx2d.fillStyle = "#1e293b";
      ctx2d.fillRect(0, roadY, w, 22);
      ctx2d.fillStyle = "#facc15";
      for (let x = 0; x < w; x += 36) {
        ctx2d.fillRect(x, roadY + 10, 18, 2);
      }
    }

    // Banderitas string lights when 3+ built
    if (builtCount >= 3) {
      ctx2d.strokeStyle = "rgba(255,255,255,0.45)";
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, 44);
      ctx2d.quadraticCurveTo(w * 0.5, 62, w, 44);
      ctx2d.stroke();
      const colors = ["#ef4444", "#facc15", "#10b981", "#3b82f6"];
      for (let i = 1; i < 16; i++) {
        const t = i / 16;
        const px = w * t;
        const py = (1 - t) * (1 - t) * 44 + 2 * (1 - t) * t * 62 + t * t * 44;
        ctx2d.fillStyle = colors[i % colors.length];
        ctx2d.beginPath();
        ctx2d.moveTo(px - 4, py);
        ctx2d.lineTo(px + 4, py);
        ctx2d.lineTo(px, py + 8);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }

    // Regional moving vehicle
    const speed = isl.rushRemaining > 0 ? 115 : 52;
    vehX = (vehX + dt * speed) % (w + 70);
    const vx = vehX - 50;
    if (key === "visayas") {
      // Island-hopping bangka boat
      ctx2d.fillStyle = "#f8fafc";
      ctx2d.beginPath();
      ctx2d.moveTo(vx, roadY + 4);
      ctx2d.lineTo(vx + 36, roadY + 4);
      ctx2d.lineTo(vx + 28, roadY + 13);
      ctx2d.lineTo(vx + 6, roadY + 13);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = "#0ea5e9";
      ctx2d.fillRect(vx + 10, roadY - 4, 14, 8);
      ctx2d.fillStyle = "#f59e0b";
      ctx2d.fillRect(vx - 6, roadY + 9, 48, 2);
    } else if (key === "mindanao") {
      // Cargo export truck
      ctx2d.fillStyle = "#10b981";
      ctx2d.fillRect(vx, roadY - 12, 28, 16);
      ctx2d.fillStyle = "#f8fafc";
      ctx2d.fillRect(vx + 28, roadY - 6, 12, 10);
      ctx2d.fillStyle = "#0f172a";
      ctx2d.beginPath();
      ctx2d.arc(vx + 8, roadY + 5, 4, 0, Math.PI * 2);
      ctx2d.arc(vx + 32, roadY + 5, 4, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      // Modern Luzon jeepney
      ctx2d.fillStyle = "#f59e0b";
      ctx2d.fillRect(vx, roadY - 11, 34, 15);
      ctx2d.fillStyle = "#2563eb";
      ctx2d.fillRect(vx + 4, roadY - 8, 22, 6);
      ctx2d.fillStyle = "#fef08a";
      ctx2d.fillRect(vx + 31, roadY - 4, 4, 4);
      ctx2d.fillStyle = "#0f172a";
      ctx2d.beginPath();
      ctx2d.arc(vx + 8, roadY + 5, 4, 0, Math.PI * 2);
      ctx2d.arc(vx + 26, roadY + 5, 4, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Sparks
    for (let i = skySparks.length - 1; i >= 0; i--) {
      const sp = skySparks[i];
      sp.y += sp.vy * dt;
      sp.alpha -= dt * 1.3;
      if (sp.alpha <= 0) { skySparks.splice(i, 1); continue; }
      ctx2d.globalAlpha = sp.alpha;
      ctx2d.fillStyle = sp.color;
      ctx2d.beginPath();
      ctx2d.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.globalAlpha = 1;
    }
  }

  // Main Simulation Loop — simulates ALL 3 islands simultaneously
  let lastFrame = performance.now();
  let saveTimer = 0;

  let achTimer = 0;
  function tick(now) {
    const rawDt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    const simDt = rawDt * state.speedMult;
    state.stats.playSeconds = (state.stats.playSeconds || 0) + rawDt;
    achTimer += rawDt;
    if (achTimer >= 1.0) {
      achTimer = 0;
      checkAchievements();
      if (activeTab === "trophies") renderTrophies();
    }

    ["luzon", "visayas", "mindanao", "festival"].forEach(key => {
      const cfg = ISLANDS[key];
      const isl = state.islands[key];

      if (isl.rushRemaining > 0) {
        isl.rushRemaining = Math.max(0, isl.rushRemaining - rawDt);
        if (isl.rushRemaining === 0) isl.rushCooldown = cfg.rushCD;
      } else if (isl.rushCooldown > 0) {
        isl.rushCooldown = Math.max(0, isl.rushCooldown - rawDt);
      }

      for (let i = 0; i < cfg.businesses.length; i++) {
        if (isl.owned[i] <= 0) continue;
        if (isl.managers[i]) isl.running[i] = true;
        if (!isl.running[i]) continue;

        const cycle = getCycleTime(key, i);
        isl.progress[i] += simDt;
        if (isl.progress[i] >= cycle) {
          const cyclesCompleted = isl.managers[i] ? Math.floor(isl.progress[i] / cycle) : 1;
          const earned = getUnitPayout(key, i) * cyclesCompleted;
          isl.cash += earned;
          isl.runEarned += earned;
          isl.lifetimeEarned += earned;
          if (key === state.activeIsland && earned >= Math.max(50, isl.cash * 0.08)) {
            const cm = document.getElementById("cashDisplay");
            cm.classList.add("bump");
            setTimeout(() => cm.classList.remove("bump"), 120);
          }
          if (isl.managers[i]) {
            isl.progress[i] = isl.progress[i] % cycle;
          } else {
            isl.progress[i] = 0;
            isl.running[i] = false;
          }
        }
      }
    });

    if (state.boxCooldown > 0) {
      state.boxCooldown = Math.max(0, state.boxCooldown - rawDt);
    }

    // Mindanao Export Shipment progress (once >=50 total units owned)
    const totalMindanao = state.islands.mindanao.owned.reduce((a, b) => a + b, 0);
    if (totalMindanao >= 250 && state.exportProgress < 100) {
      const expCount = (state.stats && state.stats.exports) || 0;
      const durSec = Math.min(1800, 300 + expCount * 120); // 5m base, +2m per export, max 30m
      state.exportProgress = Math.min(100, state.exportProgress + (simDt * 100 / durSec));
    }

    if (false) drawSkylineDisabled(rawDt);
    renderUI();

    saveTimer += rawDt;
    if (saveTimer > 3) {
      saveTimer = 0;
      saveState();
    }
    requestAnimationFrame(tick);
  }

  // Wire static controls
  document.querySelectorAll(".island-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeIsland = btn.dataset.island;
      document.querySelectorAll(".island-btn").forEach(b => b.classList.toggle("active", b === btn));
      sfxBuy();
      rebuildIslandDOM();
      if (audioUnlocked && state.bgmEnabled) startBgm();
      renderUI();
      saveState();
    });
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      sfxTap();
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === btn));
      ["businesses", "bantay", "stickers", "upgrades", "trophies"].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle("hidden", t !== activeTab);
      });
      if (activeTab === "trophies") { checkAchievements(); renderTrophies(); }
      if (typeof syncRightCircleActive === "function") syncRightCircleActive();
    });
  });

  document.getElementById("puhunanPill").addEventListener("click", () => {
    document.querySelector('.tab-btn[data-tab="upgrades"]').click();
  });

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.buyMode = btn.dataset.mode;
      renderUI();
    });
  });

  document.getElementById("speedToggle").addEventListener("click", () => {
    state.speedMult = state.speedMult === 1 ? 5 : 1;
    const btn = document.getElementById("speedToggle");
    btn.textContent = `${state.speedMult}× Speed`;
    btn.classList.toggle("speed-on", state.speedMult > 1);
    showToast(state.speedMult > 1 ? "Test speed enabled (5×)" : "Normal speed (1×)");
  });

  document.getElementById("muteToggle").addEventListener("click", () => {
    state.muted = !state.muted;
    document.getElementById("muteToggle").textContent = state.muted ? "🔇 Muted" : "🔊 On";
    if (!state.muted) sfxCoin();
    saveState();
  });

  document.getElementById("rushBtn").addEventListener("click", () => {
    const key = state.activeIsland;
    const cfg = curCfg();
    const isl = curIsland();
    if (key === "mindanao") {
      if (state.exportProgress >= 100) {
        state.exportProgress = 0;
        state.tradeCredits += 1;
        state.stats.exports = (state.stats.exports || 0) + 1;
        addXp(50);
        sfxPrestige();
        showToast(`🚢 Export shipped! +1 Global Trade Credit (+${state.tradeCredits * 10}% speed across PH!)`);
        for (let i = 0; i < 6; i++) addSkylineSpark(Math.floor(Math.random() * cfg.businesses.length), "#fde68a");
        saveState();
        renderUI();
      }
      return;
    }
    if (isl.rushRemaining > 0 || isl.rushCooldown > 0) return;
    isl.rushRemaining = cfg.rushDur;
    sfxRush();
    showToast(`${cfg.rushLabel} active for ${cfg.rushDur}s!`);
    for (let i = 0; i < 6; i++) addSkylineSpark(Math.floor(Math.random() * cfg.businesses.length), "#fde68a");
  });

  document.getElementById("prestigeBtn").addEventListener("click", () => {
    const key = state.activeIsland;
    const cfg = curCfg();
    const isl = curIsland();
    const claimable = getClaimableShares(key);
    if (claimable <= 0) return;
    openModal(
      `Cash out ${cfg.name} for Puhunan Shares?`,
      `Resetting restarts your ${cfg.name} businesses and cash (other islands stay intact!), and awards +${fmtNum(claimable)} permanent ${cfg.name} Shares (+${fmtNum(claimable * 5)}% profit boost).`,
      () => {
        isl.shares += claimable;
        state.stats.prestiges = (state.stats.prestiges || 0) + 1;
        addXp(100);
        isl.cash = 0;
        isl.runEarned = 0;
        isl.owned = cfg.businesses.map(b => b.startOwned || 0);
        isl.managers = cfg.businesses.map(() => false);
        isl.upgrades = cfg.businesses.map(() => false);
        isl.progress = cfg.businesses.map(() => 0);
        isl.running = cfg.businesses.map(() => false);
        sfxPrestige();
        buildShareUpgradesDOM();
        showToast(`✨ Claimed +${fmtNum(claimable)} ${cfg.name} Shares!`);
        saveState();
        renderUI();
        document.querySelector('.tab-btn[data-tab="businesses"]').click();
      }
    );
  });

  document.getElementById("hardResetBtn").addEventListener("click", () => {
    openModal(
      "Reset all three islands?",
      "This clears cash, businesses, Bantay managers, upgrades, Shares, and Global Trade Credits across Luzon, Visayas, and Mindanao.",
      () => {
        state = makeInitialState();
        document.getElementById("speedToggle").textContent = "1× Speed";
        document.getElementById("speedToggle").classList.remove("speed-on");
        document.getElementById("muteToggle").textContent = "🔊 On";
        if (typeof updateStreakPill === "function") updateStreakPill();
        if (typeof updateMusicButtons === "function") updateMusicButtons();
        if (typeof syncBuyModeTag === "function") syncBuyModeTag();
        if (typeof updateFloatingIslandsLabel === "function" && document.getElementById("fiCurrentLabel")) updateFloatingIslandsLabel();
        if (typeof checkAchievements === "function") checkAchievements();
        if (typeof renderTrophies === "function") renderTrophies();
        if (typeof updateRankUI === "function") updateRankUI();
        if (audioUnlocked && state.bgmEnabled) startBgm();
        document.getElementById("speedToggle").classList.remove("speed-on");
        document.querySelectorAll(".island-btn").forEach(b => b.classList.toggle("active", b.dataset.island === "luzon"));
        saveState();
        rebuildIslandDOM();
        renderUI();
        showToast("Fresh save started!");
      }
    );
  });

  document.getElementById("rotateFestBtn").addEventListener("click", () => {
    const curId = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length].id;
    const curMonthIdx = FEST_MONTH_ORDER.indexOf(curId);
    const nextTid = FEST_MONTH_ORDER[(curMonthIdx + 1) % FEST_MONTH_ORDER.length];
    const nextIdx = FESTIVAL_ROTATION.findIndex(f => f.id === nextTid);
    state.festIndex = nextIdx >= 0 ? nextIdx : (state.festIndex + 1) % FESTIVAL_ROTATION.length;
    state.festEndsAt = getNextMonthStartMs();
    applyActiveFestivalTheme();
    const f = FESTIVAL_ROTATION[state.festIndex];
    sfxHire();
    showToast(`${f.emoji} ${f.name} (${FEST_MONTH_NAMES[f.id]} event)`);
    rebuildIslandDOM();
    renderUI();
    saveState();
  });

  document.getElementById("balikbayanBtn").addEventListener("click", () => {
    const locked = STICKERS.filter(st => !state.stickers.includes(st.id));
    if (state.boxCooldown > 0 || locked.length === 0) return;
    const weights = { Common: 65, Rare: 28, Mythic: 7 };
    const roll = Math.random();
    const commons = locked.filter(s => s.rarity === "Common");
    const rares = locked.filter(s => s.rarity === "Rare");
    const mythics = locked.filter(s => s.rarity === "Mythic");
    const totalW = (commons.length ? weights.Common : 0) + (rares.length ? weights.Rare : 0) + (mythics.length ? weights.Mythic : 0);
    let r = roll * totalW;
    let pool = locked;
    if (commons.length && (r -= weights.Common) < 0) pool = commons;
    else if (rares.length && (r -= weights.Rare) < 0) pool = rares;
    else if (mythics.length) pool = mythics;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    state.stickers.push(pick.id);
    addXp(40);
    state.boxCooldown = 35;
    sfxSticker(pick.rarity);
    if (pick.rarity !== "Common") {
      spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, pick.rarity === "Mythic" ? 34 : 20);
    }
    buildStickersDOM();
    renderUI();
    saveState();
    openModal(
      `${pick.icon} New ${pick.rarity} Sticker!`,
      `You unboxed "${pick.name}" (${pick.set}). Permanent bonus added to all islands: ${pick.profitPct ? "+" + pick.profitPct + "% Profit " : ""}${pick.speedPct ? "+" + pick.speedPct + "% Speed" : ""}`,
      () => {}
    );
  });

  document.getElementById("modalCancel").addEventListener("click", closeModal);
  document.getElementById("modalConfirm").addEventListener("click", () => {
    const fn = pendingConfirm;
    closeModal();
    if (fn) fn();
  });

  window.addEventListener("resize", resizeSkyline);
  // --- Offline Earnings (capped at 8 hours, 1x base speed) ---
  const OFFLINE_CAP_SEC = 8 * 3600;
  let pendingOffline = null;

  function formatDurationAway(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (h > 0) return m > 0 ? `${h}h ${m}m` : `${h}h`;
    return `${Math.max(1, m)}m`;
  }

  function computeOfflineEarnings() {
    const now = Date.now();
    const rawElapsed = Math.floor((now - (state.lastSaved || now)) / 1000);
    if (rawElapsed < 60) return null;
    const capped = rawElapsed > OFFLINE_CAP_SEC;
    const elapsed = Math.min(rawElapsed, OFFLINE_CAP_SEC);
    const breakdown = [];
    let total = 0;
    ["luzon", "visayas", "mindanao", "festival"].forEach(key => {
      const rate1x = getTotalPerSec(key) / (state.speedMult || 1);
      if (rate1x > 0) {
        const amt = rate1x * elapsed;
        total += amt;
        breakdown.push({ key, name: key === "festival" ? FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length].name : ISLANDS[key].name, amt });
      }
    });
    if (total <= 0) return null;
    return { elapsed, capped, total, breakdown };
  }

  function openOfflineModal(data) {
    pendingOffline = data;
    const dur = formatDurationAway(data.elapsed);
    document.getElementById("offlineSub").textContent = data.capped
      ? `You were away for over 8 hours (earnings capped at ${dur}). Your Bantay managers kept earning!`
      : `You were away for ${dur}. Your Bantay managers kept your businesses humming!`;
    document.getElementById("offlineTotal").textContent = `+${fmtPeso(data.total)}`;
    const list = document.getElementById("offlineList");
    list.innerHTML = data.breakdown.map(r => `<div class="welcome-row"><span>${r.name}</span><span class="amt">+${fmtPeso(r.amt)}</span></div>`).join("");
    document.getElementById("offlineModal").classList.remove("hidden");
  }

  document.getElementById("offlineClaimBtn").addEventListener("click", () => {
    if (pendingOffline) {
      pendingOffline.breakdown.forEach(r => {
        const isl = state.islands[r.key];
        isl.cash += r.amt;
        isl.runEarned += r.amt;
        isl.lifetimeEarned += r.amt;
      });
      sfxPrestige();
      showToast(`Claimed ${fmtPeso(pendingOffline.total)} offline earnings!`);
      pendingOffline = null;
      saveState();
      renderUI();
    }
    document.getElementById("offlineModal").classList.add("hidden");
  });

  // --- 7-Day Balik-Tindahan Daily Login Streak ---
  const STREAK_REWARDS = [
    { day: 1, icon: "💵", label: "₱500+ Cash", minCash: 500, mins: 10 },
    { day: 2, icon: "📦", label: "Free Box", box: true },
    { day: 3, icon: "💰", label: "₱2.5K+ Cash", minCash: 2500, mins: 20 },
    { day: 4, icon: "🚢", label: "+1 Trade Credit", credit: 1 },
    { day: 5, icon: "🤑", label: "₱10K+ Cash", minCash: 10000, mins: 30 },
    { day: 6, icon: "🎁", label: "Box + ₱25K", box: true, minCash: 25000, mins: 35 },
    { day: 7, icon: "👑", label: "Jackpot: Box + Credit + ₱50K+", box: true, credit: 1, minCash: 50000, mins: 60 }
  ];

  function localDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function isStreakReady() {
    return state.streakLastDate !== localDateKey();
  }

  function nextStreakDay() {
    if (!isStreakReady()) return state.streakDay || 1;
    const today = new Date();
    const yest = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const yKey = localDateKey(yest);
    if (state.streakLastDate === yKey && state.streakDay < 7) {
      return state.streakDay + 1;
    }
    if (state.streakLastDate === yKey && state.streakDay >= 7) {
      return 1;
    }
    return 1;
  }

  function updateStreakPill() {
    const btn = document.getElementById("streakBtn");
    const txt = document.getElementById("streakBtnText");
    const dot = document.getElementById("streakDot");
    const ready = isStreakReady();
    const day = ready ? nextStreakDay() : (state.streakDay || 1);
    txt.textContent = ready ? `Day ${day}!` : `Day ${day}`;
    btn.classList.toggle("streak-ready", ready);
    dot.style.display = ready ? "block" : "none";
  }

  function renderStreakModal() {
    const ready = isStreakReady();
    const targetDay = nextStreakDay();
    const claimedUpTo = ready ? targetDay - 1 : (state.streakDay || 0);
    const grid = document.getElementById("streakGrid");
    grid.innerHTML = STREAK_REWARDS.map(r => {
      const isClaimed = r.day <= claimedUpTo;
      const isToday = ready && r.day === targetDay;
      const cls = ["streak-day", r.day === 7 ? "day7" : "", isClaimed ? "claimed" : "", isToday ? "today" : ""].filter(Boolean).join(" ");
      return `<div class="${cls}">
        ${isClaimed ? `<span class="streak-check">✓</span>` : ""}
        <div class="streak-day-num">Day ${r.day}</div>
        <div class="streak-day-icon">${r.icon}</div>
        <div class="streak-day-label">${r.label}</div>
      </div>`;
    }).join("");
    const claimBtn = document.getElementById("streakClaimBtn");
    claimBtn.disabled = !ready;
    claimBtn.textContent = ready ? `Claim Day ${targetDay}` : "Claimed Today ✓";
    document.getElementById("streakSub").textContent = ready
      ? `Your Day ${targetDay} Balik-Tindahan reward is ready! Check in daily to reach the Day 7 Jackpot.`
      : `You already claimed Day ${state.streakDay || 1}. Come back tomorrow to keep your streak going!`;
  }

  function openStreakModal() {
    renderStreakModal();
    document.getElementById("streakModal").classList.remove("hidden");
  }

  function grantFreeBoxSticker() {
    state.boxCooldown = 0;
    const locked = STICKERS.filter(st => !state.stickers.includes(st.id));
    if (locked.length > 0) {
      const pick = locked[Math.floor(Math.random() * locked.length)];
      state.stickers.push(pick.id);
      buildStickersDOM();
      return pick;
    }
    return null;
  }

  document.getElementById("streakBtn").addEventListener("click", openStreakModal);
  document.getElementById("streakCloseBtn").addEventListener("click", () => {
    document.getElementById("streakModal").classList.add("hidden");
  });
  document.getElementById("streakClaimBtn").addEventListener("click", () => {
    if (!isStreakReady()) return;
    const day = nextStreakDay();
    const reward = STREAK_REWARDS[day - 1];
    state.streakDay = day;
    state.streakLastDate = localDateKey();
    addXp(35);
    const parts = [];
    if (reward.minCash) {
      const rate1x = getTotalPerSec(state.activeIsland) / (state.speedMult || 1);
      const amt = Math.max(reward.minCash, rate1x * (reward.mins || 10) * 60);
      const isl = state.islands[state.activeIsland];
      isl.cash += amt;
      isl.runEarned += amt;
      isl.lifetimeEarned += amt;
      parts.push(`+${fmtPeso(amt)}`);
    }
    if (reward.credit) {
      state.tradeCredits += reward.credit;
      parts.push(`+${reward.credit} Trade Credit`);
    }
    if (reward.box) {
      const sticker = grantFreeBoxSticker();
      parts.push(sticker ? `Sticker: ${sticker.name}` : "Box Cooldown Reset");
    }
    sfxSticker(day === 7 ? "Mythic" : "Rare");
    spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.45, day === 7 ? 32 : 16);
    updateStreakPill();
    updateMusicButtons();
    updateRankUI();
    syncBuyModeTag();
    document.body.setAttribute("data-active-island", state.activeIsland);
    updateFloatingIslandsLabel();
    syncFixedOffsets();
    renderStreakModal();
    renderUI();
    saveState();
    showToast(`Day ${day} claimed: ${parts.join(" · ")}`);
  });

  window.addEventListener("beforeunload", saveState);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveState();
  });


  // --- Settings Drawer & Base64 Save Export/Import ---
  const settingsModal = document.getElementById("settingsModal");
  const saveCodeBox = document.getElementById("saveCodeBox");
  document.getElementById("settingsCloseBtn").addEventListener("click", () => {
    settingsModal.classList.add("hidden");
  });
  document.getElementById("settingsResetBtn").addEventListener("click", () => {
    settingsModal.classList.add("hidden");
    document.getElementById("hardResetBtn").click();
  });
  document.getElementById("exportSaveBtn").addEventListener("click", () => {
    try {
      saveState();
      const raw = JSON.stringify(state);
      const b64 = btoa(unescape(encodeURIComponent(raw)));
      saveCodeBox.value = b64;
      saveCodeBox.focus();
      saveCodeBox.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(b64).catch(() => {});
      }
      sfxBuy();
      showToast("Save backup code generated & selected!");
    } catch (e) {
      showToast("Could not export save code.");
    }
  });
  document.getElementById("importSaveBtn").addEventListener("click", () => {
    const rawCode = (saveCodeBox.value || "").trim();
    if (!rawCode) {
      showToast("Paste a save backup code first.");
      return;
    }
    try {
      const jsonStr = decodeURIComponent(escape(atob(rawCode)));
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== "object" || !parsed.islands || !parsed.islands.luzon) {
        throw new Error("Invalid save structure");
      }
      localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
      state = loadState();
      document.querySelectorAll(".island-btn").forEach(b => b.classList.toggle("active", b.dataset.island === state.activeIsland));
      document.getElementById("muteToggle").textContent = state.muted ? "🔇 Muted" : "🔊 On";
      document.getElementById("speedToggle").textContent = `${state.speedMult}× Speed`;
      document.getElementById("speedToggle").classList.toggle("speed-on", state.speedMult > 1);
      applyActiveFestivalTheme();
      rebuildIslandDOM();
      buildStickersDOM();
      updateStreakPill();
      updateMusicButtons();
      syncBuyModeTag();
      updateFloatingIslandsLabel();
      checkAchievements();
      renderTrophies();
      updateRankUI();
      if (audioUnlocked && state.bgmEnabled) startBgm();
      renderUI();
      sfxPrestige();
      spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 22);
      settingsModal.classList.add("hidden");
      showToast("Save backup restored!");
    } catch (e) {
      showToast("Invalid save code — check and try again.");
    }
  });


  // --- Achievements & Lifetime Stats ---
  function totalLifetimeAll() {
    return ["luzon", "visayas", "mindanao", "festival"].reduce((s, k) => s + (state.islands[k].lifetimeEarned || 0), 0);
  }
  function totalManagersHired() {
    return ["luzon", "visayas", "mindanao", "festival"].reduce((s, k) => s + state.islands[k].managers.filter(Boolean).length, 0);
  }
  function totalManagersMax() {
    return ["luzon", "visayas", "mindanao", "festival"].reduce((s, k) => s + ISLANDS[k].businesses.length, 0);
  }
  function totalPerSecAll() {
    return ["luzon", "visayas", "mindanao", "festival"].reduce((s, k) => s + (getTotalPerSec(k) / (state.speedMult || 1)), 0);
  }
  function hasBusinessAllMain() {
    return ["luzon", "visayas", "mindanao"].every(k => state.islands[k].owned.some(n => n > 0));
  }
  function hasAnyMilestone() {
    return ["luzon", "visayas", "mindanao", "festival"].some(k => state.islands[k].owned.some(n => n >= 25));
  }
  function formatPlayTime(sec) {
    const s = Math.floor(sec || 0);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${rem}s`;
    return `${rem}s`;
  }

  const ACHIEVEMENTS = [
    { id: "earn_100", icon: "🪙", name: "Unang Barya", desc: "Earn ₱100 lifetime total", check: () => totalLifetimeAll() >= 100 },
    { id: "tap_25", icon: "👆", name: "Merienda Hustler", desc: "Tap businesses 25 times", check: () => (state.stats.taps || 0) >= 25 },
    { id: "tap_150", icon: "🔥", name: "Suki Legend", desc: "Tap businesses 150 times", check: () => (state.stats.taps || 0) >= 150 },
    { id: "earn_1k", icon: "💵", name: "Libo Club", desc: "Earn ₱1,000 lifetime total", check: () => totalLifetimeAll() >= 1000 },
    { id: "earn_1m", icon: "💎", name: "Isang Milyon", desc: "Earn ₱1M lifetime total", check: () => totalLifetimeAll() >= 1e6 },
    { id: "earn_1b", icon: "👑", name: "Bilyonaryo", desc: "Earn ₱1B lifetime total", check: () => totalLifetimeAll() >= 1e9 },
    { id: "mgr_1", icon: "🤝", name: "Unang Bantay", desc: "Hire 1 Bantay manager", check: () => totalManagersHired() >= 1 },
    { id: "mgr_10", icon: "🏢", name: "Team Manager", desc: "Hire 10 Bantay managers", check: () => totalManagersHired() >= 10 },
    { id: "all_islands", icon: "🇵🇭", name: "Archipelago Boss", desc: "Own a business on Luzon, Visayas & Mindanao", check: () => hasBusinessAllMain() },
    { id: "ms_25", icon: "⚡", name: "Speed Demon", desc: "Reach level 25 on any business", check: () => hasAnyMilestone() },
    { id: "prestige_1", icon: "✨", name: "Unang Puhunan", desc: "Prestige once on any island", check: () => (state.stats.prestiges || 0) >= 1 },
    { id: "stk_1", icon: "📦", name: "Sticker Starter", desc: "Unbox 1 Kultura sticker", check: () => state.stickers.length >= 1 },
    { id: "stk_6", icon: "🌟", name: "Kolektor", desc: "Collect 6 Kultura stickers", check: () => state.stickers.length >= 6 },
    { id: "stk_25", icon: "📚", name: "Album Keeper", desc: "Collect 25 Kultura stickers", check: () => state.stickers.length >= 25 },
    { id: "stk_50", icon: "🏆", name: "Halfway Legend", desc: "Collect 50 Kultura stickers", check: () => state.stickers.length >= 50 },
    { id: "stk_12", icon: "🎉", name: "Kultura Master", desc: "Collect all 100 stickers", check: () => state.stickers.length >= STICKERS.length },
    { id: "fest_1", icon: "🎆", name: "Fiesta Goer", desc: "Claim a festival milestone", check: () => Object.values(state.festClaimedByTheme || {}).some(arr => Array.isArray(arr) && arr.some(Boolean)) },
    { id: "streak_1", icon: "📅", name: "Balik-Tindahan", desc: "Claim a daily login streak reward", check: () => (state.streakDay || 0) >= 1 }
  ];

  function getAchievementMult() {
    const count = Array.isArray(state.achievements) ? state.achievements.length : 0;
    return 1 + count * 0.02;
  }

  function checkAchievements() {
    if (!Array.isArray(state.achievements)) state.achievements = [];
    let newly = [];
    ACHIEVEMENTS.forEach(a => {
      if (!state.achievements.includes(a.id) && a.check()) {
        state.achievements.push(a.id);
        newly.push(a);
      }
    });
    if (newly.length > 0) {
      sfxMilestone();
      spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.25, 18);
      showToast(`🏆 Unlocked: ${newly[0].name} (+2% Global Profit!)`);
      saveState();
    }
  }

  function renderTrophies() {
    const unlockedCount = (state.achievements || []).length;
    const bonusPct = unlockedCount * 2;
    const pill = document.getElementById("trophyBonusPill");
    if (pill) pill.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} Badges · +${bonusPct}% Global Profit`;

    const sg = document.getElementById("statsGrid");
    if (sg) {
      sg.innerHTML = [
        { label: "Total Lifetime", val: fmtPeso(totalLifetimeAll()) },
        { label: "Base Income / sec", val: fmtPeso(totalPerSecAll()) + "/s" },
        { label: "Manual Taps", val: fmtNum(state.stats.taps || 0) },
        { label: "Time Played", val: formatPlayTime(state.stats.playSeconds) },
        { label: "Bantay Hired", val: `${totalManagersHired()} / ${totalManagersMax()}` },
        { label: "Prestiges / Exports", val: `${state.stats.prestiges || 0} / ${state.stats.exports || 0}` }
      ].map(s => `<div class="stat-tile"><div class="stat-tile-label">${s.label}</div><div class="stat-tile-val">${s.val}</div></div>`).join("");
    }

    const ag = document.getElementById("achGrid");
    if (ag) {
      ag.innerHTML = ACHIEVEMENTS.map(a => {
        const ok = (state.achievements || []).includes(a.id);
        return `<div class="ach-card ${ok ? "unlocked" : ""}">
          <div class="ach-icon">${a.icon}</div>
          <div class="ach-body">
            <div class="ach-name">${a.name}</div>
            <div class="ach-desc">${a.desc}</div>
          </div>
          <div class="ach-status">${ok ? "✓ Done" : "Locked"}</div>
        </div>`;
      }).join("");
    }
  }


  // --- Music Controls & Autoplay Unlock ---
  function toggleBgm() {
    state.bgmEnabled = !state.bgmEnabled;
    updateMusicButtons();
    if (state.bgmEnabled) {
      startBgm();
      sfxTap();
      showToast("🎵 Island soundtrack on");
    } else {
      if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
      showToast("Music muted");
    }
    saveState();
  }
  document.getElementById("bgmToggle").addEventListener("click", toggleBgm);
  document.getElementById("bgmVolSlider").addEventListener("input", (e) => {
    state.bgmVolume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
    updateMusicButtons();
    saveState();
  });
  let audioUnlocked = false;
  function unlockAudioOnce() {
    const ctx = ensureRawAudio();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        ctx.resume().then(() => {
          if (ctx.state === "running") {
            audioUnlocked = true;
            updateMusicButtons();
            if (state.bgmEnabled && !bgmTimer && !document.hidden) startBgm();
          }
        }).catch(() => {});
      } catch (e) {}
    } else if (ctx.state === "running") {
      audioUnlocked = true;
      updateMusicButtons();
      if (state.bgmEnabled && !bgmTimer && !document.hidden) startBgm();
      document.removeEventListener("pointerdown", unlockAudioOnce, true);
      document.removeEventListener("touchstart", unlockAudioOnce, true);
      document.removeEventListener("click", unlockAudioOnce, true);
      document.removeEventListener("keydown", unlockAudioOnce, true);
    }
  }
  document.addEventListener("pointerdown", unlockAudioOnce, { capture: true, passive: true });
  document.addEventListener("touchstart", unlockAudioOnce, { capture: true, passive: true });
  document.addEventListener("click", unlockAudioOnce, { capture: true, passive: true });
  document.addEventListener("keydown", unlockAudioOnce, { capture: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
    } else if (audioUnlocked && state.bgmEnabled) {
      startBgm();
    }
  });


  // --- AdCap Floating Hamburger Menu & Notification Dots ---
  const adcapFab = document.getElementById("adcapFab");
  const adcapOverlay = document.getElementById("adcapMenuOverlay");
  const adcapClose = document.getElementById("adcapMenuClose");

  function syncAdCapMenuDots() {
    const bAff = !document.getElementById("bantayDot").classList.contains("hidden");
    const sAff = !document.getElementById("stickerDot").classList.contains("hidden");
    const uAff = !document.getElementById("upgradeDot").classList.contains("hidden");
    const stReady = typeof isStreakReady === "function" && isStreakReady();
    document.getElementById("mDotBantay").classList.toggle("alert", bAff);
    document.getElementById("mDotStickers").classList.toggle("alert", sAff);
    document.getElementById("mDotUpgrades").classList.toggle("alert", uAff);
    document.getElementById("mDotStreak").classList.toggle("alert", stReady);
    const _rb = document.getElementById("rcDotBantay"); if (_rb) _rb.classList.toggle("hidden", !bAff);
    const _rs = document.getElementById("rcDotStickers"); if (_rs) _rs.classList.toggle("hidden", !sAff);
    const _ru = document.getElementById("rcDotUpgrades"); if (_ru) _ru.classList.toggle("hidden", !uAff);
    if (typeof syncRightCircleActive === "function") syncRightCircleActive();
    document.getElementById("adcapFabBang").classList.toggle("hidden", !(bAff || sAff || uAff || stReady));
    const mLbl = document.getElementById("mMusicLabel");
    if (mLbl) mLbl.textContent = state.bgmEnabled ? "Music: On" : "Music: Off";
  }

  adcapFab.addEventListener("click", () => {
    sfxTap();
    syncAdCapMenuDots();
    adcapOverlay.classList.remove("hidden");
  });
  adcapClose.addEventListener("click", () => {
    sfxTap();
    adcapOverlay.classList.add("hidden");
  });
  adcapOverlay.addEventListener("click", (e) => {
    if (e.target === adcapOverlay) adcapOverlay.classList.add("hidden");
  });
  document.querySelectorAll("[data-menu-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.menuAction;
      adcapOverlay.classList.add("hidden");
      sfxTap();
      if (act.startsWith("tab-")) {
        const t = act.replace("tab-", "");
        const tabBtn = document.querySelector(`.tab-btn[data-tab="${t}"]`);
        if (tabBtn) tabBtn.click();
      } else if (act === "streak") {
        openStreakModal();
      } else if (act === "music") {
        toggleBgm();
      } else if (act === "settings") {
        document.getElementById("settingsModal").classList.remove("hidden");
      }
    });
  });


  // --- Fixed Header Offset & Floating "Islands" Switcher ---
  const ISLAND_ORDER = ["luzon", "visayas", "mindanao", "festival"];

  function syncFixedOffsets() {
    const hdr = document.querySelector("header");
    const mainEl = document.querySelector("main");
    const fiEl = document.getElementById("floatingIslands");
    if (hdr && mainEl) {
      const h = hdr.getBoundingClientRect().height;
      mainEl.style.paddingTop = "";
      if (fiEl) fiEl.style.top = "auto";
      const rStack = document.getElementById("rightFabStack");
      if (rStack) rStack.style.top = Math.ceil(h + 14) + "px";
      const tst = document.getElementById("toast");
      if (tst) tst.style.top = Math.ceil(h + 10) + "px";
    }
  }


  function ensureUnlockedIslandsObj() {
    if (!state.unlockedIslands) {
      state.unlockedIslands = { luzon: true, visayas: false, mindanao: false, festival: false };
    }
    state.unlockedIslands.luzon = true;
    // Save-safety migration: auto-unlock ONLY if player actually earned cash or shares (ignore default startOwned: 1)
    ["visayas", "mindanao"].forEach(k => {
      const isl = state.islands && state.islands[k];
      if (isl && (isl.lifetimeEarned > 0 || isl.shares > 0)) {
        state.unlockedIslands[k] = true;
      }
    });
    const fIsl = state.islands && state.islands.festival;
    if (fIsl && fIsl.lifetimeEarned > 0) {
      state.unlockedIslands.festival = true;
    }
  }

  function isIslandUnlocked(key) {
    ensureUnlockedIslandsObj();
    if (key === "luzon") return true;
    return !!state.unlockedIslands[key];
  }

  function getTotalSharesAll() {
    return (state.islands.luzon.shares || 0) + (state.islands.visayas.shares || 0) + (state.islands.mindanao.shares || 0);
  }

  function getIslandGate(key) {
    const rankLv = (typeof getRankInfo === "function") ? getRankInfo().cur.lv : 1;
    const luzonLife = state.islands.luzon.lifetimeEarned || 0;
    const visLife = state.islands.visayas.lifetimeEarned || 0;
    const totalShares = getTotalSharesAll();
    if (key === "visayas") {
      return {
        title: "🏝️ Visayas · Tourism & Craft",
        perk: "Unlock tourism resorts & artisan crafts to boost Luzon profits!",
        goals: [
          { label: "Luzon Lifetime Earned", cur: luzonLife, req: 5e6, fmt: fmtPeso },
          { label: "Diskarte Rank", cur: rankLv, req: 5, fmt: v => `Lv ${Math.floor(v)}` }
        ]
      };
    }
    if (key === "mindanao") {
      return {
        title: "🌾 Mindanao · Agri-Tech & Ports",
        perk: "Unlock agri-tech hubs & Mindanao Exports for Global Trade Credits!",
        goals: [
          { label: "Visayas Lifetime Earned", cur: visLife, req: 50e6, fmt: fmtPeso },
          { label: "Total Shares (All Islands)", cur: totalShares, req: 10, fmt: v => fmtNum(Math.floor(v)) },
          { label: "Diskarte Rank", cur: rankLv, req: 15, fmt: v => `Lv ${Math.floor(v)}` }
        ]
      };
    }
    if (key === "festival") {
      const f = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
      return {
        title: `${f.emoji} ${f.name} · Limited Fiesta`,
        perk: "Unlock rotating fiestas for bonus Trade Credits, Shares, and Parol Crown!",
        goals: [
          { label: "Diskarte Rank", cur: rankLv, req: 5, fmt: v => `Lv ${Math.floor(v)}` }
        ]
      };
    }
    return null;
  }

  function updateIslandLockUI() {
    const key = state.activeIsland;
    const lockCard = document.getElementById("islandLockCard");
    const bizGrid = document.getElementById("bizGrid");
    if (!lockCard || !bizGrid) return;
    if (isIslandUnlocked(key)) {
      lockCard.classList.add("hidden");
      bizGrid.classList.remove("hidden");
      return;
    }
    bizGrid.classList.add("hidden");
    lockCard.classList.remove("hidden");
    const gate = getIslandGate(key);
    if (!gate) return;
    setText(document.getElementById("ilcTitle"), gate.title.replace(/^[^A-Za-z]+/, "").trim() ? gate.title : key);
    setText(document.getElementById("ilcPerk"), gate.perk);

    const goalsEl = document.getElementById("ilcGoals");
    const allMet = gate.goals.every(g => g.cur >= g.req);
    const sig = gate.goals.map(g => `${Math.floor(g.cur)}/${g.req}`).join("|");
    if (goalsEl.dataset.sig !== sig) {
      goalsEl.dataset.sig = sig;
      goalsEl.innerHTML = gate.goals.map(g => {
        const met = g.cur >= g.req;
        const pct = Math.min(100, Math.max(0, (g.cur / g.req) * 100)).toFixed(1);
        return `<div class="ilc-goal ${met ? "met" : ""}">
          <div class="ilc-goal-top">
            <span>${met ? "✅" : "🎯"} ${g.label}</span>
            <span>${g.fmt(Math.min(g.cur, g.req))} / ${g.fmt(g.req)}</span>
          </div>
          <div class="ilc-goal-bar"><div class="ilc-goal-fill" style="width:${pct}%"></div></div>
        </div>`;
      }).join("");
    }
    const uBtn = document.getElementById("ilcUnlockBtn");
    setDisabled(uBtn, !allMet);
    setText(uBtn, allMet ? `🎉 Unlock ${ISLANDS[key].name}! (+100 XP)` : "Complete Goals to Unlock");
    setText(document.getElementById("ilcBadge"), allMet ? "✨ Ready to Unlock!" : "🔒 Island Locked");
  }

  document.getElementById("ilcUnlockBtn").addEventListener("click", () => {
    const key = state.activeIsland;
    const gate = getIslandGate(key);
    if (!gate || isIslandUnlocked(key)) return;
    if (!gate.goals.every(g => g.cur >= g.req)) return;
    state.unlockedIslands[key] = true;
    addXp(100);
    try { sfxPrestige(); } catch (e) {}
    spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 42);
    showToast(`🎉 ${ISLANDS[key].name} Unlocked! +100 Diskarte XP!`);
    saveState();
    updateFloatingIslandsLabel();
    updateIslandLockUI();
    renderUI();
  });

  function updateFloatingIslandsLabel() {
    document.body.setAttribute("data-active-island", state.activeIsland);
    const lbl = document.getElementById("fiCurrentLabel");
    const sub = document.getElementById("fiSubTimer");
    if (!lbl) return;
    const key = state.activeIsland;
    const lockPfx = isIslandUnlocked(key) ? "" : "🔒 ";
    if (key === "luzon") {
      lbl.textContent = "🏙️ Luzon · Urban Scale";
      if (sub) sub.classList.add("hidden");
    } else if (key === "visayas") {
      lbl.textContent = `${lockPfx}🏝️ Visayas · Tourism & Craft`;
      if (sub) sub.classList.add("hidden");
    } else if (key === "mindanao") {
      lbl.textContent = `${lockPfx}🌾 Mindanao · Agri-Tech & Ports`;
      if (sub) sub.classList.add("hidden");
    } else {
      const f = FESTIVAL_ROTATION[state.festIndex % FESTIVAL_ROTATION.length];
      lbl.textContent = `${lockPfx}${f.emoji} ${f.name}`;
      const ft = document.getElementById("festTimer");
      if (sub) {
        sub.textContent = ft ? ft.textContent : "Live";
        sub.classList.remove("hidden");
      }
    }
  }

  function cycleIsland(dir) {
    const idx = ISLAND_ORDER.indexOf(state.activeIsland);
    const nextIdx = (idx + dir + ISLAND_ORDER.length) % ISLAND_ORDER.length;
    const nextKey = ISLAND_ORDER[nextIdx];
    state.activeIsland = nextKey;
    document.querySelectorAll(".island-btn").forEach(b => b.classList.toggle("active", b.dataset.island === nextKey));
    document.body.setAttribute("data-active-island", nextKey);
    // If user is on a global tab (Stickers/Tropeo/Bantay/Puhunan), switch to Shop so the island page matches!
    if (activeTab !== "businesses") {
      const shopBtn = document.querySelector('.tab-btn[data-tab="businesses"]');
      if (shopBtn) shopBtn.click();
    }
    sfxBuy();
    rebuildIslandDOM();
    if (audioUnlocked && state.bgmEnabled) startBgm();
    updateFloatingIslandsLabel();
    renderUI();
    syncFixedOffsets();
    saveState();
  }

  document.getElementById("fiPrevBtn").addEventListener("click", () => cycleIsland(-1));
  document.getElementById("fiNextBtn").addEventListener("click", () => cycleIsland(1));
  window.addEventListener("resize", syncFixedOffsets);


  // --- Stacked Price-Tag Buy Multiplier Cycling (×1 -> ×10 -> Max) ---
  const BUY_MODES = ["1", "10", "max"];
  function syncBuyModeTag() {
    const valEl = document.getElementById("buyModeTagVal");
    if (!valEl) return;
    valEl.textContent = state.buyMode === "max" ? "Max" : (state.buyMode === "10" ? "×10" : "×1");
  }
  document.getElementById("buyModeTag").addEventListener("click", () => {
    const idx = BUY_MODES.indexOf(state.buyMode);
    state.buyMode = BUY_MODES[(idx + 1) % BUY_MODES.length];
    syncBuyModeTag();
    sfxTap();
    renderUI();
    saveState();
  });


  // --- Right-Side Circular Navigation Buttons (Shop / Bantay / Stickers / Puhunan / Tropeo / Settings) ---
  function syncRightCircleActive() {
    document.querySelectorAll("[data-rc-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.rcTab === activeTab);
    });
  }
  document.querySelectorAll("[data-rc-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = document.querySelector(`.tab-btn[data-tab="${btn.dataset.rcTab}"]`);
      if (targetTab) targetTab.click();
      syncRightCircleActive();
    });
  });

  function updateTradeModalUI() {
    const modal = document.getElementById("tradeModal");
    if (!modal || modal.classList.contains("hidden")) return;
    const credits = state.tradeCredits || 0;
    const profitLv = state.tradeProfitLv || 0;
    document.getElementById("tmCreditsVal").textContent = fmtNum(credits);
    document.getElementById("tmSpeedVal").textContent = `+${credits * 10}%`;
    document.getElementById("tmProfitVal").textContent = `+${profitLv * 25}%`;

    const minTotal = state.islands.mindanao.owned.reduce((a, b) => a + b, 0);
    const shipBtn = document.getElementById("tmShipBtn");
    const expSub = document.getElementById("tmExportSub");
    if (state.exportProgress >= 100) {
      expSub.textContent = "Cargo is ready to ship! Claim +1 Trade Credit & +50 XP.";
      shipBtn.textContent = "Ship (+1)";
      shipBtn.disabled = false;
    } else if (minTotal >= 250) {
      const expCount = (state.stats && state.stats.exports) || 0;
      const durMin = Math.round(Math.min(1800, 300 + expCount * 120) / 60);
      expSub.textContent = `Loading Mindanao cargo (${Math.floor(state.exportProgress)}% · ~${durMin}m per trip).`;
      shipBtn.textContent = `${Math.floor(state.exportProgress)}%`;
      shipBtn.disabled = true;
    } else {
      expSub.textContent = `Own 250+ Mindanao units to start loading (${minTotal}/250).`;
      shipBtn.textContent = "Locked";
      shipBtn.disabled = true;
    }

    const warpAmt = Math.max(1000, getTotalPerSec(state.activeIsland) * 3600);
    document.getElementById("tmWarpDesc").textContent = `Gain ${fmtPeso(warpAmt)} instantly on ${ISLANDS[state.activeIsland].name}.`;
    document.getElementById("tmBuyWarpBtn").disabled = credits < 1;

    const lockedStk = STICKERS.filter(s => !state.stickers.includes(s.id));
    document.getElementById("tmBuyBoxBtn").disabled = credits < 2 || lockedStk.length === 0;
    document.getElementById("tmBuyBoxBtn").textContent = lockedStk.length === 0 ? "All Owned" : "🌐 2";

    document.getElementById("tmCharterDesc").textContent = `Permanent +25% profit across ALL islands (Owned: ${profitLv} → +${profitLv * 25}%).`;
    document.getElementById("tmBuyCharterBtn").disabled = credits < 5;
  }

  function openTradeModal() {
    sfxTap();
    document.getElementById("tradeModal").classList.remove("hidden");
    updateTradeModalUI();
  }

  document.getElementById("synergyPill").addEventListener("click", openTradeModal);
  document.getElementById("synergyPill").addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTradeModal(); }
  });
  document.getElementById("tradeCloseBtn").addEventListener("click", () => {
    sfxTap();
    document.getElementById("tradeModal").classList.add("hidden");
  });
  document.getElementById("tmShipBtn").addEventListener("click", () => {
    if (state.exportProgress < 100) return;
    state.exportProgress = 0;
    state.tradeCredits = (state.tradeCredits || 0) + 1;
    state.stats.exports = (state.stats.exports || 0) + 1;
    addXp(50);
    sfxPrestige();
    spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 22);
    showToast(`🚢 Export shipped! +1 Global Trade Credit (+${state.tradeCredits * 10}% speed!)`);
    saveState();
    renderUI();
    updateTradeModalUI();
  });
  document.getElementById("tmBuyWarpBtn").addEventListener("click", () => {
    if ((state.tradeCredits || 0) < 1) return;
    const warpAmt = Math.max(1000, getTotalPerSec(state.activeIsland) * 3600);
    state.tradeCredits -= 1;
    const isl = curIsland();
    isl.cash += warpAmt;
    isl.runEarned += warpAmt;
    isl.lifetimeEarned += warpAmt;
    addXp(25);
    sfxMilestone();
    showToast(`⏩ Cash Warp! +${fmtPeso(warpAmt)} on ${curCfg().name}!`);
    saveState();
    renderUI();
    updateTradeModalUI();
  });
  document.getElementById("tmBuyBoxBtn").addEventListener("click", () => {
    const locked = STICKERS.filter(s => !state.stickers.includes(s.id));
    if ((state.tradeCredits || 0) < 2 || locked.length === 0) return;
    state.tradeCredits -= 2;
    const pick = locked[Math.floor(Math.random() * locked.length)];
    state.stickers.push(pick.id);
    addXp(40);
    sfxSticker(pick.rarity);
    spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, pick.rarity === "Mythic" ? 34 : 20);
    buildStickersDOM();
    showToast(`${pick.icon} Unboxed ${pick.rarity}: ${pick.name}!`);
    saveState();
    renderUI();
    updateTradeModalUI();
  });
  document.getElementById("tmBuyCharterBtn").addEventListener("click", () => {
    if ((state.tradeCredits || 0) < 5) return;
    state.tradeCredits -= 5;
    state.tradeProfitLv = (state.tradeProfitLv || 0) + 1;
    addXp(80);
    sfxMilestone();
    spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 30);
    showToast(`📜 Global Export Charter Lv ${state.tradeProfitLv}! (+${state.tradeProfitLv * 25}% Profit everywhere!)`);
    saveState();
    renderUI();
    updateTradeModalUI();
  });

  document.getElementById("rcSettings").addEventListener("click", () => {
    sfxTap();
    document.getElementById("settingsModal").classList.remove("hidden");
  });


  // --- Global Diskarte Rank (XP Bar + Titles + Permanent Global Profit Perk) ---
  const RANK_TITLES = [
    "Taga-Barangay",        // Lv 1–10
    "Suki Favorite",        // Lv 11–20
    "Bantay Boss",          // Lv 21–30
    "Tindahan Pro",         // Lv 31–40
    "Negosyante",           // Lv 41–50
    "Archipelago Trader",   // Lv 51–60
    "Fiesta Patron",        // Lv 61–70
    "Kapitan ng Bayan",     // Lv 71–80
    "Hari ng Kalakalan",    // Lv 81–90
    "Alamat ng Kapuluan"    // Lv 91–100
  ];
  const DISK_RANKS = Array.from({ length: 100 }, (_, i) => {
    const lv = i + 1;
    const xp = lv === 1 ? 0 : Math.round(50 * Math.pow(lv - 1, 2.05));
    const title = RANK_TITLES[Math.min(RANK_TITLES.length - 1, Math.floor((lv - 1) / 10))];
    return { lv, xp, title };
  });

  function getRankInfo() {
    const xp = Math.max(0, Math.floor(state.xp || 0));
    let cur = DISK_RANKS[0];
    let next = DISK_RANKS[1] || null;
    for (let i = 0; i < DISK_RANKS.length; i++) {
      if (xp >= DISK_RANKS[i].xp) {
        cur = DISK_RANKS[i];
        next = DISK_RANKS[i + 1] || null;
      }
    }
    return { xp, cur, next };
  }

  function getRankProfitMult() {
    const { cur } = getRankInfo();
    return 1 + (cur.lv - 1) * 0.05;
  }

  function updateRankUI() {
    const { xp, cur, next } = getRankInfo();
    const bEl = document.getElementById("avatarRankBadge");
    const bTxt = `Lv ${cur.lv}`;
    if (bEl && bEl.textContent !== bTxt) bEl.textContent = bTxt;

    const tEl = document.getElementById("rankTitleLbl");
    const bonusPct = (cur.lv - 1) * 5;
    const tTxt = bonusPct > 0 ? `Lv ${cur.lv} · ${cur.title} (+${bonusPct}%)` : `Lv ${cur.lv} · ${cur.title}`;
    if (tEl && tEl.textContent !== tTxt) tEl.textContent = tTxt;

    const xEl = document.getElementById("rankXpLbl");
    const fEl = document.getElementById("rankBarFill");
    if (next) {
      const span = next.xp - cur.xp;
      const done = xp - cur.xp;
      const xTxt = `${fmtNum(done)} / ${fmtNum(span)} XP`;
      if (xEl && xEl.textContent !== xTxt) xEl.textContent = xTxt;
      if (fEl) fEl.style.width = Math.min(100, Math.max(0, (done / span) * 100)).toFixed(1) + "%";
    } else {
      if (xEl && xEl.textContent !== "MAX RANK") xEl.textContent = "MAX RANK";
      if (fEl) fEl.style.width = "100%";
    }
  }

  function addXp(amount) {
    if (!amount || amount <= 0) return;
    const beforeInfo = getRankInfo().cur;
    state.xp = (state.xp || 0) + amount;
    const after = getRankInfo().cur;
    updateRankUI();
    if (after.lv > beforeInfo.lv) {
      sfxMilestone();
      const titleChanged = after.title !== beforeInfo.title;
      spawnConfetti(window.innerWidth / 2, 110, titleChanged ? 44 : 26);
      showToast(titleChanged
        ? `👑 NEW TITLE! Lv ${after.lv} — ${after.title} (+${(after.lv - 1) * 5}% Global Profit!)`
        : `⭐ RANK UP! Lv ${after.lv} — ${after.title} (+${(after.lv - 1) * 5}% Global Profit!)`
      );
    }
  }

  window.addEventListener("load", () => {
    document.querySelectorAll(".island-btn").forEach(b => b.classList.toggle("active", b.dataset.island === state.activeIsland));
    document.getElementById("muteToggle").textContent = state.muted ? "🔇 Muted" : "🔊 On";
    document.getElementById("speedToggle").textContent = `${state.speedMult}× Speed`;
    document.getElementById("speedToggle").classList.toggle("speed-on", state.speedMult > 1);
    applyActiveFestivalTheme();
    rebuildIslandDOM();
    buildStickersDOM();
    updateStreakPill();
    checkAchievements();
    renderTrophies();
    resizeSkyline();
    renderUI();
    if (state.bgmEnabled && !document.hidden) {
      try {
        const ctx = ensureRawAudio();
        if (ctx && ctx.state === "running") {
          audioUnlocked = true;
          updateMusicButtons();
          startBgm();
        }
      } catch (e) {}
    }
    if (!state.tutorialDone) {
      setTimeout(() => {
        const offlineOpen = document.querySelector(".modal-backdrop:not(.hidden)");
        if (!offlineOpen && !tourActive) startGuidedTour();
      }, 500);
    }
    const offline = computeOfflineEarnings();
    if (offline) {
      openOfflineModal(offline);
    }
    requestAnimationFrame(tick);
  });
})();

  // --- Interactive Guided Tour / Tutorial ---
  const TOUR_STEPS = [
    {
      sel: null,
      ico: "🎉",
      title: "Mabuhay! Welcome to Barya Boom!",
      body: "Build your Pinoy business empire across <strong>Luzon, Visayas, and Mindanao</strong>. Take a quick 30-second tour—finish it to claim a <strong>₱500 Starter Bonus</strong>!"
    },
    {
      sel: "#bizGrid .biz-card",
      ico: "🏪",
      title: "Tap & Level Up Businesses",
      body: "Tap a business card to collect <strong>₱esos</strong>, then hit <strong>Buy</strong> to expand. Reaching <strong>25, 50, 100+</strong> doubles speed and unlocks massive profit multipliers!"
    },
    {
      sel: "#bottomLeftHud",
      ico: "💰",
      title: "Your Cash & Shares",
      body: "Keep an eye on your live <strong>₱ Cash</strong> and auto-income per second. Your <strong>Shares</strong> badge sits right underneath—tap it anytime to jump straight to <strong>Puhunan</strong>!"
    },
    {
      sel: "#rankBarWrap",
      ico: "⭐",
      title: "Diskarte Rank (Lv 1–100)",
      body: "Every purchase, hire, sticker, and reset earns <strong>XP</strong>. Each rank grants <strong>+5% global profit</strong> across all islands, with a new Filipino title every 10 levels!"
    },
    {
      sel: "#buyModeTag",
      ico: "🛒",
      title: "Bulk Buy Mode",
      body: "Tap this circle to cycle <strong>×1</strong>, <strong>×10</strong>, or <strong>Max</strong> purchases so scaling up late-game shops takes just one tap."
    },
    {
      sel: "#rcBantay",
      ico: "🤝",
      title: "Hire Bantay Managers",
      body: "Bantay automate your businesses so cash flows non-stop—even while you're offline (up to <strong>8 hours</strong> of offline earnings!)."
    },
    {
      sel: "#rcStickers",
      ico: "📦",
      title: "100 Stickers & Puhunan Tree",
      body: "Unbox free <strong>Balikbayan Boxes</strong> for 100 unique stickers across 10 Filipino sets. Visit <strong>Puhunan</strong> below it to reset for Shares and permanent <strong>×2–×25 upgrades</strong>!"
    },
    {
      sel: "#synergyPill",
      ico: "🌐",
      title: "Global Trade Hub",
      body: "Earn Trade Credits from Mindanao exports (250+ units), Festival milestones, and daily streaks for <strong>+10% speed</strong> each—or tap here to spend them on Cash Warps, Boxes, and <strong>+25% Profit Charters</strong>!"
    },
    {
      sel: "#floatingIslands",
      ico: "🇵🇭",
      title: "Explore the Archipelago",
      body: "Use the arrows to jump between <strong>Luzon</strong>, <strong>Visayas</strong>, <strong>Mindanao</strong>, and rotating <strong>Fiestas</strong>. All islands keep earning simultaneously in the background. <strong>Let's boom!</strong>"
    }
  ];

  let tourIndex = 0;
  let tourActive = false;

  function ensureShopTabForTour() {
    const bizSec = document.getElementById("tab-businesses");
    if (bizSec && bizSec.classList.contains("hidden")) {
      const shopBtn = document.getElementById("rcShop");
      if (shopBtn) shopBtn.click();
    }
  }

  function positionTourStep() {
    if (!tourActive) return;
    const step = TOUR_STEPS[tourIndex];
    const overlay = document.getElementById("tourOverlay");
    const backdrop = document.getElementById("tourBackdropFull");
    const spot = document.getElementById("tourSpot");
    const card = document.getElementById("tourCard");
    if (!overlay || !card) return;

    document.getElementById("tourStepBadge").textContent = `Step ${tourIndex + 1} / ${TOUR_STEPS.length}`;
    document.getElementById("tourIco").textContent = step.ico;
    document.getElementById("tourTitle").textContent = step.title;
    document.getElementById("tourBody").innerHTML = step.body;

    const dotsWrap = document.getElementById("tourDots");
    dotsWrap.innerHTML = TOUR_STEPS.map((_, idx) =>
      `<span class="tour-dot ${idx === tourIndex ? "active" : (idx < tourIndex ? "done" : "")}"></span>`
    ).join("");

    document.getElementById("tourBackBtn").disabled = tourIndex === 0;
    document.getElementById("tourNextBtn").textContent =
      tourIndex === TOUR_STEPS.length - 1 ? "Let's Go! 🎉" : "Next →";

    const target = step.sel ? document.querySelector(step.sel) : null;
    if (!target) {
      spot.classList.add("hidden");
      backdrop.classList.remove("spot-mode");
      card.style.left = "50%";
      card.style.top = "50%";
      card.style.transform = "translate(-50%, -50%)";
      return;
    }

    try { target.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {}
    const r = target.getBoundingClientRect();
    if (!r || (r.width === 0 && r.height === 0)) {
      spot.classList.add("hidden");
      backdrop.classList.remove("spot-mode");
      card.style.left = "50%";
      card.style.top = "50%";
      card.style.transform = "translate(-50%, -50%)";
      return;
    }
    const pad = 6;
    const sx = Math.max(2, r.left - pad);
    const sy = Math.max(2, r.top - pad);
    const sw = Math.min(window.innerWidth - sx - 2, r.width + pad * 2);
    const sh = Math.min(window.innerHeight - sy - 2, r.height + pad * 2);

    backdrop.classList.add("spot-mode");
    spot.classList.remove("hidden");
    spot.style.left = sx + "px";
    spot.style.top = sy + "px";
    spot.style.width = sw + "px";
    spot.style.height = sh + "px";

    // Measure card & position cleanly without covering target
    card.style.transform = "none";
    const cw = Math.min(328, window.innerWidth - 24);
    const ch = card.offsetHeight || 195;
    let cx = r.left + r.width / 2 - cw / 2;
    cx = Math.max(12, Math.min(window.innerWidth - cw - 12, cx));

    let cy;
    const spaceBelow = window.innerHeight - (sy + sh);
    const spaceAbove = sy;
    if (spaceBelow >= ch + 18) {
      cy = sy + sh + 12;
    } else if (spaceAbove >= ch + 18) {
      cy = sy - ch - 12;
    } else {
      cy = Math.max(12, Math.min(window.innerHeight - ch - 12, (window.innerHeight - ch) / 2));
    }
    card.style.left = cx + "px";
    card.style.top = cy + "px";
  }

  function startGuidedTour() {
    ensureShopTabForTour();
    const settingsModal = document.getElementById("settingsModal");
    if (settingsModal) settingsModal.classList.add("hidden");
    tourIndex = 0;
    tourActive = true;
    document.getElementById("tourOverlay").classList.remove("hidden");
    try { sfxTap(); } catch (e) {}
    positionTourStep();
    setTimeout(positionTourStep, 60);
  }

  function endGuidedTour(completed) {
    tourActive = false;
    document.getElementById("tourOverlay").classList.add("hidden");
    const firstTime = !state.tutorialDone;
    state.tutorialDone = true;
    if (completed && firstTime) {
      const isl = state.islands.luzon;
      isl.cash += 500;
      isl.runEarned += 500;
      isl.lifetimeEarned += 500;
      addXp(25);
      sfxMilestone();
      spawnConfetti(window.innerWidth / 2, window.innerHeight / 2, 36);
      showToast("🎉 Tour Complete! +₱500 Starter Bonus & +25 XP!");
    } else {
      try { sfxTap(); } catch (e) {}
    }
    saveState();
    renderUI();
  }

  function tourAdvance() {
    if (tourIndex < TOUR_STEPS.length - 1) {
      tourIndex += 1;
      try { sfxTap(); } catch (e) {}
      positionTourStep();
    } else {
      endGuidedTour(true);
    }
  }
  function tourPrev() {
    if (tourIndex > 0) {
      tourIndex -= 1;
      try { sfxTap(); } catch (e) {}
      positionTourStep();
    }
  }
  document.getElementById("tourOverlay").addEventListener("click", e => {
    const nextBtn = e.target.closest("#tourNextBtn");
    if (nextBtn) { e.stopPropagation(); tourAdvance(); return; }
    const backBtn = e.target.closest("#tourBackBtn");
    if (backBtn) { e.stopPropagation(); tourPrev(); return; }
    const skipBtn = e.target.closest("#tourSkipBtn");
    if (skipBtn) { e.stopPropagation(); endGuidedTour(false); return; }
  });
  document.getElementById("replayTourBtn").addEventListener("click", startGuidedTour);
  window.addEventListener("resize", () => { if (tourActive) positionTourStep(); });
  window.addEventListener("keydown", e => {
    if (!tourActive) return;
    if (e.key === "Escape") endGuidedTour(false);
    else if (e.key === "ArrowRight" || e.key === "Enter") {
      e.preventDefault();
      tourAdvance();
    } else if (e.key === "ArrowLeft") {
      tourPrev();
    }
  });
