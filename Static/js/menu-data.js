/**
 * ElHofra Cafe — Official Bilingual Menu Data
 * Transcribed directly from Elhofra Menu 1.jpeg & Elhofra Menu 2.jpeg
 * All prices in Egyptian Pounds (EGP / ج.م)
 */
const ELHOFRA_MENU = [
  {
    id: "coffee",
    nameEn: "Specialty Coffee",
    nameAr: "القهوة",
    icon: "coffee",
    taglineEn: "Classic Egyptian roasts & artisanal espresso bar",
    taglineAr: "أجود أنواع البن الكلاسيكي والإسبريسو",
    items: [
      { ar: "قهوة تركي", en: "Turkish Coffee", price: 30, image: "Static/images/menu/turkish-coffee.jpg" },
      { ar: "قهوة تركي دبل", en: "Double Turkish Coffee", price: 45, image: "Static/images/menu/double-turkish-coffee.jpg" },
      { ar: "قهوة محوج", en: "Spiced Turkish Coffee (Mehawaj)", price: 35, image: "Static/images/menu/mehawaj-coffee.jpg" },
      { ar: "قهوة فرنساوي", en: "French Coffee", price: 50, image: "Static/images/menu/french-coffee.jpg" },
      { ar: "قهوة بندق", en: "Hazelnut Coffee", price: 55, image: "Static/images/menu/hazelnut-coffee.jpg" },
      { ar: "إسبريسو", en: "Espresso", price: 45, image: "Static/images/menu/espresso.jpg" },
      { ar: "إسبريسو دبل", en: "Double Espresso", price: 60, image: "Static/images/menu/double-espresso.jpg" },
      { ar: "كابتشينو", en: "Cappuccino", price: 70, image: "Static/images/menu/cappuccino.jpg" },
      { ar: "كابتشينو نكهات", en: "Flavored Cappuccino", price: 75, image: "Static/images/menu/flavored-cappuccino.jpg" },
      { ar: "نسكافية", en: "Nescafé", price: 60 },
      { ar: "نسكافية نكهات", en: "Flavored Nescafé", price: 65 },
      { ar: "نسكافية الحفرة", en: "ElHofra Special Nescafé", price: 75, signature: true, noteEn: "House Signature", image: "Static/images/menu/elhofra-special-nescafe.jpg" },
      { ar: "نسكافية بلاك", en: "Black Nescafé", price: 35 },
      { ar: "كوفي مكس", en: "Coffee Mix", price: 30 },
      { ar: "كوفي مكس حليب", en: "Coffee Mix with Milk", price: 40 },
      { ar: "موكا", en: "Mocha", price: 65 },
      { ar: "لاتية", en: "Café Latte", price: 65 },
      { ar: "كورتو", en: "Cortado", price: 65 },
      { ar: "ميكاتو", en: "Macchiato", price: 65 },
      { ar: "أمريكان كوفي", en: "Americano", price: 60 },
      { ar: "هوت شوكلت", en: "Hot Chocolate", price: 70 },
      { ar: "قهوة نوتيلا", en: "Nutella Coffee", price: 55 }
    ]
  },
  {
    id: "iced-coffee",
    nameEn: "Iced Coffee",
    nameAr: "قهوة مثلجة",
    icon: "ac_unit",
    taglineEn: "Chilled espresso creations & creamy frappés",
    taglineAr: "مشروبات الإسبريسو المثلجة والفرابيه",
    items: [
      { ar: "أيس موكا", en: "Iced Mocha", price: 75 },
      { ar: "أيس كابتشينو", en: "Iced Cappuccino", price: 75 },
      { ar: "أيس كوفي", en: "Iced Coffee", price: 70 },
      { ar: "أيس نسكافية", en: "Iced Nescafé", price: 70 },
      { ar: "فرابيه كراميل", en: "Caramel Frappé", price: 75 },
      { ar: "فرابيه كوفي", en: "Coffee Frappé", price: 75 },
      { ar: "فربتشينو", en: "Frappuccino", price: 80 },
      { ar: "سبانش لاتيه", en: "Spanish Latte", price: 90, signature: true, noteEn: "Best Seller" }
    ]
  },
  {
    id: "hot-drinks",
    nameEn: "Hot Drinks",
    nameAr: "مشروبات ساخنة",
    icon: "local_fire_department",
    taglineEn: "Comforting teas, herbal infusions & warm classics",
    taglineAr: "شاي وأعشاب ومشروبات دافئة",
    items: [
      { ar: "شاي", en: "Classic Tea", price: 25 },
      { ar: "شاي زردة", en: "Zarda Spiced Tea", price: 35 },
      { ar: "شاي أخضر", en: "Green Tea", price: 25 },
      { ar: "شاي حليب", en: "Milk Tea", price: 35 },
      { ar: "شاي نكهات", en: "Flavored Tea", price: 30 },
      { ar: "ليمون سخن", en: "Hot Lemon", price: 25 },
      { ar: "ينسون", en: "Anise", price: 25 },
      { ar: "كركديه", en: "Hibiscus (Karkadeh)", price: 25 },
      { ar: "نعناع", en: "Fresh Mint Tea", price: 25 },
      { ar: "هوت سيدر", en: "Hot Apple Cider", price: 45 },
      { ar: "أعشاب", en: "Herbal Blend", price: 45 },
      { ar: "قرفة بالجنزبيل", en: "Cinnamon & Ginger", price: 35 },
      { ar: "قرفة حليب", en: "Cinnamon with Milk", price: 40 },
      { ar: "حلبة", en: "Fenugreek (Helba)", price: 25 },
      { ar: "حلبة حليب", en: "Fenugreek with Milk", price: 35 },
      { ar: "سحلب مكسرات", en: "Sahlab with Nuts", price: 55, signature: true, noteEn: "Winter Favorite" },
      { ar: "إندومي (ص)", en: "Indomie (Small)", price: 30 },
      { ar: "إندومي (ك)", en: "Indomie (Large)", price: 35 }
    ]
  },
  {
    id: "cocktails",
    nameEn: "Cocktails",
    nameAr: "كوكتيلات",
    icon: "local_bar",
    taglineEn: "House-crafted layered fruit & energy blends",
    taglineAr: "كوكتيلات الحفرة المميزة والخلطات المنعشة",
    items: [
      { ar: "جوافة نعناع", en: "Guava Mint", price: 70 },
      { ar: "موز فراولة مكسرات", en: "Banana Strawberry & Nuts", price: 70 },
      { ar: "فلوريدا كوكتيل", en: "Florida Cocktail", price: 75, noteAr: "مانجو - فراولة - جوافة", noteEn: "Mango • Strawberry • Guava" },
      { ar: "بلح بالأيس كريم ومكسرات", en: "Dates with Ice Cream & Nuts", price: 80 },
      { ar: "بلح أوريو", en: "Dates Oreo", price: 70 },
      { ar: "هاواي مانجو", en: "Hawaii Mango", price: 90, noteAr: "مانجو - كيوي", noteEn: "Mango • Kiwi" },
      { ar: "كوكتيل الحفرة", en: "ElHofra Signature Cocktail", price: 105, signature: true, noteAr: "مانجو - فراولة - أيس فانيليا - مكسرات", noteEn: "Mango • Strawberry • Vanilla Ice Cream • Nuts" },
      { ar: "ميل إنرجي", en: "Meal Energy Boost", price: 135, signature: true, noteAr: "مانجو - أفوكادو - مكسرات", noteEn: "Mango • Avocado • Nuts" }
    ]
  },
  {
    id: "fresh-juices",
    nameEn: "Fresh Juices",
    nameAr: "عصائر فريش",
    icon: "eco",
    taglineEn: "100% fresh seasonal fruits & creamy yogurt blends",
    taglineAr: "فواكه طبيعية طازجة وزبادي بالفواكه",
    items: [
      { ar: "ليمون", en: "Fresh Lemon", price: 45 },
      { ar: "ليمون نعناع", en: "Lemon Mint", price: 50 },
      { ar: "جوافة", en: "Guava", price: 55 },
      { ar: "فراولة", en: "Strawberry", price: 55 },
      { ar: "موز", en: "Banana", price: 55 },
      { ar: "مانجو", en: "Mango", price: 65 },
      { ar: "بلح", en: "Dates", price: 60 },
      { ar: "رمان", en: "Pomegranate", price: 55 },
      { ar: "بطيخ", en: "Watermelon", price: 55 },
      { ar: "زبادي عسل", en: "Yogurt with Honey", price: 55 },
      { ar: "زبادي مانجو", en: "Mango Yogurt", price: 65 },
      { ar: "زبادي فراولة", en: "Strawberry Yogurt", price: 65 },
      { ar: "زبادي فواكة", en: "Mixed Fruit Yogurt", price: 75 },
      { ar: "أفوكادو مكسرات", en: "Avocado with Nuts", price: 110, signature: true, noteEn: "Rich & Creamy" },
      { ar: "كيوي", en: "Kiwi", price: 80 }
    ]
  },
  {
    id: "mojito",
    nameEn: "Mojito",
    nameAr: "موهيتو",
    icon: "water_drop",
    taglineEn: "Sparkling mint & citrus refreshers",
    taglineAr: "انتعاش الليمون والنعناع وريد بول",
    items: [
      { ar: "موهيتو كلاسيك", en: "Classic Mojito", price: 70 },
      { ar: "صن شاين", en: "Sunshine Mojito", price: 70 },
      { ar: "صن رايز", en: "Sunrise Mojito", price: 70 },
      { ar: "شيري كولا", en: "Cherry Cola", price: 70 },
      { ar: "موهيتو ريد بول", en: "Red Bull Mojito", price: 105, signature: true, noteEn: "Gamer's Choice" },
      { ar: "ميكس ريد بول", en: "Red Bull Mix", price: 110 }
    ]
  },
  {
    id: "smoothies",
    nameEn: "Smoothies",
    nameAr: "سموزي",
    icon: "blender",
    taglineEn: "Icy blended fruit purees to cool your session",
    taglineAr: "سموزي مثلج بنكهات الفواكه المتنوعة",
    items: [
      { ar: "بلو بيري", en: "Blueberry", price: 65 },
      { ar: "بطيخ", en: "Watermelon", price: 65 },
      { ar: "مانجو", en: "Mango", price: 65 },
      { ar: "فراولة", en: "Strawberry", price: 65 },
      { ar: "أناناس", en: "Pineapple", price: 65 },
      { ar: "خوخ", en: "Peach", price: 65 },
      { ar: "باشون", en: "Passion Fruit", price: 65 },
      { ar: "ميكس بيري", en: "Mixed Berry", price: 65 },
      { ar: "جرين أبل", en: "Green Apple", price: 65 },
      { ar: "ليمون", en: "Lemon", price: 65 },
      { ar: "ليمون نعناع", en: "Lemon Mint", price: 65 },
      { ar: "كيوي", en: "Kiwi", price: 75 },
      { ar: "بلو كوراساو", en: "Blue Curaçao", price: 65 }
    ]
  },
  {
    id: "milkshakes",
    nameEn: "Milkshakes",
    nameAr: "ميلك شيك",
    icon: "icecream",
    taglineEn: "Thick, velvety shakes loaded with indulgence",
    taglineAr: "ميلك شيك غني وكريمي بألذ النكهات",
    items: [
      { ar: "ميلك شيك", en: "Classic Milkshake", price: 75, noteAr: "بلوبيري - فراولة - مانجو - شوكلت - فانيليا", noteEn: "Blueberry • Strawberry • Mango • Chocolate • Vanilla" },
      { ar: "ميلك شيك نوتيلا", en: "Nutella Milkshake", price: 80 },
      { ar: "ميلك شيك أوريو", en: "Oreo Milkshake", price: 80 },
      { ar: "ميلك شيك الحفرة", en: "ElHofra Loaded Milkshake", price: 100, signature: true, noteAr: "أيس كريم فانيليا - تشيز كيك أو براونيز - مولتن", noteEn: "Vanilla Ice Cream • Cheesecake/Brownies • Molten" }
    ]
  },
  {
    id: "desserts",
    nameEn: "Desserts",
    nameAr: "الحلويات",
    icon: "cake",
    taglineEn: "Warm baked favorites & sweet treats",
    taglineAr: "حلويات شرقية وغربية تقدم طازجة",
    items: [
      { ar: "أم علي مكسرات", en: "Om Ali with Nuts", price: 70 },
      { ar: "أم علي نوتيلا - لوتس", en: "Om Ali Nutella / Lotus", price: 85 },
      { ar: "مولتن كيك", en: "Molten Lava Cake", price: 135, signature: true, noteEn: "Warm Chocolate Center" },
      { ar: "تشيز كيك", en: "Cheesecake", price: 110 },
      { ar: "براونيز", en: "Fudge Brownies", price: 100 },
      { ar: "أيس كريم 3 بولة", en: "Ice Cream (3 Scoops)", price: 75 }
    ]
  },
  {
    id: "soft-drinks",
    nameEn: "Soft Drinks",
    nameAr: "مشروبات",
    icon: "sports_bar",
    taglineEn: "Chilled cans, malt drinks & energy boosts",
    taglineAr: "مشروبات غازية وباردة ومياه",
    items: [
      { ar: "كانز", en: "Soft Drink Can", price: 35 },
      { ar: "بريل", en: "Birell", price: 40 },
      { ar: "فيروز", en: "Fayrouz", price: 40 },
      { ar: "ريدبول", en: "Red Bull", price: 85 },
      { ar: "مياه صغيرة", en: "Small Water", price: 10 }
    ]
  },
  {
    id: "extras",
    nameEn: "Extras & Add-ons",
    nameAr: "إضافات",
    icon: "add_circle_outline",
    taglineEn: "Customize your drink to perfection",
    taglineAr: "أضف لمستك الخاصة على مشروبك",
    items: [
      { ar: "حليب", en: "Extra Milk", price: 10 },
      { ar: "فليفر", en: "Extra Flavor Syrup", price: 15 },
      { ar: "إسبريسو", en: "Extra Espresso Shot", price: 35 }
    ]
  }
];
