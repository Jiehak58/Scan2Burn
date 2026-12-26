// Helper to generate crisp offline-ready product SVG graphics
function makeProductSvg(bgColor, accentColor, label, sublabel) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
    <rect width="220" height="220" rx="24" fill="${bgColor}"/>
    <rect x="65" y="34" width="90" height="148" rx="18" fill="${accentColor}"/>
    <rect x="73" y="28" width="74" height="10" rx="5" fill="#CBD5E1"/>
    <text x="110" y="106" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="16">${label}</text>
    <text x="110" y="128" text-anchor="middle" fill="#F3E8FF" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="11">${sublabel}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const PRODUCT_CATALOG = {
  "coca-cola-330": {
    code: "S2B-001",
    name: "Coca-Cola Original (330ml)",
    category: "Carbonated Soft Drink",
    servingLabel: "1 Can (330ml)",
    image: "images/cocacola.png",
    calories: 139,
    sugar: 35.0,
    carbs: 35.0,
    protein: 0,
    fat: 0,
    ingredients: "Carbonated Water, Sucrose, Caramel Color (E150d), Phosphoric Acid, Natural Flavorings, Caffeine.",
    allergens: "Contains caffeine. High added sugar content (~8.3 teaspoons per 330ml can).",
    tip: "Drinking one regular 330ml soda uses up 70% of the WHO recommended daily added sugar limit (50g). Limit sweetened fizzy drinks during late-night study sessions to avoid blood sugar spikes.",
    alternativeName: "Coca-Cola Zero Sugar (330ml) or Iced Sparkling Water with Lemon",
    alternativeBenefit: "0 kcal and 0 g sugar — saves ~31 minutes of brisk walking.",
    sources: [
      { label: "Ministry of Health Malaysia (MOH) — Sugar Intake & Nutrition Guide", url: "https://www.moh.gov.my/" },
      { label: "World Health Organization (WHO) — Guideline: Sugars Intake for Adults and Children", url: "https://www.who.int/publications/i/item/9789241549028" }
    ]
  },
  "milo-uht-200": {
    code: "S2B-002",
    name: "Milo UHT Chocolate Malt (200ml)",
    category: "Malt Beverage",
    servingLabel: "1 Packet (200ml)",
    image: "images/milo.png",
    calories: 124,
    sugar: 16.4,
    carbs: 19.6,
    protein: 3.4,
    fat: 3.4,
    ingredients: "Water, Skimmed Milk Powder (Cow's Milk), Malt Extract (Contains Barley), Sugar, Cocoa, Palm Olein, Minerals, Vitamins.",
    allergens: "Contains milk and gluten (barley).",
    tip: "While malt drinks provide protein and vitamins, packaged UHT packets still contain nearly 4 teaspoons of sugar. Pair with plain water instead of drinking multiple packets.",
    alternativeName: "Milo Kosong (Less Sugar) or Low-Fat Plain Milk (200ml)",
    alternativeBenefit: "Cuts added sugar by nearly half while keeping protein and calcium.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  },
  "yeos-chrysanthemum-250": {
    code: "S2B-003",
    name: "Yeo's Chrysanthemum Tea (250ml)",
    category: "Asian Packet Drink",
    servingLabel: "1 Packet (250ml)",
    image: "images/yeos.png",
    calories: 95,
    sugar: 23.0,
    carbs: 23.5,
    protein: 0,
    fat: 0,
    ingredients: "Water, Aqueous Extract of Chrysanthemum Flowers, Cane Sugar, Licorice.",
    allergens: "No common major allergens listed. High sugar per 250ml pack.",
    tip: "Herbal packet drinks taste light, yet a single 250ml box contains over 5 teaspoons of cane sugar. Check the sugar-per-serving line before buying.",
    alternativeName: "Unsweetened Green Tea or Less-Sugar Chrysanthemum Tea",
    alternativeBenefit: "Reduces sugar intake by 15g–23g per drink.",
    sources: [
      { label: "WHO — Healthy Diet & Free Sugars Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  },
  "oreo-pack-28": {
    code: "S2B-004",
    name: "Oreo Vanilla Sandwich Cookies (3 pcs)",
    category: "Packaged Snack",
    servingLabel: "1 Small Pack (28.5g)",
    image: "images/oreo.png",
    calories: 140,
    sugar: 11.0,
    carbs: 20.0,
    protein: 1.0,
    fat: 6.0,
    ingredients: "Wheat Flour, Sugar, Non-Hydrogenated Vegetable Oil (Palm), Cocoa Powder, Fructose Syrup, Raising Agents, Salt, Cornstarch, Soy Lecithin, Vanillin.",
    allergens: "Contains wheat (gluten) and soy.",
    tip: "Cream-filled biscuits combine refined sugar and vegetable oil, making it easy to overeat while studying. Share a pack or limit portions to 2–3 cookies.",
    alternativeName: "Roasted Almonds (15g) or Wholegrain Crackers",
    alternativeBenefit: "Provides fiber and sustained energy without rapid blood sugar spikes.",
    sources: [
      { label: "Ministry of Health Malaysia — Healthy Snacking Tips", url: "https://www.moh.gov.my/" }
    ]
  },
  "spritzer-mineral-600": {
    code: "S2B-005",
    name: "Natural Mineral Water (600ml)",
    category: "Zero-Calorie Hydration",
    servingLabel: "1 Bottle (600ml)",
    image: "images/water.png",
    calories: 0,
    sugar: 0,
    carbs: 0,
    protein: 0,
    fat: 0,
    ingredients: "100% Natural Mineral Water.",
    allergens: "None.",
    tip: "Plain water is the best choice for concentration, hydration, and diabetes prevention during long academic library sessions.",
    alternativeName: "Infused Water with Mint or Cucumber Slices",
    alternativeBenefit: "Zero calories, zero sugar, and zero extra exercise needed.",
    sources: [
      { label: "WHO — Water, Hydration and Health", url: "https://www.who.int/" }
    ]
  },
  "100plus-325": {
    code: "S2B-006",
    name: "100PLUS Original Isotonic (325ml)",
    category: "Isotonic Drink",
    servingLabel: "1 Can (325ml)",
    image: "images/100plus.png",
    calories: 88,
    sugar: 21.0,
    carbs: 21.0,
    protein: 0,
    fat: 0,
    ingredients: "Carbonated Water, Sucrose, Glucose, Citric Acid, Sodium Citrate, Sodium Chloride, Potassium Phosphate, Flavoring.",
    allergens: "No major allergens listed. Contains ~5 teaspoons of sugar per can.",
    tip: "Isotonic drinks are formulated to replace electrolytes after heavy sweating—drinking them while sitting in the library adds unnecessary sugar.",
    alternativeName: "100PLUS Zero Sugar (325ml) or Plain Water",
    alternativeBenefit: "0 kcal and 0 g sugar — saves ~20 minutes of brisk walking.",
    sources: [
      { label: "Ministry of Health Malaysia (MOH) — Sugar Intake Guide", url: "https://www.moh.gov.my/" }
    ]
  },
  "chipsmore-double-choc-28": {
    code: "S2B-007",
    name: "Chipsmore! Double Choc Cookies (28g)",
    category: "Packaged Snack",
    servingLabel: "1 Serving (28g / ~3 pcs)",
    image: makeProductSvg("#FEF3C7", "#78350F", "COOKIE", "Chipsmore"),
    calories: 140,
    sugar: 9.0,
    carbs: 19.0,
    protein: 1.5,
    fat: 6.5,
    ingredients: "Wheat Flour, Sugar, Non-Hydrogenated Vegetable Oil (Palm), Chocolate Chips, Cocoa Powder, Raising Agents, Salt, Soy Lecithin, Flavoring.",
    allergens: "Contains wheat (gluten) and soy; may contain milk and nuts.",
    tip: "Small chocolate-chip cookie packs feel light, yet ~2.1 teaspoons of sugar and 6.5g of fat add up fast when eaten straight from a large sleeve.",
    alternativeName: "Plain Oat Crackers or Fresh Fruit Slices",
    alternativeBenefit: "Adds fiber and helps keep blood sugar steadier between meals.",
    sources: [
      { label: "Ministry of Health Malaysia — Healthy Snacking Tips", url: "https://www.moh.gov.my/" }
    ]
  },
  "munchys-oat-krunch-26": {
    code: "S2B-008",
    name: "Munchy's Oat Krunch (26g)",
    category: "Packaged Snack",
    servingLabel: "1 Sachet (26g / 3 pcs)",
    image: makeProductSvg("#ECFDF5", "#065F46", "OAT", "Oat Krunch"),
    calories: 130,
    sugar: 5.5,
    carbs: 17.0,
    protein: 2.0,
    fat: 6.0,
    ingredients: "Oat Flakes, Wheat Flour, Non-Hydrogenated Vegetable Oil (Palm), Sugar, Flavored Pieces (varies by flavor), Raising Agents, Salt, Soy Lecithin.",
    allergens: "Contains oats, wheat (gluten), and soy; some flavors contain milk or nuts.",
    tip: "Oat biscuits offer more fiber than cream cookies, but flavored sachets still contain added sugar (~1.3 tsp). Stick to one 3-piece sachet at a time.",
    alternativeName: "Plain Unsweetened Rolled Oats with Fresh Banana",
    alternativeBenefit: "Higher soluble fiber with less added sugar and palm oil.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  },
  "julies-peanut-butter-27": {
    code: "S2B-009",
    name: "Julie's Peanut Butter Sandwich (27g)",
    category: "Packaged Snack",
    servingLabel: "1 Mini Pack (27g / 3 pcs)",
    image: makeProductSvg("#FFFBEB", "#B45309", "PB", "Julie's"),
    calories: 138,
    sugar: 5.0,
    carbs: 16.0,
    protein: 2.8,
    fat: 7.0,
    ingredients: "Wheat Flour, Peanut Butter, Non-Hydrogenated Vegetable Oil (Palm), Sugar, Corn Starch, Glucose Syrup, Whey Powder, Salt, Raising Agents, Soy Lecithin.",
    allergens: "Contains peanuts, wheat (gluten), milk, and soy.",
    tip: "Peanut butter adds protein and keeps you fuller than sweet cream biscuits, though calories are still dense (~138 kcal per 3-piece pack). Pair with water rather than a sweet drink.",
    alternativeName: "Wholemeal Bread with Unsweetened Peanut Butter",
    alternativeBenefit: "Less refined sugar and more lasting energy from whole grains.",
    sources: [
      { label: "Ministry of Health Malaysia — Healthy Snacking Tips", url: "https://www.moh.gov.my/" }
    ]
  },
  "apollo-chocolate-wafer-12": {
    code: "S2B-010",
    name: "Apollo Chocolate Wafer (12g)",
    category: "Packaged Snack",
    servingLabel: "1 Single Pack (12g)",
    image: makeProductSvg("#FEF2F2", "#991B1B", "WAFER", "Apollo"),
    calories: 64,
    sugar: 4.0,
    carbs: 7.2,
    protein: 0.7,
    fat: 3.6,
    ingredients: "Sugar, Wheat Flour, Vegetable Oil (Palm), Cocoa Powder, Full Cream Milk Powder, Whey Powder, Soy Lecithin, Flavoring.",
    allergens: "Contains wheat (gluten), milk, and soy.",
    tip: "One mini wafer pack is only 64 kcal (~1 tsp sugar), but eating 3–4 packs while studying easily reaches the calories and sugar of a full soda can.",
    alternativeName: "1 Small Pack of Unsalted Roasted Nuts or Fresh Apple",
    alternativeBenefit: "Gives steady crunch and nutrients without quick sugar spikes.",
    sources: [
      { label: "WHO — Healthy Diet & Free Sugars Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  },
  "hup-seng-cream-crackers-25": {
    code: "S2B-011",
    name: "Hup Seng Cream Crackers (25g)",
    category: "Packaged Snack",
    servingLabel: "1 Serving (25g / ~4 pcs)",
    image: makeProductSvg("#F1F5F9", "#334155", "CRACKER", "Hup Seng"),
    calories: 122,
    sugar: 1.5,
    carbs: 18.0,
    protein: 2.4,
    fat: 4.5,
    ingredients: "Wheat Flour, Non-Hydrogenated Vegetable Oil (Palm), Corn Starch, Sugar, Glucose Syrup, Salt, Full Cream Milk Powder, Yeast, Raising Agents.",
    allergens: "Contains wheat (gluten) and milk.",
    tip: "Cream crackers are very low in sugar (~0.4 tsp per serving), making them a gentler snack swap—just watch what you dip them into (avoid sugary condensed milk).",
    alternativeName: "Wholegrain Crackers with Low-Fat Cheese or Boiled Egg",
    alternativeBenefit: "Adds protein and fiber to stay full longer without spiking sugar.",
    sources: [
      { label: "Ministry of Health Malaysia — Healthy Snacking Tips", url: "https://www.moh.gov.my/" }
    ]
  },
  "lays-potato-chips-28": {
    code: "S2B-012",
    name: "Lay's Classic Potato Chips (28g)",
    category: "Packaged Snack",
    servingLabel: "1 Small Bag (28g)",
    image: makeProductSvg("#FEF9C3", "#CA8A04", "LAY'S", "Chips 28g"),
    calories: 154,
    sugar: 1.0,
    carbs: 15.0,
    protein: 1.8,
    fat: 9.6,
    ingredients: "Potatoes, Vegetable Oil, Salt.",
    allergens: "No major allergens listed for Classic flavor (check pack for flavored varieties). High in fat and sodium.",
    tip: "Potato chips are low in sugar but dense in fat and salt. A single 28g bag takes ~34 minutes of brisk walking to burn off—portion into a small bowl instead of eating from a sharing bag.",
    alternativeName: "Air-Popped Popcorn (Lightly Salted) or Baked Edamame",
    alternativeBenefit: "Delivers crunch with far less oil and fewer calories per cup.",
    sources: [
      { label: "WHO — Healthy Diet & Free Sugars Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  },
  "yeos-soya-bean-250": {
    code: "S2B-013",
    name: "Yeo's Soya Bean Milk (250ml)",
    category: "Asian Packet Drink",
    servingLabel: "1 Packet (250ml)",
    image: makeProductSvg("#FFFBEB", "#D97706", "SOYA", "Yeo's 250ml"),
    calories: 128,
    sugar: 17.5,
    carbs: 20.0,
    protein: 5.0,
    fat: 3.1,
    ingredients: "Water, Soya Bean Extract, Cane Sugar, Permitted Flavoring.",
    allergens: "Contains soy.",
    tip: "Soya bean milk gives useful plant protein (~5g), yet standard sweet packets still hide over 4 teaspoons of sugar. Choose the unsweetened or less-sugar version when available.",
    alternativeName: "Unsweetened Soya Bean Milk (250ml)",
    alternativeBenefit: "Keeps the plant protein while cutting added sugar sharply.",
    sources: [
      { label: "Ministry of Health Malaysia (MOH) — Sugar Intake & Nutrition Guide", url: "https://www.moh.gov.my/" }
    ]
  },
  "sprite-lemon-lime-320": {
    code: "S2B-014",
    name: "Sprite Lemon-Lime (320ml)",
    category: "Carbonated Soft Drink",
    servingLabel: "1 Can (320ml)",
    image: makeProductSvg("#DCFCE7", "#15803D", "SPRITE", "320ml Can"),
    calories: 74,
    sugar: 18.5,
    carbs: 18.5,
    protein: 0,
    fat: 0,
    ingredients: "Carbonated Water, Sugar, Citric Acid, Acidity Regulator, Natural Lemon-Lime Flavorings, Sweetener (check local can version).",
    allergens: "No major allergens listed. Caffeine-free, ~4.4 teaspoons of sugar (typical Malaysian formula; check your can label).",
    tip: "Even clear, caffeine-free sodas still contain free sugars (~37% of the WHO 50g daily limit). Pair lemon-lime flavor with sparkling water instead of daily cans.",
    alternativeName: "Sprite Zero Sugar or Plain Sparkling Water with Lime",
    alternativeBenefit: "0 kcal and 0 g sugar — saves ~16 minutes of brisk walking.",
    sources: [
      { label: "WHO — Guideline: Sugars Intake for Adults and Children", url: "https://www.who.int/publications/i/item/9789241549028" }
    ]
  },
  "mamee-chef-curry-laksa-87": {
    code: "S2B-015",
    name: "Mamee Chef Curry Laksa (87g)",
    category: "Instant Noodles",
    servingLabel: "1 Pack (87g)",
    image: makeProductSvg("#FEE2E2", "#B91C1C", "MAMEE", "Curry Laksa"),
    calories: 406,
    sugar: 4.0,
    carbs: 51.0,
    protein: 9.0,
    fat: 18.5,
    ingredients: "Wheat Flour, Palm Oil, Tapioca Starch, Salt, Spices, Creamer, Chili, Lemongrass, Flavor Enhancers, Dried Garnish.",
    allergens: "Contains wheat (gluten), milk/creamer, and crustacean/soy derivatives (check pack label).",
    tip: "Rich curry broths contain substantial oil and sodium (~406 kcal per pack, ~90 min brisk walk). Leave part of the broth behind and add boiled egg plus leafy greens for balance.",
    alternativeName: "Clear Soup Rice Vermicelli with Egg and Vegetables",
    alternativeBenefit: "Cuts oil and calories substantially while boosting fiber and protein.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  },
  "indomie-mi-goreng-asli-80": {
    code: "S2B-016",
    name: "Indomie Mi Goreng Asli (80g)",
    category: "Instant Noodles",
    servingLabel: "1 Pack (80g)",
    image: makeProductSvg("#FEF3C7", "#C2410C", "INDOMIE", "Mi Goreng"),
    calories: 380,
    sugar: 6.0,
    carbs: 54.0,
    protein: 8.0,
    fat: 14.5,
    ingredients: "Wheat Flour, Refined Palm Oil, Tapioca Starch, Salt, Sweet Soy Sauce, Seasoning Oil, Chili Powder, Fried Shallot, Flavor Enhancers.",
    allergens: "Contains wheat (gluten) and soy; check pack for possible sesame/egg traces.",
    tip: "Because fried dry noodles absorb the seasoning oil and sweet soy sauce, a single pack reaches ~380 kcal (~84 min walk). Use half the oil/kecap manis packet and add greens and an egg.",
    alternativeName: "Boiled Noodles or Brown Rice with Stir-Fried Vegetables & Egg",
    alternativeBenefit: "Lower sodium and unhealthy oil with more fiber and steady energy.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  },
  "samyang-hot-chicken-140": {
    code: "S2B-017",
    name: "Samyang Hot Chicken Ramen (140g)",
    category: "Instant Noodles",
    servingLabel: "1 Pack (140g)",
    image: makeProductSvg("#FEE2E2", "#7F1D1D", "SAMYANG", "Buldak"),
    calories: 532,
    sugar: 7.0,
    carbs: 85.0,
    protein: 12.0,
    fat: 16.0,
    ingredients: "Wheat Flour, Modified Tapioca Starch, Refined Palm Oil, Wheat Gluten, Salt, Artificial Chicken Flavor, Soy Sauce, Sugar, Habanero/Chili Extract, Sesame, Seaweed.",
    allergens: "Contains wheat (gluten), soy, and sesame.",
    tip: "A larger 140g pack delivers ~532 kcal—nearly two hours of brisk walking (~118 mins) plus high sodium and sweet-spicy sauce. Split one pack with a friend and add vegetables or tofu.",
    alternativeName: "Half-Portion Noodles with Added Chicken Breast & Bok Choy",
    alternativeBenefit: "Cuts calories and carbs nearly in half while raising protein.",
    sources: [
      { label: "WHO — Healthy Diet & Free Sugars Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" }
    ]
  },
  "pama-bihun-60": {
    code: "S2B-018",
    name: "Pama Instant Bihun (60g)",
    category: "Instant Noodles",
    servingLabel: "1 Pack (60g)",
    image: makeProductSvg("#ECFDF5", "#0F766E", "PAMA", "Bihun"),
    calories: 212,
    sugar: 3.5,
    carbs: 44.0,
    protein: 4.0,
    fat: 2.2,
    ingredients: "Rice Vermicelli (Rice Flour, Water), Seasoning Powder (Salt, Sugar, Garlic, Spices, Flavor Enhancers), Chili/Seasoning Oil (varies by flavor).",
    allergens: "Check pack label for flavor-specific allergens (shrimp/fish, soy, or celery).",
    tip: "Rice vermicelli (bihun) is usually lower in fat and calories (~212 kcal) than deep-fried wheat instant noodles, making it a lighter pick—just use half the seasoning packet to lower sodium.",
    alternativeName: "Homemade Bihun Soup with Fresh Chicken & Cabbage",
    alternativeBenefit: "Low fat with much less sodium and higher protein.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  },
  "maggi-tomyam-80": {
    code: "S2B-019",
    name: "Maggi Tom Yam Noodles (80g)",
    category: "Instant Noodles",
    servingLabel: "1 Pack (80g)",
    image: makeProductSvg("#FFEDD5", "#EA580C", "MAGGI", "Tomyam"),
    calories: 356,
    sugar: 4.5,
    carbs: 51.0,
    protein: 7.0,
    fat: 13.8,
    ingredients: "Wheat Flour, Palm Oil, Salt, Spices, Lemongrass, Kaffir Lime, Chili, Sugar, Flavor Enhancers.",
    allergens: "Contains wheat (gluten); check pack label for crustacean, fish, soy, or milk derivatives.",
    tip: "One pack of instant tom yam noodles holds ~356 kcal (~79 min brisk walk) and high sodium in the soup base. Use half the seasoning sachet, skip drinking all the broth, and add egg plus veggies.",
    alternativeName: "Clear Soup Noodles with Fresh Lime, Chili, Egg & Greens",
    alternativeBenefit: "Keeps the tangy tom yam taste with far less sodium and palm oil.",
    sources: [
      { label: "Ministry of Health Malaysia — Malaysian Dietary Guidelines", url: "https://www.moh.gov.my/" }
    ]
  }
};

const SIM_STORAGE_KEY = "s2b_sim_state_v1";
const KCAL_PER_KG = 7700;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function findProductKey(candidate) {
  const lower = String(candidate || "").trim().toLowerCase();
  if (!lower) return null;
  return (
    Object.keys(PRODUCT_CATALOG).find(
      key => key.toLowerCase() === lower || PRODUCT_CATALOG[key].code.toLowerCase() === lower
    ) || null
  );
}

/* ================= HOME PAGE LOGIC (index.html) ================= */
if (document.getElementById("catalogue-grid")) {
  const grid = document.getElementById("catalogue-grid");
  const searchInput = document.getElementById("home-search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let activeFilter = "all";

  function getFilterType(item) {
    const cat = item.category.toLowerCase();
    if (item.sugar === 0) return "zero";
    if (cat.includes("snack") || cat.includes("noodle")) return "snack";
    return "drink";
  }

  function renderCatalogue() {
    const query = searchInput.value.trim().toLowerCase();
    grid.innerHTML = "";

    const entries = Object.entries(PRODUCT_CATALOG).filter(([id, item]) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      const type = getFilterType(item);
      const matchesFilter = activeFilter === "all" || type === activeFilter;
      return matchesQuery && matchesFilter;
    });

    if (entries.length === 0) {
      grid.innerHTML = `<p class="empty-msg">No matching products found. Try searching "Coca-Cola", "Milo", or "Maggi".</p>`;
      return;
    }

    entries.forEach(([id, item]) => {
      const walkMins = item.calories === 0 ? 0 : Math.max(1, Math.round(item.calories / 4.5));
      const card = document.createElement("a");
      card.href = `product.html?id=${id}`;
      card.className = "catalog-card";

      const sugarBadgeClass = item.sugar === 0 ? "badge-green" : item.sugar <= 12 ? "badge-amber" : "badge-red";
      const sugarLabel = item.sugar === 0 ? "0g Sugar" : `${item.sugar}g Sugar`;

      card.innerHTML = `
        <div class="catalog-card-top">
          <span class="catalog-code">${item.code}</span>
          <span class="sugar-pill ${sugarBadgeClass}">${sugarLabel}</span>
        </div>
        <div class="catalog-img-wrap">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
        </div>
        <h4>${escapeHtml(item.name)}</h4>
        <p class="catalog-cat">${escapeHtml(item.category)}</p>
        <div class="catalog-stats">
          <span><strong>${item.calories}</strong> kcal</span>
          <span><strong>~${walkMins}</strong> min walk</span>
        </div>
        <span class="catalog-cta">Open Nutrition &amp; Burn View →</span>
      `;
      grid.appendChild(card);
    });
  }

  searchInput.addEventListener("input", renderCatalogue);

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderCatalogue();
    });
  });

  // Webcam / Mobile Camera QR Scanner
  const toggleBtn = document.getElementById("toggle-scanner-btn");
  const closeBtn = document.getElementById("close-scanner-btn");
  const scannerPanel = document.getElementById("scanner-panel");
  const statusText = document.getElementById("scanner-status");
  let html5QrCode = null;
  let scanHandled = false;

  function resolveScanTarget(decodedText) {
    const raw = String(decodedText || "").trim();
    if (!raw) return null;

    try {
      const parsed = new URL(raw);
      const path = parsed.pathname.toLowerCase();
      if (path.includes("simulator.html")) return "simulator.html";
      if (path.includes("ranking.html")) return "ranking.html";
      if (path.includes("qr.html")) return "qr.html";

      const idKey = findProductKey(parsed.searchParams.get("id"));
      if (idKey) return `product.html?id=${encodeURIComponent(idKey)}`;

      if (path.endsWith("/scan2burn/") || path.endsWith("/scan2burn") || path.endsWith("/index.html")) {
        return "__HOME__";
      }
    } catch (e) {}

    if (raw.toLowerCase().includes("product.html")) {
      const match = raw.match(/[?&]id=([^&#\s]+)/i);
      if (match) {
        try {
          const idKey = findProductKey(decodeURIComponent(match[1]));
          if (idKey) return `product.html?id=${encodeURIComponent(idKey)}`;
        } catch (e) {}
      }
    }

    const matchedKey = findProductKey(raw);
    if (matchedKey) return `product.html?id=${encodeURIComponent(matchedKey)}`;

    return null;
  }

  toggleBtn.addEventListener("click", () => {
    scanHandled = false;
    scannerPanel.classList.remove("hidden");
    statusText.textContent = "Point your camera at any Scan2Burn product QR code...";

    if (typeof Html5Qrcode === "undefined") {
      statusText.textContent = "QR camera library unavailable offline. Use the search bar or product cards below.";
      return;
    }
    if (!html5QrCode) {
      html5QrCode = new Html5Qrcode("qr-reader");
    }
    if (html5QrCode.isScanning) {
      statusText.textContent = "Scanner is already active. Point your camera at a Scan2Burn QR code.";
      return;
    }

    html5QrCode
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          if (scanHandled) return;
          const target = resolveScanTarget(decodedText);
          if (target === "__HOME__") {
            scanHandled = true;
            statusText.textContent = "Home Portal detected — you're already on the home page!";
            html5QrCode.stop().catch(() => {});
          } else if (target) {
            scanHandled = true;
            statusText.textContent = "Product detected! Opening page...";
            html5QrCode
              .stop()
              .catch(() => {})
              .finally(() => {
                window.location.href = target;
              });
          } else {
            statusText.textContent = `Scanned "${decodedText}" — not matched to a Scan2Burn product yet.`;
          }
        }
      )
      .catch(() => {
        statusText.textContent = "Camera access unavailable or blocked. Please use the search bar or product cards below.";
      });
  });

  closeBtn.addEventListener("click", () => {
    scanHandled = false;
    scannerPanel.classList.add("hidden");
    if (html5QrCode && html5QrCode.isScanning) {
      html5QrCode.stop().catch(() => {});
    }
  });

  renderCatalogue();
}

/* ================= PRODUCT PAGE LOGIC (product.html) ================= */
if (document.getElementById("product-name")) {
  const EXERCISES = [
    { name: "Brisk Walking (5 km/h)", kcalPerMin: 4.5 },
    { name: "Jogging (Moderate)", kcalPerMin: 9.0 },
    { name: "Cycling (Leisure)", kcalPerMin: 7.5 },
    { name: "Stair Climbing", kcalPerMin: 8.5 }
  ];

  let currentServings = 1;
  let activeProduct = null;

  function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return findProductKey(params.get("id")) || "coca-cola-330";
  }

  function renderProduct(id) {
    activeProduct = PRODUCT_CATALOG[id];
    document.getElementById("product-category").textContent = activeProduct.category;
    document.getElementById("product-image").src = activeProduct.image;
    document.getElementById("product-image").alt = activeProduct.name;
    document.getElementById("product-name").textContent = activeProduct.name;
    document.getElementById("product-code").textContent = activeProduct.code;

    const simLink = document.getElementById("simulate-product-link");
    if (simLink) {
      simLink.href = `simulator.html?add=${encodeURIComponent(id)}`;
    }

    document.getElementById("ingredients-list").textContent = activeProduct.ingredients;
    document.getElementById("allergens-text").textContent = activeProduct.allergens;
    document.getElementById("prevention-tip").textContent = activeProduct.tip;
    document.getElementById("alt-name").textContent = activeProduct.alternativeName;
    document.getElementById("alt-benefit").textContent = activeProduct.alternativeBenefit;

    const sourceList = document.getElementById("source-links");
    sourceList.innerHTML = "";
    activeProduct.sources.forEach(src => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${src.url}" target="_blank" rel="noopener">${src.label}</a>`;
      sourceList.appendChild(li);
    });

    const sampleRow = document.getElementById("quick-product-buttons");
    sampleRow.innerHTML = "";
    Object.keys(PRODUCT_CATALOG).forEach(key => {
      const link = document.createElement("a");
      link.href = `product.html?id=${key}`;
      link.className = "sample-chip";
      link.textContent = PRODUCT_CATALOG[key].name;
      sampleRow.appendChild(link);
    });

    updateCalculations();
  }

  function updateCalculations() {
    const totalCal = Math.round(activeProduct.calories * currentServings);
    const totalSugar = +(activeProduct.sugar * currentServings).toFixed(1);
    const totalCarbs = +(activeProduct.carbs * currentServings).toFixed(1);
    const totalProtein = +(activeProduct.protein * currentServings).toFixed(1);
    const totalFat = +(activeProduct.fat * currentServings).toFixed(1);
    const teaspoons = +(totalSugar / 4.2).toFixed(1);
    const sugarPct = Math.min(100, Math.round((totalSugar / 50) * 100));

    document.getElementById("serving-count").textContent = currentServings;
    document.getElementById("product-serving-label").textContent = `${currentServings} × ${activeProduct.servingLabel}`;
    document.getElementById("sidebar-calories").textContent = totalCal;

    document.getElementById("calc-calories").textContent = `${totalCal} kcal`;
    document.getElementById("calc-serving-note").textContent = `For ${currentServings} serving(s)`;
    document.getElementById("calc-sugar").textContent = `${totalSugar} g`;
    document.getElementById("calc-teaspoons").textContent = `≈ ${teaspoons} teaspoons`;
    document.getElementById("calc-carbs").textContent = `${totalCarbs} g`;
    document.getElementById("calc-prot-fat").textContent = `${totalProtein}g / ${totalFat}g`;

    const badge = document.getElementById("sugar-badge");
    if (totalSugar === 0) {
      badge.textContent = "Zero Sugar";
      badge.className = "status-badge low";
    } else if (totalSugar <= 12) {
      badge.textContent = "Moderate Sugar";
      badge.className = "status-badge low";
    } else {
      badge.textContent = "High Sugar";
      badge.className = "status-badge";
    }

    document.getElementById("sugar-percent").textContent = `${sugarPct}%`;
    document.getElementById("sugar-fill").style.width = `${sugarPct}%`;
    document.getElementById("sugar-warning-text").textContent =
      totalSugar > 0
        ? `This portion equals ${sugarPct}% of a 50g daily added sugar reference.`
        : "No added sugar in this product.";

    const exerciseGrid = document.getElementById("exercise-cards");
    exerciseGrid.innerHTML = "";
    EXERCISES.forEach(ex => {
      const mins = totalCal === 0 ? 0 : Math.max(1, Math.round(totalCal / ex.kcalPerMin));
      const card = document.createElement("div");
      card.className = "exercise-item";
      card.innerHTML = `<span>${ex.name}</span><strong>${mins} mins</strong>`;
      exerciseGrid.appendChild(card);
    });
  }

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.getElementById("decrease-serving").addEventListener("click", () => {
    if (currentServings > 1) {
      currentServings--;
      updateCalculations();
    }
  });

  document.getElementById("increase-serving").addEventListener("click", () => {
    if (currentServings < 10) {
      currentServings++;
      updateCalculations();
    }
  });

  const searchInput = document.getElementById("quick-search");
  const searchDropdown = document.getElementById("search-dropdown");

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    searchDropdown.innerHTML = "";
    if (!query) {
      searchDropdown.classList.add("hidden");
      return;
    }

    const matches = Object.entries(PRODUCT_CATALOG).filter(([, item]) =>
      item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchDropdown.classList.add("hidden");
      return;
    }

    matches.forEach(([key, item]) => {
      const a = document.createElement("a");
      a.href = `product.html?id=${key}`;
      a.textContent = `${item.name} (${item.calories} kcal)`;
      searchDropdown.appendChild(a);
    });
    searchDropdown.classList.remove("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchDropdown.classList.add("hidden");
    }
  });

  renderProduct(getProductIdFromUrl());
}

/* ================= BODY & BMI SIMULATOR LOGIC (simulator.html) ================= */
if (document.getElementById("simulator-workspace")) {
  const BODY_TYPE_INFO = {
    ectomorph: {
      title: "Ectomorph (Slim / Lean Frame)",
      desc: "Typically narrower shoulders, longer limbs, and a lighter frame. Even if weight gain seems slower, hidden liquid sugars still raise blood sugar and energy crashes — fuel up with balanced protein and complex carbs."
    },
    mesomorph: {
      title: "Mesomorph (Balanced / Athletic Frame)",
      desc: "Proportionate shoulders, waist, and hips that generally respond evenly to both diet changes and regular movement. Watching daily sugary drinks keeps energy steady and workouts rewarding."
    },
    endomorph: {
      title: "Endomorph (Broad / Solid Frame)",
      desc: "Naturally wider frame and sturdier build. Liquid calories from fizzy drinks and creamy snacks can add up quickly — pairing smart swaps with brisk campus walks makes a noticeable difference."
    }
  };

  const QUOTES = {
    underweight: {
      funny: [
        "{name}, a gentle breeze near the library AC might relocate you. Grab a proper protein meal, not just ice water!",
        "{name}, your BMI says 'lightweight champion.' Add balanced calories — not just 6 cans of soda!"
      ],
      motivation: [
        "{name}, building strength starts with nourishing meals. Pair protein, whole grains, and healthy fats every day.",
        "Every step counts, {name}. Focus on nutritious meals instead of empty sugar spikes for steady energy."
      ]
    },
    normal: {
      funny: [
        "{name}, your BMI is in its main-character era. Don't let late-night snacks turn it into a surprise sequel!",
        "Smooth sailing, {name}! Keep mineral water as your daily wingman."
      ],
      motivation: [
        "Great balance, {name}! Swapping sugary drinks for plain water helps protect this healthy zone for years.",
        "Keep shining, {name}. Enjoy your favorite snacks mindfully and stay active."
      ]
    },
    overweight: {
      funny: [
        "{name}, your sweet tooth is working overtime without pay! Swap one sugary drink a day and your jeans will cheer.",
        "Plot twist, {name}: liquid sugar sneaks in fast. A 20-minute evening walk is your secret superpower!"
      ],
      motivation: [
        "You've got full control, {name}! One zero-sugar swap and a short walk a day create real progress.",
        "Small steps count, {name}. Start with one healthier swap today and keep moving forward."
      ]
    },
    obese: {
      funny: [
        "{name}, sneaky snacks are trying to rent permanent space! Show them the exit with water swaps and mini-walks.",
        "No panic, {name} — cutting liquid sugar is the easiest boss level to beat first!"
      ],
      motivation: [
        "Every healthy choice matters, {name}. Start with water swaps and short daily walks — one step at a time.",
        "Be kind to yourself, {name}. Sustainable health is built one balanced meal and one walk at a time."
      ]
    },
    zeroWater: {
      funny: [
        "Zero extra calories, {name}! Plain water wins again — your wallet and pancreas are applauding.",
        "{name}, that mineral water flex is elite. Zero sugar, zero regret!"
      ],
      motivation: [
        "Smart hydration, {name}! Zero-sugar drinks keep focus sharp and support long-term health.",
        "Spot-on choice, {name}. Water is the simplest daily upgrade for energy and steady weight."
      ]
    },
    bigGain: {
      funny: [
        "Whoa, {name}! Over {days} days that adds ~{gain} kg — like carrying an extra laptop bag everywhere!",
        "Snack patrol alert, {name}: ~{gain} kg in {days} days! Maybe make soda a weekend guest star?"
      ],
      motivation: [
        "Great awareness, {name}! Spotting +{gain} kg over {days} days lets you swap half now and save big energy.",
        "Knowledge is power, {name}. Try swapping one sweet drink with water to see your figure shift!"
      ]
    }
  };

  let state = {
    name: "You",
    gender: "female",
    height: 165,
    weight: 60,
    bodyType: "mesomorph",
    timeframe: 30,
    showRef: true,
    tone: "funny",
    quoteIndex: 0,
    addedItems: []
  };

  function saveState() {
    try {
      localStorage.setItem(SIM_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function addCatalogueItem(key) {
    const prod = PRODUCT_CATALOG[key];
    if (!prod) return;
    const existing = state.addedItems.find(item => item.key === key);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + 1);
    } else {
      state.addedItems.push({
        key,
        name: prod.name,
        calories: prod.calories,
        sugar: prod.sugar,
        type: /snack|noodle/i.test(prod.category) ? "snack" : "drink",
        qty: 1
      });
    }
    saveState();
  }

  try {
    const saved = localStorage.getItem(SIM_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      if (!Array.isArray(state.addedItems)) state.addedItems = [];
      if (state.gender !== "female" && state.gender !== "male") state.gender = "female";
    }
  } catch (e) {}

  const urlParams = new URLSearchParams(window.location.search);
  const preAddKey = findProductKey(urlParams.get("add"));
  if (preAddKey) {
    addCatalogueItem(preAddKey);
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, "", "simulator.html");
    }
  }

  function getBmiCategory(bmi) {
    if (bmi < 18.5) return { key: "underweight", label: "Underweight" };
    if (bmi < 25) return { key: "normal", label: "Normal" };
    if (bmi < 30) return { key: "overweight", label: "Overweight" };
    return { key: "obese", label: "Obese" };
  }

  function buildFigureSvg({ gender, bmi, bodyType, fill, stroke, accent }) {
    const safeBmi = Math.max(14, Math.min(44, bmi));
    const bFactor = (safeBmi - 22) / 18;
    const typeBonus = bodyType === "ectomorph" ? -0.18 : bodyType === "endomorph" ? 0.22 : 0;
    const f = Math.max(-0.35, Math.min(1.15, bFactor + typeBonus));

    let shoulderHalf = 26 + f * 12;
    let waistHalf = 20 + f * 18;
    let hipHalf = 23 + f * 16;
    let legW = 10.5 + f * 6;
    let armW = 8.5 + f * 4.5;

    if (gender === "male") {
      shoulderHalf += 4.5;
      waistHalf += 2.5;
      hipHalf -= 1.0;
    } else if (gender === "female") {
      shoulderHalf -= 2.5;
      waistHalf -= 2.5;
      hipHalf += 4.5;
    }

    shoulderHalf = Math.max(19, Math.min(40, shoulderHalf));
    waistHalf = Math.max(14, Math.min(44, waistHalf));
    hipHalf = Math.max(18, Math.min(45, hipHalf));
    legW = Math.max(8, Math.min(18, legW));
    armW = Math.max(6.5, Math.min(13.5, armW));

    const cx = 80;
    const neckHalf = Math.max(6, Math.min(11, 7.5 + f * 2));
    const hipEdge = Math.max(waistHalf, hipHalf);
    const armCenterOffset = Math.max(shoulderHalf, hipEdge) + 4 + armW * 0.45;
    const leftArmX = Math.max(armW * 0.55 + 2, cx - armCenterOffset);
    const rightArmX = Math.min(158 - armW * 0.55, cx + armCenterOffset);

    const legSpread = Math.max(legW * 0.65 + 2, Math.min(hipHalf * 0.58, 22));
    const lLegCx = cx - legSpread;
    const rLegCx = cx + legSpread;

    const femaleHairBack = gender === "female"
      ? `<path d="M ${cx - 21} 23 C ${cx - 23} 3, ${cx + 23} 3, ${cx + 21} 23 L ${cx + 25} 47 Q ${cx + 18} 51 ${cx + 12} 41 L ${cx - 12} 41 Q ${cx - 18} 51 ${cx - 25} 47 Z" fill="${accent}" opacity="0.48" />`
      : "";

    const hairTop = gender === "female"
      ? `<path d="M ${cx - 19.5} 18 C ${cx - 19.5} 0, ${cx + 19.5} 0, ${cx + 19.5} 18 C ${cx + 9} 9, ${cx - 9} 9, ${cx - 19.5} 18 Z" fill="${accent}" opacity="0.45" />`
      : gender === "male"
        ? `<path d="M ${cx - 19.5} 16 C ${cx - 19.5} 0, ${cx + 19.5} 0, ${cx + 19.5} 16 C ${cx + 13} 10, ${cx - 13} 10, ${cx - 19.5} 16 Z" fill="${accent}" opacity="0.45" />`
        : "";

    const torsoPath = `
      M ${cx - neckHalf} 48
      Q ${cx - shoulderHalf + 2} 52, ${cx - shoulderHalf} 64
      C ${cx - shoulderHalf - 1} 88, ${cx - waistHalf - 1} 104, ${cx - waistHalf} 122
      C ${cx - waistHalf - 1} 138, ${cx - hipHalf} 148, ${cx - hipHalf} 162
      L ${cx + hipHalf} 162
      C ${cx + hipHalf} 148, ${cx + waistHalf + 1} 138, ${cx + waistHalf} 122
      C ${cx + waistHalf + 1} 104, ${cx + shoulderHalf + 1} 88, ${cx + shoulderHalf} 64
      Q ${cx + shoulderHalf - 2} 52, ${cx + neckHalf} 48
      Z
    `;

    const leftArmPath = `M ${cx - shoulderHalf + 2} 62 Q ${leftArmX} 74, ${leftArmX} 114 L ${leftArmX} 168`;
    const rightArmPath = `M ${cx + shoulderHalf - 2} 62 Q ${rightArmX} 74, ${rightArmX} 114 L ${rightArmX} 168`;

    return `
      <svg class="sim-figure-svg" viewBox="0 0 160 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="${cx}" cy="296" rx="${Math.min(62, hipHalf + 18)}" ry="4" fill="rgba(30,27,75,0.12)" />
        ${femaleHairBack}
        <rect x="${cx - neckHalf}" y="34" width="${neckHalf * 2}" height="20" rx="5" fill="${fill}" />
        <circle cx="${cx}" cy="20" r="19.5" fill="${fill}" stroke="${stroke}" stroke-width="1.5" />
        ${hairTop}
        <path d="${leftArmPath}" fill="none" stroke="${fill}" stroke-width="${armW}" stroke-linecap="round" />
        <path d="${rightArmPath}" fill="none" stroke="${fill}" stroke-width="${armW}" stroke-linecap="round" />
        <rect x="${lLegCx - legW}" y="152" width="${legW * 1.9}" height="142" rx="${legW * 0.85}" fill="${fill}" />
        <rect x="${rLegCx - legW * 0.9}" y="152" width="${legW * 1.9}" height="142" rx="${legW * 0.85}" fill="${fill}" />
        <rect x="${lLegCx - legW - 3}" y="290" width="${legW * 2 + 4}" height="10" rx="5" fill="${stroke}" />
        <rect x="${rLegCx - legW - 1}" y="290" width="${legW * 2 + 4}" height="10" rx="5" fill="${stroke}" />
        <path d="${torsoPath}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round" />
      </svg>
    `;
  }

  function syncInputsFromState() {
    document.getElementById("sim-name").value = state.name;
    document.getElementById("sim-height").value = state.height;
    document.getElementById("sim-height-range").value = Math.min(220, Math.max(100, state.height));
    document.getElementById("height-display").textContent = state.height;
    document.getElementById("sim-weight").value = state.weight;
    document.getElementById("sim-weight-range").value = Math.min(180, Math.max(30, state.weight));
    document.getElementById("weight-display").textContent = state.weight;
    document.getElementById("sim-timeframe").value = String(state.timeframe);
    document.getElementById("toggle-ref-figure").checked = !!state.showRef;

    document.querySelectorAll("#gender-group .choice-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.gender === state.gender);
    });
    document.querySelectorAll("#bodytype-group .bodytype-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.bodytype === state.bodyType);
    });
    document.getElementById("tone-funny").classList.toggle("active", state.tone === "funny");
    document.getElementById("tone-motivation").classList.toggle("active", state.tone === "motivation");
  }

  function renderProductPicker() {
    const picker = document.getElementById("sim-product-picker");
    picker.innerHTML = "";
    Object.entries(PRODUCT_CATALOG).forEach(([key, item]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "picker-card";
      btn.innerHTML = `
        <img src="${item.image}" alt="${escapeHtml(item.name)}" />
        <div class="picker-info">
          <strong>${escapeHtml(item.name)}</strong>
          <span>${item.calories} kcal • ${item.sugar}g sugar</span>
        </div>
        <span class="picker-plus">+ Add</span>
      `;
      btn.addEventListener("click", () => {
        addCatalogueItem(key);
        updateSimulator();
      });
      picker.appendChild(btn);
    });
  }

  function renderAddedList() {
    const list = document.getElementById("sim-added-list");
    const countEl = document.getElementById("added-count");
    const totalCount = state.addedItems.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalCount;

    if (state.addedItems.length === 0) {
      list.innerHTML = `<p class="empty-added">No items added yet. Tap any Scan2Burn drink or snack above to update your figure and cat tip!</p>`;
      return;
    }

    list.innerHTML = "";
    state.addedItems.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "added-row";
      const rowKcal = Math.round(item.calories * item.qty);
      const rowSugar = +(item.sugar * item.qty).toFixed(1);
      row.innerHTML = `
        <div class="added-meta">
          <strong>${escapeHtml(item.name)}</strong>
          <span>${rowKcal} kcal/day • ${rowSugar} g sugar</span>
        </div>
        <div class="added-actions">
          <button type="button" class="mini-step" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
          <span class="mini-qty">${item.qty}</span>
          <button type="button" class="mini-step" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
          <button type="button" class="mini-remove" data-action="del" data-idx="${idx}" aria-label="Remove item">×</button>
        </div>
      `;
      list.appendChild(row);
    });

    list.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const action = btn.dataset.action;
        if (action === "inc") {
          state.addedItems[idx].qty = Math.min(20, state.addedItems[idx].qty + 1);
        } else if (action === "dec") {
          if (state.addedItems[idx].qty > 1) state.addedItems[idx].qty--;
          else state.addedItems.splice(idx, 1);
        } else if (action === "del") {
          state.addedItems.splice(idx, 1);
        }
        saveState();
        updateSimulator();
      });
    });
  }

  function updateSimulator() {
    const cleanName = state.name.trim() || "You";
    const heightCm = Math.max(100, Math.min(230, Number(state.height) || 165));
    const weightKg = Math.max(25, Math.min(250, Number(state.weight) || 60));
    const days = Number(state.timeframe) || 30;

    const dailyKcal = state.addedItems.reduce((s, i) => s + i.calories * i.qty, 0);
    const dailySugar = +state.addedItems.reduce((s, i) => s + i.sugar * i.qty, 0).toFixed(1);
    const totalExtraKcal = Math.round(dailyKcal * days);
    const gainKg = totalExtraKcal / KCAL_PER_KG;
    const projectedWeightKg = weightKg + gainKg;

    const heightM = heightCm / 100;
    const currentBmi = weightKg / (heightM * heightM);
    const projectedBmi = projectedWeightKg / (heightM * heightM);
    const bmiDelta = projectedBmi - currentBmi;

    const currentCat = getBmiCategory(currentBmi);
    const projectedCat = getBmiCategory(projectedBmi);

    // Build centimeter grid
    const maxScaleCm = Math.max(200, Math.ceil((Math.max(heightCm, state.showRef ? 170 : 120) + 15) / 20) * 20);
    const stagePxHeight = 310;
    const pxPerCm = stagePxHeight / maxScaleCm;

    const rulerLines = document.getElementById("ruler-lines");
    rulerLines.innerHTML = "";
    rulerLines.style.height = `${stagePxHeight}px`;
    for (let cm = 0; cm <= maxScaleCm; cm += 20) {
      const line = document.createElement("div");
      line.className = "ruler-line";
      line.style.bottom = `${cm * pxPerCm}px`;
      line.innerHTML = `<span>${cm} cm</span>`;
      rulerLines.appendChild(line);
    }

    const figuresRow = document.getElementById("figures-row");
    figuresRow.style.height = `${stagePxHeight + 70}px`;
    figuresRow.innerHTML = "";

    const buildCard = ({ label, sub, heightVal, bmiVal, genderVal, bodyVal, fill, stroke, accent, extraClass }) => {
      const figH = Math.max(100, Math.round(heightVal * pxPerCm));
      const figW = Math.round(figH * (160 / 300));
      const wrap = document.createElement("div");
      wrap.className = `figure-col ${extraClass || ""}`;
      wrap.innerHTML = `
        <div class="figure-tag">
          <strong>${escapeHtml(label)}</strong>
          <span>${sub}</span>
        </div>
        <div class="figure-box" style="height: ${figH}px; width: ${figW}px;">
          ${buildFigureSvg({ gender: genderVal, bmi: bmiVal, bodyType: bodyVal, fill, stroke, accent })}
        </div>
      `;
      return wrap;
    };

    figuresRow.appendChild(
      buildCard({
        label: `${cleanName} (Now)`,
        sub: `${heightCm} cm • ${weightKg.toFixed(1)} kg • BMI ${currentBmi.toFixed(1)}`,
        heightVal: heightCm,
        bmiVal: currentBmi,
        genderVal: state.gender,
        bodyVal: state.bodyType,
        fill: "#7C3AED",
        stroke: "#3B0764",
        accent: "#2E1065"
      })
    );

    const isGain = gainKg >= 0.05;
    const afterDot = document.getElementById("legend-after-dot");
    if (afterDot) afterDot.style.background = isGain ? "#F59E0B" : "#10B981";

    figuresRow.appendChild(
      buildCard({
        label: `${cleanName} (${days === 1 ? "1 Day" : days + "d"})`,
        sub: `${heightCm} cm • ${projectedWeightKg.toFixed(2)} kg • +${gainKg.toFixed(2)} kg`,
        heightVal: heightCm,
        bmiVal: projectedBmi,
        genderVal: state.gender,
        bodyVal: state.bodyType,
        fill: isGain ? "#F59E0B" : "#10B981",
        stroke: isGain ? "#92400E" : "#065F46",
        accent: isGain ? "#78350F" : "#064E3B",
        extraClass: isGain ? "is-projected-gain" : ""
      })
    );

    document.getElementById("legend-ref").style.display = state.showRef ? "inline-flex" : "none";
    if (state.showRef) {
      const refBmi = 65 / (1.7 * 1.7);
      figuresRow.appendChild(
        buildCard({
          label: "Ref. Adult",
          sub: "170 cm • 65.0 kg • BMI 22.5",
          heightVal: 170,
          bmiVal: refBmi,
          genderVal: "neutral",
          bodyVal: "mesomorph",
          fill: "#CBD5E1",
          stroke: "#64748B",
          accent: "#475569"
        })
      );
    }

    // Update top delta badge & KPIs
    const deltaBadge = document.getElementById("sim-delta-badge");
    deltaBadge.textContent = `+${gainKg.toFixed(2)} kg in ${days}d`;
    deltaBadge.className = gainKg >= 0.5 ? "status-badge" : "status-badge low";

    document.getElementById("bmi-current-val").textContent = currentBmi.toFixed(1);
    document.getElementById("bmi-current-cat").textContent = currentCat.label;
    document.getElementById("bmi-projected-val").textContent = projectedBmi.toFixed(1);
    document.getElementById("bmi-projected-cat").textContent = projectedCat.label;
    document.getElementById("bmi-shift-pill").textContent = `BMI change: ${bmiDelta >= 0 ? "+" : ""}${bmiDelta.toFixed(2)}`;
    document.getElementById("sim-weight-gain-val").textContent = `+${gainKg.toFixed(2)} kg`;
    document.getElementById("sim-extra-kcal-val").textContent = `${totalExtraKcal.toLocaleString()} extra kcal`;
    const walkMins = dailyKcal === 0 ? 0 : Math.max(1, Math.round(dailyKcal / 4.5));
    document.getElementById("sim-extra-walk-val").textContent = `${walkMins} mins`;
    document.getElementById("sim-daily-sugar-val").textContent = `${dailySugar} g sugar / day`;

    // Update BMI Gradient Scale Pins (14 to 40)
    const toPct = (v) => Math.max(0, Math.min(100, ((v - 14) / 26) * 100));
    document.getElementById("bmi-pin-current").style.left = `${toPct(currentBmi)}%`;
    document.getElementById("bmi-pin-projected").style.left = `${toPct(projectedBmi)}%`;

    // Body Type Info
    const btInfo = BODY_TYPE_INFO[state.bodyType] || BODY_TYPE_INFO.mesomorph;
    document.getElementById("bodytype-title").textContent = `Body Type: ${btInfo.title}`;
    document.getElementById("bodytype-desc").textContent = btInfo.desc;

    // Cat Speech Bubble Message (Funny or Motivational based on BMI & intake)
    let poolKey = projectedCat.key;
    let tagLabel = `BMI ${projectedBmi.toFixed(1)} · ${projectedCat.label}`;
    if (state.addedItems.length > 0 && dailyKcal === 0) {
      poolKey = "zeroWater";
      tagLabel = "Zero-sugar bonus!";
    } else if (gainKg >= 1.0) {
      poolKey = "bigGain";
      tagLabel = `+${gainKg.toFixed(2)} kg in ${days} days`;
    }
    const listPool = QUOTES[poolKey][state.tone];
    const msgTemplate = listPool[state.quoteIndex % listPool.length];
    const finalMsg = msgTemplate
      .replace(/{name}/g, cleanName)
      .replace(/{days}/g, days)
      .replace(/{gain}/g, gainKg.toFixed(2));
    document.getElementById("cat-speech-text").textContent = finalMsg;
    document.getElementById("cat-speech-tag").textContent = tagLabel;

    renderAddedList();
  }

  // Event bindings
  document.getElementById("sim-name").addEventListener("input", (e) => {
    state.name = e.target.value;
    saveState();
    updateSimulator();
  });

  const heightNum = document.getElementById("sim-height");
  const heightRange = document.getElementById("sim-height-range");
  function setHeight(val) {
    const parsed = parseFloat(val);
    if (!Number.isNaN(parsed)) {
      state.height = Math.max(100, Math.min(230, Math.round(parsed)));
      heightNum.value = state.height;
      heightRange.value = Math.min(220, Math.max(100, state.height));
      document.getElementById("height-display").textContent = state.height;
      saveState();
      updateSimulator();
    }
  }
  heightRange.addEventListener("input", (e) => setHeight(e.target.value));
  heightNum.addEventListener("change", (e) => setHeight(e.target.value));

  const weightNum = document.getElementById("sim-weight");
  const weightRange = document.getElementById("sim-weight-range");
  function setWeight(val) {
    const parsed = parseFloat(val);
    if (!Number.isNaN(parsed)) {
      state.weight = Math.max(25, Math.min(250, +parsed.toFixed(1)));
      weightNum.value = state.weight;
      weightRange.value = Math.min(180, Math.max(30, state.weight));
      document.getElementById("weight-display").textContent = state.weight;
      saveState();
      updateSimulator();
    }
  }
  weightRange.addEventListener("input", (e) => setWeight(e.target.value));
  weightNum.addEventListener("change", (e) => setWeight(e.target.value));

  document.querySelectorAll("#gender-group .choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.gender = btn.dataset.gender;
      saveState();
      syncInputsFromState();
      updateSimulator();
    });
  });

  document.querySelectorAll("#bodytype-group .bodytype-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.bodyType = btn.dataset.bodytype;
      saveState();
      syncInputsFromState();
      updateSimulator();
    });
  });

  document.getElementById("sim-timeframe").addEventListener("change", (e) => {
    state.timeframe = Number(e.target.value);
    saveState();
    updateSimulator();
  });

  document.getElementById("toggle-ref-figure").addEventListener("change", (e) => {
    state.showRef = e.target.checked;
    saveState();
    updateSimulator();
  });

  document.getElementById("tone-funny").addEventListener("click", () => {
    state.tone = "funny";
    saveState();
    syncInputsFromState();
    updateSimulator();
  });

  document.getElementById("tone-motivation").addEventListener("click", () => {
    state.tone = "motivation";
    saveState();
    syncInputsFromState();
    updateSimulator();
  });

  function shuffleCatMessage() {
    state.quoteIndex++;
    updateSimulator();
  }
  document.getElementById("shuffle-quote-btn").addEventListener("click", shuffleCatMessage);
  const catImg = document.getElementById("cat-mascot-img");
  if (catImg) catImg.addEventListener("click", shuffleCatMessage);

  document.getElementById("clear-foods-btn").addEventListener("click", () => {
    state.addedItems = [];
    saveState();
    updateSimulator();
  });

  document.getElementById("custom-food-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("custom-name");
    const kcalInput = document.getElementById("custom-kcal");
    const sugarInput = document.getElementById("custom-sugar");
    const typeSelect = document.getElementById("custom-type");

    const name = nameInput.value.trim();
    const calories = Math.max(0, Number(kcalInput.value) || 0);
    const sugar = Math.max(0, Number(sugarInput.value) || 0);
    if (!name) return;

    state.addedItems.push({
      key: `custom-${Date.now()}`,
      name,
      calories,
      sugar,
      type: typeSelect.value,
      qty: 1
    });

    nameInput.value = "";
    kcalInput.value = "";
    sugarInput.value = "";
    saveState();
    updateSimulator();
  });

  syncInputsFromState();
  renderProductPicker();
  updateSimulator();
}

/* ================= WEIGHT-GAIN RANKING PAGE LOGIC (ranking.html) ================= */
if (document.getElementById("ranking-workspace")) {
  let rankTab = "catalogue";
  let timeframe = 30;
  let savedAddedItems = [];

  try {
    const saved = localStorage.getItem(SIM_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.addedItems)) savedAddedItems = parsed.addedItems;
      if (parsed.timeframe) timeframe = Number(parsed.timeframe) || 30;
    }
  } catch (e) {}

  const tfSelect = document.getElementById("rank-timeframe");
  const tabCat = document.getElementById("rank-tab-catalogue");
  const tabSel = document.getElementById("rank-tab-selected");
  const container = document.getElementById("gain-ranking-list");

  tfSelect.value = String(timeframe);

  function renderRankingPage() {
    let rows = [];
    if (rankTab === "catalogue") {
      rows = Object.values(PRODUCT_CATALOG).map(item => ({
        name: item.name,
        kcal: item.calories,
        sugar: item.sugar
      }));
    } else {
      if (savedAddedItems.length === 0) {
        container.innerHTML = `<p class="empty-added">No items saved yet. Open the <strong>Body &amp; BMI Simulator</strong> to add food or drinks, or switch to <strong>All Catalogue</strong>.</p>`;
        return;
      }
      rows = savedAddedItems.map(item => ({
        name: `${item.name} (×${item.qty}/day)`,
        kcal: item.calories * item.qty,
        sugar: +(item.sugar * item.qty).toFixed(1)
      }));
    }

    rows.sort((a, b) => b.kcal - a.kcal || b.sugar - a.sugar);
    const maxKcal = Math.max(1, rows[0].kcal);

    container.innerHTML = "";
    rows.forEach((row, index) => {
      const pct = row.kcal === 0 ? 0 : Math.max(6, Math.round((row.kcal / maxKcal) * 100));
      const daysFor1Kg = row.kcal > 0 ? Math.ceil(KCAL_PER_KG / row.kcal) : null;
      const periodGain = +((row.kcal * timeframe) / KCAL_PER_KG).toFixed(2);
      const rankTag = index === 0 && row.kcal > 0 ? "Fastest" : `#${index + 1}`;
      const barClass = row.kcal === 0 ? "bar-zero" : index === 0 ? "bar-fast" : "bar-normal";

      const el = document.createElement("div");
      el.className = "rank-item";
      el.innerHTML = `
        <div class="rank-top">
          <span><strong class="rank-badge ${barClass}">${rankTag}</strong> ${escapeHtml(row.name)}</span>
          <span class="rank-kcal">${Math.round(row.kcal)} kcal/day</span>
        </div>
        <div class="rank-track">
          <div class="rank-fill ${barClass}" style="width: ${pct}%;"></div>
        </div>
        <div class="rank-foot">
          <span>${row.sugar}g sugar/day</span>
          <span>${daysFor1Kg ? `~1 kg gain in <strong>${daysFor1Kg} days</strong> (+${periodGain} kg in ${timeframe}d)` : "0 kg weight gain (Best choice!)"}</span>
        </div>
      `;
      container.appendChild(el);
    });
  }

  tfSelect.addEventListener("change", (e) => {
    timeframe = Number(e.target.value) || 30;
    renderRankingPage();
  });

  tabCat.addEventListener("click", () => {
    rankTab = "catalogue";
    tabCat.classList.add("active");
    tabSel.classList.remove("active");
    renderRankingPage();
  });

  tabSel.addEventListener("click", () => {
    rankTab = "selected";
    tabSel.classList.add("active");
    tabCat.classList.remove("active");
    renderRankingPage();
  });

  renderRankingPage();
}