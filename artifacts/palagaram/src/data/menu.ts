/**
 * PALAGARAM — Complete Menu Data
 *
 * Structure: Categories → Dishes
 * To update: edit this file. The UI automatically re-renders from this data.
 * To add images: replace imageUrl with any CDN/hosted food photo URL.
 * Images below are temporary HD royalty-free photos from Unsplash.
 */

export type SpiceLevel = 0 | 1 | 2 | 3;

export interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
  spice: SpiceLevel;
  prepTime: string;
  isBestSeller?: boolean;
  isChefPick?: boolean;
  isNew?: boolean;
  imageUrl: string;
  tags?: string[];
}

export interface MenuCategory {
  slug: string;
  name: string;
  shortDesc: string;
  bannerImage: string;
  dishes: Dish[];
}

// ---------------------------------------------------------------------------
// Helper: Unsplash image URLs (temporary — replace with your own CDN/S3 later)
// ---------------------------------------------------------------------------
const img = (id: string, w = 600, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=80&auto=format&fit=crop`;

// Category banner images
const BANNERS = {
  starters:    img("1565557623262-b51c2513a641", 1200, 600),
  soups:       img("1547592166-23ac45744acd", 1200, 600),
  northIndian: img("1585937421612-70a008356c36", 1200, 600),
  dal:         img("1546833999-b9f581a1996d", 1200, 600),
  riceBiryani: img("1596797038530-2c107229654b", 1200, 600),
  meals:       img("1589301760014-d929f3979dbc", 1200, 600),
  breads:      img("1574894709920-11b28e7367e3", 1200, 600),
  raitaSalad:  img("1512621776951-a57141f2eefd", 1200, 600),
  chinese:     img("1563245372-f21724e3856d", 1200, 600),
  beverages:   img("1556679343-c7306c1976bc", 1200, 600),
  desserts:    img("1601050690597-df0568f70950", 1200, 600),
};

// Dish images (use specific photos where available, category fallback otherwise)
const D = {
  gobi65:           img("1645177628172-a786cb92f1c7"),
  chilliGobi:       img("1645177628172-a786cb92f1c7"),
  paneertikka:      img("1567188040759-fb8a883dc6d8"),
  springRoll:       img("1563805042-7684c019e1cb"),
  vegCutlet:        img("1529042410759-befb1204b468"),
  manchurian:       img("1585937421612-70a008356c36"),
  mushroom:         img("1518977676765-c6e0d3f7e9e5"),
  sweetCornSoup:    img("1547592166-23ac45744acd"),
  tomatoSoup:       img("1547592166-23ac45744acd"),
  hotSour:          img("1547592166-23ac45744acd"),
  manchowSoup:      img("1547592166-23ac45744acd"),
  pbm:              img("1585937421612-70a008356c36"),
  kadaiPaneer:      img("1585937421612-70a008356c36"),
  palakPaneer:      img("1631452180519-a6e6a51b7b37"),
  paneerTikkaMasala:img("1567188040759-fb8a883dc6d8"),
  mixedVeg:         img("1512621776951-a57141f2eefd"),
  channamasala:     img("1546833999-b9f581a1996d"),
  dalFry:           img("1546833999-b9f581a1996d"),
  dalTadka:         img("1546833999-b9f581a1996d"),
  dalMakhani:       img("1546833999-b9f581a1996d"),
  biryani:          img("1596797038530-2c107229654b"),
  kashmiriPulao:    img("1596797038530-2c107229654b"),
  steamRice:        img("1596797038530-2c107229654b"),
  jeeraRice:        img("1596797038530-2c107229654b"),
  vegMeals:         img("1589301760014-d929f3979dbc"),
  miniMeals:        img("1589301760014-d929f3979dbc"),
  butterNaan:       img("1574894709920-11b28e7367e3"),
  garlicNaan:       img("1574894709920-11b28e7367e3"),
  parotta:          img("1574894709920-11b28e7367e3"),
  raita:            img("1512621776951-a57141f2eefd"),
  greenSalad:       img("1512621776951-a57141f2eefd"),
  russianSalad:     img("1512621776951-a57141f2eefd"),
  friedRice:        img("1563245372-f21724e3856d"),
  hakka:            img("1563245372-f21724e3856d"),
  schezwan:         img("1563245372-f21724e3856d"),
  lime:             img("1556679343-c7306c1976bc"),
  lassi:            img("1586201375761-83865001e31d"),
  milkshake:        img("1586201375761-83865001e31d"),
  gulabJamun:       img("1601050690597-df0568f70950"),
  iceCream:         img("1563805042-7684c019e1cb"),
  brownie:          img("1563805042-7684c019e1cb"),
};

// ---------------------------------------------------------------------------
// MENU DATA
// ---------------------------------------------------------------------------

export const MENU: MenuCategory[] = [
  // ─── 1. STARTERS ────────────────────────────────────────────────────────
  {
    slug: "starters",
    name: "Starters",
    shortDesc: "Crispy, golden, and boldly-spiced appetisers to begin your meal.",
    bannerImage: BANNERS.starters,
    dishes: [
      { id: "s01", name: "Gobi 65",              desc: "Deep-fried cauliflower in a fiery, tangy coating. Crispy with every bite.", price: 130, spice: 3, prepTime: "15 min", isBestSeller: true,  isChefPick: true,  imageUrl: D.gobi65,        tags: ["Crispy","Spicy"] },
      { id: "s02", name: "Chilli Gobi",           desc: "Tossed cauliflower in a punchy Indo-Chinese chilli sauce with peppers and onion.", price: 140, spice: 3, prepTime: "15 min",                            imageUrl: D.chilliGobi,    tags: ["Spicy"] },
      { id: "s03", name: "Crispy Gobi",           desc: "Lightly battered cauliflower florets, fried golden and served with mint chutney.", price: 120, spice: 1, prepTime: "12 min",                            imageUrl: D.gobi65,        tags: ["Crispy","Mild"] },
      { id: "s04", name: "Chilli Paneer",         desc: "Fresh paneer cubes wok-tossed with capsicum, onion, and chilli sauce.", price: 180, spice: 3, prepTime: "15 min", isBestSeller: true,                  imageUrl: D.paneertikka,   tags: ["Spicy"] },
      { id: "s05", name: "Paneer 65",             desc: "Fried cottage cheese marinated in yogurt, ginger-garlic, and spices.", price: 170, spice: 2, prepTime: "15 min",                            imageUrl: D.paneertikka,   tags: ["Crispy"] },
      { id: "s06", name: "Paneer Tikka",          desc: "Smoky, charred cottage cheese in yogurt and bold spices off the tandoor.", price: 200, spice: 2, prepTime: "20 min", isChefPick: true,                 imageUrl: D.paneertikka,   tags: ["Tandoor"] },
      { id: "s07", name: "Paneer Achari Tikka",   desc: "Tangy pickled spice marinade gives this tikka its irresistible flavour.", price: 210, spice: 2, prepTime: "20 min",                            imageUrl: D.paneertikka,   tags: ["Tandoor","Tangy"] },
      { id: "s08", name: "Paneer Malai Tikka",    desc: "Delicate, creamy malai marinade with cardamom — melt-in-the-mouth richness.", price: 220, spice: 1, prepTime: "20 min",                            imageUrl: D.paneertikka,   tags: ["Tandoor","Mild"] },
      { id: "s09", name: "Veg Spring Roll",       desc: "Crispy rice rolls stuffed with julienned vegetables in sweet chilli sauce.", price: 130, spice: 1, prepTime: "15 min",                            imageUrl: D.springRoll,    tags: ["Crispy"] },
      { id: "s10", name: "Veg Cutlet",            desc: "Spiced vegetable patties pan-fried to a golden crust, served with chutney.", price: 100, spice: 1, prepTime: "10 min",                            imageUrl: D.vegCutlet,     tags: ["Mild"] },
      { id: "s11", name: "Veg Manchurian Dry",    desc: "Crunchy vegetable balls tossed in a tangy, garlicky Manchurian sauce.", price: 150, spice: 2, prepTime: "15 min", isBestSeller: true,                  imageUrl: D.manchurian,    tags: ["Indo-Chinese"] },
      { id: "s12", name: "Baby Corn Pepper Fry",  desc: "Tender baby corn fried with cracked black pepper and curry leaves.", price: 150, spice: 2, prepTime: "12 min",                            imageUrl: D.gobi65,        tags: ["Crispy","Peppery"] },
      { id: "s13", name: "Chilli Baby Corn",      desc: "Baby corn stir-fried with capsicum, chilli, and Indo-Chinese sauces.", price: 150, spice: 3, prepTime: "12 min",                            imageUrl: D.gobi65,        tags: ["Spicy"] },
      { id: "s14", name: "Crispy Baby Corn",      desc: "Battered baby corn deep-fried to a perfect crunch, served with sauce.", price: 140, spice: 1, prepTime: "12 min",                            imageUrl: D.gobi65,        tags: ["Crispy"] },
      { id: "s15", name: "Mushroom 65",           desc: "Button mushrooms fried in a spiced South Indian 65-style marinade.", price: 150, spice: 2, prepTime: "15 min",                            imageUrl: D.mushroom,      tags: ["Crispy"] },
      { id: "s16", name: "Mushroom Pepper Fry",   desc: "Sautéed mushrooms with cracked pepper, garlic, and curry leaves.", price: 150, spice: 2, prepTime: "12 min",                            imageUrl: D.mushroom,      tags: ["Peppery"] },
      { id: "s17", name: "Chilli Mushroom",       desc: "Mushrooms tossed in a bold chilli and soy sauce with spring onions.", price: 160, spice: 3, prepTime: "15 min",                            imageUrl: D.mushroom,      tags: ["Spicy","Indo-Chinese"] },
    ],
  },

  // ─── 2. SOUPS ────────────────────────────────────────────────────────────
  {
    slug: "soups",
    name: "Soups",
    shortDesc: "Warm, nourishing broths and creamy blends crafted for every mood.",
    bannerImage: BANNERS.soups,
    dishes: [
      { id: "so01", name: "Veg Sweet Corn Soup", desc: "Light and comforting with whole corn kernels in a silky, flavoured broth.", price: 100, spice: 0, prepTime: "10 min", isBestSeller: true, imageUrl: D.sweetCornSoup, tags: ["Mild","Creamy"] },
      { id: "so02", name: "Tomato Soup",         desc: "Classic creamy tomato soup with a touch of cream and fresh herbs.", price: 90,  spice: 0, prepTime: "10 min",                           imageUrl: D.tomatoSoup,   tags: ["Mild","Classic"] },
      { id: "so03", name: "Hot & Sour Soup",     desc: "Tangy, spicy Indo-Chinese broth with vegetables and a cornflour finish.", price: 110, spice: 2, prepTime: "10 min",                           imageUrl: D.hotSour,      tags: ["Spicy","Indo-Chinese"] },
      { id: "so04", name: "Manchow Soup",        desc: "Rich, hearty Indo-Chinese soup topped with crispy fried noodles.", price: 120, spice: 2, prepTime: "12 min",                           imageUrl: D.manchowSoup,  tags: ["Spicy","Indo-Chinese"] },
      { id: "so05", name: "Mushroom Soup",       desc: "Earthy button mushroom cream soup with herbs and a buttery finish.", price: 110, spice: 0, prepTime: "10 min", isChefPick: true,          imageUrl: D.mushroom,     tags: ["Mild","Creamy"] },
    ],
  },

  // ─── 3. NORTH INDIAN CURRY ───────────────────────────────────────────────
  {
    slug: "north-indian",
    name: "North Indian Curry",
    shortDesc: "Rich, aromatic gravies crafted from the tandoor-lit heart of India.",
    bannerImage: BANNERS.northIndian,
    dishes: [
      // Paneer
      { id: "ni01", name: "Paneer Butter Masala",  desc: "Silky tomato-butter gravy with fresh cottage cheese, slow-simmered to perfection.", price: 220, spice: 2, prepTime: "20 min", isBestSeller: true, isChefPick: true, imageUrl: D.pbm, tags: ["Rich","Creamy"] },
      { id: "ni02", name: "Kadai Paneer",           desc: "Cottage cheese and capsicum in a robust, freshly ground kadai masala.", price: 220, spice: 2, prepTime: "20 min",                            imageUrl: D.kadaiPaneer,       tags: ["Robust"] },
      { id: "ni03", name: "Palak Paneer",           desc: "Cottage cheese cubes in a smooth, lightly spiced spinach gravy.", price: 210, spice: 1, prepTime: "20 min", isChefPick: true,                imageUrl: D.palakPaneer,       tags: ["Healthy","Greens"] },
      { id: "ni04", name: "Paneer Tikka Masala",    desc: "Tandoor-kissed paneer in a rich tomato-onion masala with cream.", price: 240, spice: 2, prepTime: "25 min", isBestSeller: true,              imageUrl: D.paneerTikkaMasala, tags: ["Smoky","Rich"] },
      { id: "ni05", name: "Paneer Lababdar",        desc: "Royal cottage cheese in a creamy, buttery onion-tomato cashew gravy.", price: 250, spice: 1, prepTime: "25 min",                            imageUrl: D.pbm,               tags: ["Rich","Mild"] },
      { id: "ni06", name: "Paneer Kolhapuri",       desc: "Fiery Kolhapuri spices make this one of the boldest paneer dishes on the menu.", price: 230, spice: 3, prepTime: "20 min",                  imageUrl: D.pbm,               tags: ["Very Spicy"] },
      { id: "ni07", name: "Paneer Jalfrezi",        desc: "Stir-fried paneer with bell peppers and tomatoes in a semi-dry masala.", price: 220, spice: 2, prepTime: "20 min",                          imageUrl: D.kadaiPaneer,       tags: ["Semi-dry"] },
      { id: "ni08", name: "Paneer Do Pyaza",        desc: "Double-onion paneer preparation — a rich, slightly sweet North Indian classic.", price: 220, spice: 2, prepTime: "20 min",                   imageUrl: D.pbm,               tags: ["Classic"] },
      { id: "ni09", name: "Paneer Punjabi",         desc: "Hearty Punjabi-style paneer in a thick, spiced onion-tomato gravy.", price: 220, spice: 2, prepTime: "20 min",                              imageUrl: D.pbm,               tags: ["Hearty"] },
      { id: "ni10", name: "Paneer Angara",          desc: "Smoked paneer in a bold, dark masala with charcoal-fired depth.", price: 250, spice: 3, prepTime: "25 min",                                imageUrl: D.pbm,               tags: ["Smoky","Spicy"] },
      { id: "ni11", name: "Paneer Bhurji",          desc: "Scrambled crumbled paneer tossed with onions, tomatoes, and spices.", price: 190, spice: 2, prepTime: "15 min",                             imageUrl: D.pbm,               tags: ["Dry"] },
      // Vegetable
      { id: "ni12", name: "Mixed Vegetable Curry",  desc: "Seasonal vegetables slow-cooked in a mildly spiced north Indian masala.", price: 180, spice: 1, prepTime: "20 min",                         imageUrl: D.mixedVeg,          tags: ["Mild"] },
      { id: "ni13", name: "Navarathna Kuruma",      desc: "Nine-vegetable korma cooked in a sweet, nutty cream gravy — festival favourite.", price: 210, spice: 1, prepTime: "25 min", isChefPick: true, imageUrl: D.mixedVeg,         tags: ["Mild","Rich"] },
      { id: "ni14", name: "Veg Jalfrezi",           desc: "Crisp vegetables stir-fried with capsicum, tomatoes, and spices.", price: 180, spice: 2, prepTime: "15 min",                                imageUrl: D.mixedVeg,          tags: ["Semi-dry"] },
      { id: "ni15", name: "Veg Kolhapuri",          desc: "Fiery, dark Kolhapuri masala with mixed vegetables — for the brave.", price: 180, spice: 3, prepTime: "20 min",                             imageUrl: D.mixedVeg,          tags: ["Very Spicy"] },
      { id: "ni16", name: "Veg Safed",              desc: "White gravy — mild, creamy, and delicately spiced. A unique offering.", price: 190, spice: 0, prepTime: "20 min",                            imageUrl: D.mixedVeg,          tags: ["Mild","Unique"] },
      { id: "ni17", name: "Baby Corn Masala",       desc: "Tender baby corn in a richly spiced onion-tomato masala.", price: 190, spice: 2, prepTime: "15 min",                                        imageUrl: D.mixedVeg,          tags: ["Crunchy"] },
      { id: "ni18", name: "Corn Masala",            desc: "Whole sweet corn kernels cooked in a tangy, spiced gravy.", price: 180, spice: 2, prepTime: "15 min",                                       imageUrl: D.mixedVeg,          tags: ["Sweet"] },
      { id: "ni19", name: "Green Peas Masala",      desc: "Fresh green peas in a thick, aromatic north Indian masala.", price: 170, spice: 2, prepTime: "15 min",                                      imageUrl: D.mixedVeg,          tags: ["Classic"] },
      { id: "ni20", name: "Channa Masala",          desc: "Bold, tangy chickpea curry cooked with whole spices and amchur.", price: 180, spice: 2, prepTime: "20 min", isBestSeller: true,              imageUrl: D.channamasala,      tags: ["Hearty","Classic"] },
      { id: "ni21", name: "Kaju Masala",            desc: "Whole cashews in a rich, golden cream and saffron gravy.", price: 270, spice: 1, prepTime: "20 min",                                        imageUrl: D.pbm,               tags: ["Rich","Mild"] },
      { id: "ni22", name: "Bhindi Masala",          desc: "Okra cooked with onions, tomatoes, and a dry spice blend.", price: 170, spice: 2, prepTime: "15 min",                                       imageUrl: D.mixedVeg,          tags: ["Classic"] },
      { id: "ni23", name: "Bhindi Fry",             desc: "Okra shallow-fried with turmeric, coriander, and caramelised onion.", price: 160, spice: 1, prepTime: "12 min",                             imageUrl: D.mixedVeg,          tags: ["Dry","Crispy"] },
      { id: "ni24", name: "Stuffed Tomato Gravy",   desc: "Whole tomatoes stuffed with a fragrant paneer mixture in a tomato sauce.", price: 220, spice: 2, prepTime: "25 min", isChefPick: true,       imageUrl: D.pbm,               tags: ["Unique","Chef's Pick"] },
    ],
  },

  // ─── 4. DAL SPECIAL ─────────────────────────────────────────────────────
  {
    slug: "dal",
    name: "Dal Special",
    shortDesc: "Traditional lentil preparations — humble, hearty, and irresistible.",
    bannerImage: BANNERS.dal,
    dishes: [
      { id: "d01", name: "Dal Fry",         desc: "Yellow lentils fried with onion, garlic, and whole spices — a comforting classic.", price: 140, spice: 2, prepTime: "15 min",                          imageUrl: D.dalFry,    tags: ["Classic","Comfort"] },
      { id: "d02", name: "Dal Tadka",        desc: "Yellow lentils tempered with cumin, garlic, and a finishing drizzle of desi ghee.", price: 150, spice: 1, prepTime: "15 min", isBestSeller: true, isChefPick: true, imageUrl: D.dalTadka,  tags: ["Comfort","Mild"] },
      { id: "d03", name: "Dal Makhani",      desc: "Slow-cooked black lentils in a rich, buttery tomato gravy. Restaurant favourite.", price: 180, spice: 1, prepTime: "25 min", isBestSeller: true,      imageUrl: D.dalMakhani, tags: ["Rich","Creamy"] },
      { id: "d04", name: "Dal Palak",        desc: "Earthy lentils blended with fresh spinach and seasoned with South Indian spices.", price: 160, spice: 1, prepTime: "15 min",                          imageUrl: D.palakPaneer, tags: ["Healthy","Greens"] },
      { id: "d05", name: "Dal Panchratna",   desc: "Five lentils cooked together — the richest, most flavourful dal on the menu.", price: 190, spice: 2, prepTime: "25 min", isChefPick: true,            imageUrl: D.dalFry,    tags: ["Rich","Unique"] },
    ],
  },

  // ─── 5. RICE & BIRYANI ──────────────────────────────────────────────────
  {
    slug: "rice-biryani",
    name: "Rice & Biryani",
    shortDesc: "Fragrant biryanis, pulao, and rice preparations that define a celebration.",
    bannerImage: BANNERS.riceBiryani,
    dishes: [
      { id: "rb01", name: "Veg Dum Biryani",     desc: "Fragrant basmati layered with seasonal vegetables and aromatic whole spices, sealed and slow-cooked.", price: 230, spice: 2, prepTime: "35 min", isBestSeller: true, isChefPick: true, imageUrl: D.biryani, tags: ["Aromatic","Festive"] },
      { id: "rb02", name: "Hyderabadi Biryani",  desc: "Fragrant Hyderabadi-style dum biryani with fried onions, mint, and saffron.", price: 250, spice: 2, prepTime: "35 min", isBestSeller: true,      imageUrl: D.biryani, tags: ["Aromatic","Rich"] },
      { id: "rb03", name: "Kashmiri Pulao",       desc: "Sweet-savoury pulao with dry fruits, saffron, and rose water — festive and unique.", price: 200, spice: 0, prepTime: "25 min", isChefPick: true,  imageUrl: D.kashmiriPulao, tags: ["Mild","Unique"] },
      { id: "rb04", name: "Paneer Pulao",         desc: "Lightly spiced basmati rice cooked with paneer cubes and whole spices.", price: 180, spice: 1, prepTime: "20 min",                               imageUrl: D.biryani, tags: ["Light"] },
      { id: "rb05", name: "Peas Pulao",           desc: "Simple, fragrant rice with fresh green peas and cumin. Perfect with any curry.", price: 150, spice: 0, prepTime: "20 min",                        imageUrl: D.biryani, tags: ["Mild"] },
      { id: "rb06", name: "Veg Pulao",            desc: "Mixed vegetable pulao with cinnamon, cardamom, and bay leaf.", price: 160, spice: 1, prepTime: "20 min",                                         imageUrl: D.biryani, tags: ["Light"] },
      { id: "rb07", name: "Steam Rice",           desc: "Plain steamed basmati — the perfect companion for any curry or dal.", price: 80,  spice: 0, prepTime: "15 min",                                  imageUrl: D.steamRice, tags: ["Mild","Plain"] },
      { id: "rb08", name: "Jeera Rice",           desc: "Fluffy basmati tempered with cumin seeds, ghee, and fresh coriander.", price: 120, spice: 0, prepTime: "15 min", isBestSeller: true,             imageUrl: D.jeeraRice, tags: ["Mild","Classic"] },
      { id: "rb09", name: "Masala Rice",          desc: "Spiced rice with mixed vegetables, tomatoes, and whole spice tempering.", price: 140, spice: 2, prepTime: "20 min",                              imageUrl: D.biryani, tags: ["Spiced"] },
    ],
  },

  // ─── 6. MEALS ────────────────────────────────────────────────────────────
  {
    slug: "meals",
    name: "Meals",
    shortDesc: "Complete South Indian thalis served on banana leaf — the full experience.",
    bannerImage: BANNERS.meals,
    dishes: [
      { id: "m01", name: "Veg Meals",        desc: "Full South Indian vegetarian thali — rice, sambar, rasam, kootu, poriyal, appalam, pickle, and payasam.", price: 180, spice: 1, prepTime: "10 min", isBestSeller: true,               imageUrl: D.vegMeals, tags: ["Complete","Traditional"] },
      { id: "m02", name: "Mini Meals",        desc: "A lighter thali with rice, sambar, rasam, one side, appalam, and sweet. Perfect for a quick, satisfying lunch.", price: 120, spice: 1, prepTime: "10 min", isBestSeller: true,      imageUrl: D.miniMeals, tags: ["Value","Light"] },
      { id: "m03", name: "Bombay Meals",      desc: "North meets South — includes veg curry, dal, rice, bread, raita, and dessert.", price: 200, spice: 2, prepTime: "10 min",                                                             imageUrl: D.vegMeals,  tags: ["Fusion"] },
      { id: "m04", name: "Executive Meals",   desc: "Premium full thali with extra curries, choice of paneer dish, sweet, papad, and pickle.", price: 280, spice: 1, prepTime: "10 min", isChefPick: true,                                imageUrl: D.vegMeals,  tags: ["Premium","Unlimited"] },
    ],
  },

  // ─── 7. INDIAN BREADS ───────────────────────────────────────────────────
  {
    slug: "breads",
    name: "Indian Breads",
    shortDesc: "Soft naans, flaky parathas, and puffy pooris straight from the tandoor.",
    bannerImage: BANNERS.breads,
    dishes: [
      { id: "br01", name: "Butter Naan",     desc: "Pillowy soft leavened bread brushed with butter and straight from the tandoor.", price: 60, spice: 0, prepTime: "10 min", isBestSeller: true,  imageUrl: D.butterNaan, tags: ["Soft","Butter"] },
      { id: "br02", name: "Plain Naan",      desc: "Classic leavened tandoor bread — light, chewy, and perfect with any gravy.", price: 50, spice: 0, prepTime: "10 min",                          imageUrl: D.butterNaan, tags: ["Classic"] },
      { id: "br03", name: "Garlic Naan",     desc: "Naan generously brushed with garlic butter and fresh coriander leaves.", price: 70, spice: 0, prepTime: "10 min", isChefPick: true,            imageUrl: D.garlicNaan, tags: ["Garlic","Aromatic"] },
      { id: "br04", name: "Kulcha",          desc: "Soft leavened bread with a slightly crispy base — great with chole.", price: 55, spice: 0, prepTime: "10 min",                                  imageUrl: D.butterNaan, tags: ["Classic"] },
      { id: "br05", name: "Butter Kulcha",   desc: "Kulcha finished with a generous butter glaze from the tandoor.", price: 65, spice: 0, prepTime: "10 min",                                       imageUrl: D.butterNaan, tags: ["Butter"] },
      { id: "br06", name: "Parotta",         desc: "Multi-layered flaky South Indian parotta — best with salna or kurma.", price: 40, spice: 0, prepTime: "10 min", isBestSeller: true,             imageUrl: D.parotta,    tags: ["Flaky","South Indian"] },
      { id: "br07", name: "Chapati",         desc: "Thin whole-wheat flatbread, soft and light — a daily staple.", price: 30, spice: 0, prepTime: "8 min",                                          imageUrl: D.butterNaan, tags: ["Healthy","Whole Wheat"] },
      { id: "br08", name: "Tandoori Roti",   desc: "Whole-wheat roti baked in the tandoor for a slight char and smokiness.", price: 40, spice: 0, prepTime: "10 min",                               imageUrl: D.butterNaan, tags: ["Smoky","Whole Wheat"] },
      { id: "br09", name: "Butter Roti",     desc: "Soft whole-wheat roti finished with a generous knob of butter.", price: 45, spice: 0, prepTime: "10 min",                                       imageUrl: D.butterNaan, tags: ["Butter"] },
    ],
  },

  // ─── 8. RAITA & SALAD ───────────────────────────────────────────────────
  {
    slug: "raita-salad",
    name: "Raita & Salad",
    shortDesc: "Cool, refreshing accompaniments to balance every rich meal.",
    bannerImage: BANNERS.raitaSalad,
    dishes: [
      { id: "rs01", name: "Onion Raita",       desc: "Fresh onion in thick chilled yogurt, seasoned with cumin and chilli.", price: 60, spice: 1, prepTime: "5 min",                         imageUrl: D.raita,       tags: ["Cooling"] },
      { id: "rs02", name: "Cucumber Raita",    desc: "Grated cucumber in mint-flavoured yogurt — the coolest side on the menu.", price: 60, spice: 0, prepTime: "5 min", isBestSeller: true,  imageUrl: D.raita,       tags: ["Cooling","Refreshing"] },
      { id: "rs03", name: "Mix Veg Raita",     desc: "Diced seasonal vegetables in thick chilled yogurt with cumin and coriander.", price: 70, spice: 0, prepTime: "5 min",                   imageUrl: D.raita,       tags: ["Fresh"] },
      { id: "rs04", name: "Boondi Raita",      desc: "Crispy boondi in yogurt with cumin and a hint of red chilli powder.", price: 65, spice: 1, prepTime: "5 min",                           imageUrl: D.raita,       tags: ["Crispy"] },
      { id: "rs05", name: "Pineapple Raita",   desc: "Sweet pineapple chunks in cool yogurt — a surprising, delightful pairing.", price: 75, spice: 0, prepTime: "5 min", isChefPick: true,   imageUrl: D.raita,       tags: ["Sweet","Unique"] },
      { id: "rs06", name: "Green Salad",       desc: "Crisp fresh vegetables with lemon juice, rock salt, and chaat masala.", price: 70, spice: 0, prepTime: "5 min",                         imageUrl: D.greenSalad,  tags: ["Healthy","Fresh"] },
      { id: "rs07", name: "Veg Salad",         desc: "Mixed raw vegetables with a mint-lemon dressing.", price: 70, spice: 0, prepTime: "5 min",                                              imageUrl: D.greenSalad,  tags: ["Healthy"] },
      { id: "rs08", name: "Russian Salad",     desc: "Classic creamy vegetable salad with mixed vegetables and mayo.", price: 100, spice: 0, prepTime: "8 min",                               imageUrl: D.russianSalad, tags: ["Creamy"] },
      { id: "rs09", name: "Fruit Salad",       desc: "Seasonal fresh fruits tossed with honey and a squeeze of lime.", price: 110, spice: 0, prepTime: "5 min", isBestSeller: true,           imageUrl: D.greenSalad,  tags: ["Fresh","Sweet"] },
      { id: "rs10", name: "Paneer Salad",      desc: "Fresh paneer cubes with vegetables, lemon, and house spice dressing.", price: 130, spice: 1, prepTime: "8 min",                        imageUrl: D.raita,       tags: ["Protein"] },
    ],
  },

  // ─── 9. CHINESE ─────────────────────────────────────────────────────────
  {
    slug: "chinese",
    name: "Chinese",
    shortDesc: "Indo-Chinese favourites — fried rice, noodles, and saucy wonders.",
    bannerImage: BANNERS.chinese,
    dishes: [
      { id: "ch01", name: "Veg Fried Rice",         desc: "Wok-tossed basmati with crunchy vegetables, soy sauce, and sesame oil.", price: 160, spice: 1, prepTime: "15 min", isBestSeller: true,  imageUrl: D.friedRice, tags: ["Wok","Classic"] },
      { id: "ch02", name: "Schezwan Fried Rice",     desc: "Spicy Schezwan sauce-tossed rice with vegetables and a fiery finish.", price: 180, spice: 3, prepTime: "15 min", isBestSeller: true,   imageUrl: D.schezwan,  tags: ["Spicy","Wok"] },
      { id: "ch03", name: "Veg Noodles",             desc: "Stir-fried noodles with fresh vegetables in a light savoury sauce.", price: 150, spice: 1, prepTime: "15 min",                         imageUrl: D.hakka,     tags: ["Noodles"] },
      { id: "ch04", name: "Hakka Noodles",           desc: "Classic Hakka-style noodles with vegetables and a blend of Indo-Chinese sauces.", price: 160, spice: 1, prepTime: "15 min", isChefPick: true, imageUrl: D.hakka, tags: ["Classic","Noodles"] },
      { id: "ch05", name: "Schezwan Noodles",        desc: "Noodles tossed in bold Schezwan sauce with spring onions and vegetables.", price: 180, spice: 3, prepTime: "15 min",                   imageUrl: D.schezwan,  tags: ["Spicy","Noodles"] },
      { id: "ch06", name: "Gobi Manchurian",         desc: "Crispy cauliflower florets in a tangy, garlicky Manchurian sauce.", price: 170, spice: 2, prepTime: "15 min", isBestSeller: true,      imageUrl: D.manchurian, tags: ["Crispy","Saucy"] },
      { id: "ch07", name: "Paneer Manchurian",       desc: "Fried paneer cubes tossed in a vibrant Indo-Chinese Manchurian sauce.", price: 210, spice: 2, prepTime: "15 min",                      imageUrl: D.manchurian, tags: ["Rich","Saucy"] },
      { id: "ch08", name: "Mushroom Manchurian",     desc: "Crispy mushrooms tossed in bold Manchurian sauce with spring onions.", price: 190, spice: 2, prepTime: "15 min",                      imageUrl: D.manchurian, tags: ["Crispy"] },
    ],
  },

  // ─── 10. BEVERAGES ──────────────────────────────────────────────────────
  {
    slug: "beverages",
    name: "Beverages",
    shortDesc: "Freshly pressed juices, degree coffee, lassi, and refreshing cold drinks.",
    bannerImage: BANNERS.beverages,
    dishes: [
      { id: "bv01", name: "Fresh Lime",        desc: "Hand-pressed fresh lime served sweet, salt, or mixed — instantly refreshing.", price: 50, spice: 0, prepTime: "5 min", isBestSeller: true, imageUrl: D.lime,      tags: ["Refreshing","Cold"] },
      { id: "bv02", name: "Lemon Soda",        desc: "Fresh lemon with sparkling soda, rock salt, and a hint of jeera.", price: 60, spice: 0, prepTime: "5 min",                               imageUrl: D.lime,      tags: ["Refreshing","Cold"] },
      { id: "bv03", name: "Lassi",             desc: "Thick, chilled yogurt drink blended smooth — sweet or salted to your taste.", price: 80, spice: 0, prepTime: "5 min", isBestSeller: true,  imageUrl: D.lassi,     tags: ["Cooling","Sweet"] },
      { id: "bv04", name: "Buttermilk",        desc: "Traditional South Indian neer moru with curry leaves and ginger — a thali classic.", price: 40, spice: 0, prepTime: "5 min",              imageUrl: D.lassi,     tags: ["South Indian","Cooling"] },
      { id: "bv05", name: "Milkshake",         desc: "Creamy blended milkshakes in seasonal fruit flavours.", price: 110, spice: 0, prepTime: "8 min", isChefPick: true,                        imageUrl: D.milkshake, tags: ["Sweet","Cold"] },
      { id: "bv06", name: "Soft Drinks",       desc: "Chilled bottled soft drinks — Pepsi, 7UP, Mirinda, or Mountain Dew.", price: 50, spice: 0, prepTime: "2 min",                             imageUrl: D.lime,      tags: ["Cold"] },
      { id: "bv07", name: "Mineral Water",     desc: "Packaged drinking water — 500 ml or 1 litre bottle.", price: 20, spice: 0, prepTime: "1 min",                                             imageUrl: D.lime,      tags: ["Hydration"] },
    ],
  },

  // ─── 11. DESSERTS ───────────────────────────────────────────────────────
  {
    slug: "desserts",
    name: "Desserts",
    shortDesc: "Sweet celebrations — gulab jamun, ice cream, and traditional Indian sweets.",
    bannerImage: BANNERS.desserts,
    dishes: [
      { id: "de01", name: "Gulab Jamun",               desc: "Soft, syrup-soaked milk-solid dumplings served warm — the king of Indian sweets.", price: 90, spice: 0, prepTime: "5 min", isBestSeller: true,              imageUrl: D.gulabJamun, tags: ["Classic","Sweet"] },
      { id: "de02", name: "Ice Cream",                 desc: "Premium scoops in seasonal and classic flavours — vanilla, chocolate, or mango.", price: 100, spice: 0, prepTime: "3 min", isBestSeller: true,              imageUrl: D.iceCream,   tags: ["Cold","Sweet"] },
      { id: "de03", name: "Fruit Salad with Ice Cream",desc: "Fresh seasonal fruits served with a generous scoop of vanilla ice cream.", price: 140, spice: 0, prepTime: "5 min", isChefPick: true,                     imageUrl: D.iceCream,   tags: ["Fresh","Sweet"] },
      { id: "de04", name: "Brownie with Ice Cream",    desc: "Warm, fudgy chocolate brownie topped with a cold vanilla ice cream scoop.", price: 160, spice: 0, prepTime: "5 min", isChefPick: true,                     imageUrl: D.brownie,    tags: ["Indulgent","Chocolate"] },
    ],
  },
];

// ---------------------------------------------------------------------------
// FEATURED / CHEF'S SIGNATURE DISHES (homepage section)
// ---------------------------------------------------------------------------
export const FEATURED_DISHES = [
  MENU[2].dishes[0],  // Paneer Butter Masala
  MENU[4].dishes[0],  // Veg Dum Biryani
  MENU[0].dishes[0],  // Gobi 65
  MENU[0].dishes[5],  // Paneer Tikka
  MENU[6].dishes[0],  // Butter Naan
  MENU[3].dishes[1],  // Dal Tadka
  MENU[5].dishes[1],  // Mini Meals
  MENU[9].dishes[0],  // Fresh Lime
];

// Helper: get category by slug
export const getCategoryBySlug = (slug: string): MenuCategory | undefined =>
  MENU.find(c => c.slug === slug);

// Helper: search across all dishes
export const searchDishes = (query: string) => {
  const q = query.toLowerCase();
  return MENU.flatMap(cat =>
    cat.dishes
      .filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        (d.tags ?? []).some(t => t.toLowerCase().includes(q)) ||
        cat.name.toLowerCase().includes(q)
      )
      .map(d => ({ ...d, categoryName: cat.name, categorySlug: cat.slug }))
  );
};
