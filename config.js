// =====================================================
//  هذا هو الملف الوحيد اللي تحتاج تبدّل فيه
//  (الاسم، الأطباق، الأسعار، الهاتف، المواعيد...)
//  بدّل النص اللي بين " " برك، وما تمسّش الفواصل والأقواس.
// =====================================================

const RESTAURANT = {
  name: "Mohamed Meat Love",                       // اسم المحل
  tagline: "Le feu. La viande. L'amour.",  // الجملة اللي تحت الاسم
  intro: "Produits frais chaque jour, pain brioché fait maison, charbon allumé dès midi.",
  currency: "DA",

  phone: "0797 98 11 97",
  phoneIntl: "+213797981197",              // نفس الرقم بالصيغة الدولية (بلا فراغات)
  mapsUrl: "https://maps.google.com/",     // رابط Google Maps تاع المحل
  instagram: "https://instagram.com/meatlovebymed_",
  facebook: "",                            // خليه فارغ "" إذا ما عندكش
  tiktok: "https://tiktok.com/@meatlove37",

  services: ["Sur place", "À emporter", "Livraison"],

  hours: [
    { days: "Samedi – Jeudi", time: "12:00 – 01:00" },
    { days: "Vendredi",       time: "19:00 – 01:00" },
  ],
  hoursNote: "Dernière commande à 00:45",

  // المقبلات المجانية مع كل لحم مدخّن
  freeSides: ["Riz", "Salade", "Houmous", "Metbal", "Aubergine", "Hmiss", "Toutes les sauces"],
};

// =====================================================
//  المينيو
//  كل طبق: { fr: "الاسم بالفرنسية", ar: "الاسم بالعربية", price: السعر, desc: "وصف" }
//  ar و desc اختياريين. السعر رقم بلا فراغات (1350 ماشي 1 350).
//  باش تنحّي طبق: امسح السطر تاعه كامل.
//  باش تزيد طبق: انسخ سطر وبدّل فيه.
// =====================================================

const MENU = [
  {
    title: "Entrées chaudes", ar: "مقبلات ساخنة",
    items: [
      { fr: "Bourek", ar: "بوراك", price: 250 },
      { fr: "Soupe de lentilles corail", ar: "شوربة العدس", price: 550 },
      { fr: "Soupe de champignons", ar: "شوربة الفطر", price: 750 },
    ],
  },
  {
    title: "Entrées froides & salades", ar: "مقبلات باردة وسلطات",
    items: [
      { fr: "Hmiss", ar: "حميص", price: 450 },
      { fr: "Metbal", ar: "متبل", price: 650 },
      { fr: "Houmous", ar: "حمص", price: 600 },
      { fr: "Fettouch", ar: "فتوش", price: 450 },
      { fr: "Coleslaw", ar: "كوسلو", price: 400 },
      { fr: "Salade César", ar: "سلطة سيزر", price: 1350 },
    ],
  },
  {
    title: "Burgers", ar: "برغر",
    items: [
      { fr: "Chicken Burger", ar: "برغر دجاج", price: 750 },
      { fr: "Classic Meat Burger", ar: "برغر لحم", price: 950 },
      { fr: "Smoked Brisket Burger", ar: "برغر بريسكت مدخّن", price: 1350 },
    ],
  },
  {
    title: "Viandes fumées", ar: "لحوم مدخّنة",
    note: "Servies avec les accompagnements offerts et toutes nos sauces.",
    // أسعار البّاك (حسب عدد الأشخاص) — تطبّق على الأطباق اللي فيها pack: true
    packs: [
      { people: 2, price: 4000 },
      { people: 3, price: 5000 },
      { people: 4, price: 6000 },
      { people: 6, price: 8000 },
    ],
    items: [
      { fr: "Épaule d'agneau", ar: "كتف الخروف", pack: true },
      { fr: "Lamb Tchang", ar: "موزات الخروف", pack: true },
      { fr: "Collier d'agneau", ar: "رقبة الخروف", pack: true },
      { fr: "Côtes d'agneau", ar: "أضلع الخروف", pack: true },
      { fr: "Short Ribs", ar: "أضلع العجل", pack: true },
      { fr: "Brisket", ar: "برسكيت", pack: true },
      { fr: "Bouzelouf", ar: "بوزلوف", price: 4500 },
    ],
  },
  {
    title: "Poulet & Pasta", ar: "دجاج وباستا",
    items: [
      { fr: "Plat de poulet grillé", ar: "طبق دجاج مشوي", price: 2100, desc: "Salade, pommes de terre et riz" },
      { fr: "Poulet fumé", ar: "دجاج مدخّن", price: 3300, desc: "Salade, pommes de terre et riz" },
      { fr: "Pasta Fettuccine Alfredo", ar: "فيتوتشيني ألفريدو", price: 1550 },
    ],
  },
  {
    title: "Riz", ar: "أرز",
    items: [
      { fr: "Riz blanc", ar: "أرز أبيض", price: 350 },
      { fr: "Riz jaune", ar: "أرز أصفر", price: 350 },
    ],
  },
  {
    title: "Desserts", ar: "حلويات",
    items: [
      { fr: "Crème brûlée", ar: "كريم بروليه", price: 400 },
      { fr: "Tiramisu", ar: "تيراميسو", price: 600 },
    ],
  },
  {
    title: "Boissons", ar: "مشروبات",
    items: [
      { fr: "Coca-Cola", price: 150 },
      { fr: "Pepsi", price: 150 },
      { fr: "7 Up", price: 150 },
      { fr: "Eau", ar: "ماء", price: 0 },   // 0 = يبان «Offerte»
      { fr: "Café", ar: "قهوة", price: 350 },
    ],
  },
];
