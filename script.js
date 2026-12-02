"use strict";

document.documentElement.classList.add("js");

const WHATSAPP_URL = "https://wa.me/201032252236";

const translations = {
  en: {
    productDetails: "Product details",
    workKicker: "A little inspiration, stitched by hand",
    workTitle: "Past creations",
    workIntro: "Pieces we have made before. Find a detail you love, and let it inspire something of your own.",
    workNote: "These are previous creations. Designs, materials and the possibility of making a similar piece are confirmed with us on WhatsApp.",
    workPrevious: "Previously handmade",
    workAction: "I’d love something similar",
    workOrderMessage: "Hi Min-So! I’d love a piece inspired by {piece}. Could we discuss making something similar? 🤎",
    workVideoKicker: "See the idea in motion",
    workVideoTitle: "Lay it flat.\nPull it together.",
    workVideoDescription: "Lay the bag flat, add your things, then pull the straps to gather it up. A little demonstration says it best.",
    workVideoName: "Drawstring Bag",
    workVideoAction: "Ask about this bag",
    workVideoFallback: "Open the bag demonstration video",
    workVideoCaption: "Watch the bag in motion · pause anytime",
    workMore: "More from our hands",
    workMoreIntro: "A few more pieces from the Min-So collection.",
    workWildflower: "Wildflower Tote",
    workWildflowerAlt: "Black Min-So tote with colourful embroidered flowers and green stems",
    workCherries: "Cherry Tote",
    workCherriesAlt: "Cream Min-So tote with embroidered red cherries and green leaves",
    workPanda: "Panda Tote",
    workPandaAlt: "Cream Min-So tote with a black and white panda between green bamboo stems",
    workBubbles: "Bubbles Tote",
    workBubblesAlt: "Cream Min-So tote with Bubbles from The Powerpuff Girls and small colourful flowers",
    workPuzzle: "You Complete Me Tote",
    workPuzzleAlt: "Black Min-So tote with two embroidered puzzle pieces, a red heart and You Complete Me lettering",
    workHeart: "Finger Heart Tote",
    workHeartAlt: "Cream Min-So tote with an embroidered hand making a finger heart and a red heart above it",
    workGiraffe: "Pink Giraffe Tote",
    workGiraffeAlt: "Cream Min-So tote with a pink embroidered giraffe",
    workDove: "Peace Dove Tote",
    workDoveAlt: "Black Min-So tote with a white embroidered dove carrying a leafy branch",
    newBag1: "You Decide",
    newBag1Alt: "Light tote bag with You Decide design",
    newBag2: "Bubble Tea",
    newBag2Alt: "Black tote bag with two bubble tea cups",
    newBag3: "Relax",
    newBag3Alt: "Light tote bag with Relax lettering",
    newBag4: "Warm Sunshine",
    newBag4Alt: "Light tote bag with an orange sun",
    newBag5: "Good Things Take Time",
    newBag5Alt: "Black tote bag with colorful Good Things Take Time lettering",
    newBag6: "Spring Flowers",
    newBag6Alt: "Light tote bag with colorful flowers",
    newBag7: "Flower Stitches",
    newBag7Alt: "Black tote bag with colorful embroidered flowers",
    newCoaster1: "Love Letter",
    newCoaster1Alt: "Pink coaster with an envelope and heart",
    newCoaster2: "Colors of Love",
    newCoaster2Alt: "Blue coaster with colorful LOVE lettering",
    newCoaster3: "Coffee Heart",
    newCoaster3Alt: "Brown coaster with a heart and coffee foam design",
    newCoaster4: "Autumn Leaf",
    newCoaster4Alt: "Green coaster with an orange autumn leaf",
    newCoaster5: "Mushroom House",
    newCoaster5Alt: "White coaster with a red mushroom",
    newCoaster6: "Harry Potter — Logo",
    newCoaster6Alt: "Black coaster with golden letters",
    newCoaster7: "Paw Print",
    newCoaster7Alt: "Black coaster with a pink paw print",
    newCoaster8: "Pink Tulips",
    newCoaster8Alt: "Purple coaster with pink tulips",
    newCoaster9: "Cup of Love",
    newCoaster9Alt: "Green coaster with a cup and red heart",
    newCoaster10: "Harry Potter",
    newCoaster10Alt: "Red coaster with a Harry Potter design",
    newCoaster11: "Autumn Pumpkin",
    newCoaster11Alt: "Brown coaster with an orange pumpkin",
    productOffWhite: "Off-white",
    soldOut: "Sold out",
    productDataUnavailable: "Price and availability are temporarily unavailable.",
    homeCushion: "HOME Cushion",
    homeCushionAlt: "Cream HOME cushion with colorful punch needle letters and tassels on a sofa",
    eyebrow: "MADE WITH HEART. MADE BY HAND.",
    heroTitle: "Handmade with love",
    heroCopy: "Handmade bags, pouches, punch needle pieces & more.",
    instagram: "Instagram",
    facebook: "Facebook",
    whatsapp: "Chat with us",
    whatsappNote: "Message us anytime",
    ourStory: "Our little story",
    aboutTitle: "Made by hand, kept close.",
    aboutBody: "Handmade pieces created with care, from the first stitch to the final touch.",
    madeForYou: "Made for you",
    categoriesTitle: "Find your favourite piece",
    customOrderKicker: "From your imagination to our hands",
    customOrderTitle: "Have something in mind?",
    customOrderDescription: "A colour you love, a name on a tote, or a design you’ve imagined from scratch? Send us a quick description or an inspiration photo, and we’ll explore what we can make for you.",
    customOrderAction: "Share your idea on WhatsApp",
    customOrderSketchNote: "Name here?",
    customOrderPause: "Pause photo slideshow",
    customOrderPlay: "Play photo slideshow",
    customOrderMessage: "Hi Min-So! I have an idea for a custom piece. Could we talk about making it? 🤎",
    categoryTabList: "Product categories",
    emptyCategory: "No products are displayed here yet.",
    bagTitle: "Night Garden",
    bagImageAlt: "Min-So black handbag",
    bagAvailableColor: "Available color",
    productTitle: "XL Pouch",
    productImageAlt: "Min-So XL pouches in black and white",
    productSize: "Size",
    productDimensions: "Dimensions",
    productCentimeters: "cm",
    productPrice: "Price",
    originalPrice: "Original price",
    salePrice: "Sale price",
    saleBadge: "Sale %",
    productCurrency: "EGP",
    productChooseColor: "Choose your color",
    productColorGroup: "Available colors",
    productBlack: "Black",
    productWhite: "White",
    productSelectColor: "Choose a color to order",
    productSelectedColor: "Selected color:",
    productOrder: "Order on WhatsApp",
    productViewImage: "View larger image",
    bags: "Tote Bags",
    pouches: "Pouches",
    coasters: "Coasters",
    punchNeedle: "Cushions — Punch Needle",
    ramadanNights: "Ramadan Nights",
    moonStars: "Moon and Stars",
    crescentLantern: "Crescent and Lantern",
    ramadanNightsAlt: "White punch needle cushion with Ramadan Kareem lettering, lantern, crescent and star",
    moonStarsAlt: "White punch needle cushion with a white crescent and golden stars",
    crescentLanternAlt: "White punch needle cushion with a yellow crescent, orange lantern and Ramadan Kareem lettering",
    fromOurHands: "From our hands",
    galleryTitle: "A peek at what we make",
    galleryAltOne: "Min-So handmade canvas tote with a warm orange sun design",
    galleryAltTwo: "Min-So handmade canvas tote with a minimal relax design",
    galleryAltThree: "Min-So handmade canvas tote with a playful You decide design",
    galleryAltFour: "Min-So floral handmade tote bag styled outdoors",
    galleryAltFive: "Min-So black handmade tote with a colourful Good Things Take Time design",
    galleryAltSix: "Min-So black handmade tote with a playful bubble tea design",
    galleryPrevious: "Previous gallery image",
    galleryNext: "Next gallery image",
    galleryViewport: "Min-So gallery",
    galleryPagination: "Choose a gallery image",
    galleryOpen: "Open image",
    lightboxLabel: "Gallery image viewer",
    lightboxClose: "Close image viewer",
    lightboxPrevious: "Previous image",
    lightboxNext: "Next image",
    footerLove: "Handmade with love",
    footerPoweredBy: "Powered by:",
    darkMode: "Dark mode",
    backToTopLabel: "Back to top",
    navLabel: "Quick links",
    navShop: "Shop",
    navCustom: "Custom piece",
    navWhatsApp: "WhatsApp",
    whatsappToast: "Message us anytime 🤍"
  },
  ar: {
    productDetails: "تفاصيل القطعة",
    workKicker: "كل قطعة وراها حكاية",
    workTitle: "من شغل إيدينا",
    workIntro: "قطع نفّذناها قبل كده، ممكن تلهمك بفكرة لقطعتك الخاصة. اختاري التفصيلة اللي شبهك، ونحكي في الباقي.",
    workNote: "دي أعمال سابقة. تفاصيل التصميم والخامات وإمكانية تنفيذ قطعة شبيهة بنأكدها معاكي على واتساب.",
    workPrevious: "من أعمالنا السابقة",
    workAction: "عايزة حاجة زي دي",
    workOrderMessage: "هاي Min-So! عجبني تصميم «{piece}» وحابة أعرف إمكانية تنفيذ حاجة شبيهة ليه 🤎",
    workVideoKicker: "الفكرة وهي بتتحرّك",
    workVideoTitle: "مفرودة قدامك،\nشنطة في إيدك.",
    workVideoDescription: "افردي الشنطة، حطّي حاجتك، وبشدّة من الإيدين بتتلمّ وتبقى جاهزة تتشال. شوفي الفكرة في الفيديو.",
    workVideoName: "شنطة بتتلمّ بالشدّ",
    workVideoAction: "اسألي عن الشنطة دي",
    workVideoFallback: "افتحي فيديو تجربة الشنطة",
    workVideoCaption: "شوفي الفكرة وهي بتتحرّك · تقدري توقفي الفيديو في أي وقت",
    workMore: "ولسه عندنا حكايات تانية",
    workMoreIntro: "لمحات كمان من قطع Min-So.",
    workWildflower: "شنطة ورد ملوّن",
    workWildflowerAlt: "شنطة مين سو سوداء بتطريز زهور ملونة وسيقان خضراء",
    workCherries: "شنطة الكريز",
    workCherriesAlt: "شنطة مين سو كريمية بتطريز كريز أحمر وورق أخضر",
    workPanda: "شنطة الباندا",
    workPandaAlt: "شنطة مين سو كريمية عليها باندا أبيض وأسود بين سيقان بامبو خضراء",
    workBubbles: "شنطة بابلز",
    workBubblesAlt: "شنطة مين سو كريمية عليها بابلز من فتيات القوة وزهور صغيرة ملونة",
    workPuzzle: "شنطة You Complete Me",
    workPuzzleAlt: "شنطة مين سو سوداء بتطريز قطعتي بازل وقلب أحمر وعبارة You Complete Me",
    workHeart: "شنطة قلب بإيدك",
    workHeartAlt: "شنطة مين سو كريمية بتطريز إيد بتعمل علامة قلب وفوقها قلب أحمر",
    workGiraffe: "شنطة الزرافة الوردية",
    workGiraffeAlt: "شنطة مين سو كريمية بتطريز زرافة وردية",
    workDove: "شنطة حمامة السلام",
    workDoveAlt: "شنطة مين سو سوداء بتطريز حمامة بيضاء شايلة غصن بأوراق",
    newBag1: "إنتِ تقرري",
    newBag1Alt: "توتي باج فاتحة برسمة وعبارة You decide",
    newBag2: "بابل تي",
    newBag2Alt: "توتي باج سوداء برسمة كوبين بابل تي",
    newBag3: "ريلاكس",
    newBag3Alt: "توتي باج فاتحة بكلمة Relax",
    newBag4: "شمس دافية",
    newBag4Alt: "توتي باج فاتحة برسمة شمس برتقالية",
    newBag5: "كل حاجة في وقتها",
    newBag5Alt: "توتي باج سوداء بعبارة Good Things Take Time ملونة",
    newBag6: "ورد الربيع",
    newBag6Alt: "توتي باج فاتحة بنقشة ورود ملونة",
    newBag7: "غرز الورد",
    newBag7Alt: "توتي باج سوداء بزهور مطرزة ملونة",
    newCoaster1: "رسالة حب",
    newCoaster1Alt: "كوستر وردي برسمة ظرف وقلب",
    newCoaster2: "ألوان الحب",
    newCoaster2Alt: "كوستر أزرق بكلمة حب ملونة",
    newCoaster3: "قلب القهوة",
    newCoaster3Alt: "كوستر بني برسمة قلب ورغوة قهوة",
    newCoaster4: "ورقة خريف",
    newCoaster4Alt: "كوستر أخضر بورقة خريف برتقالية",
    newCoaster5: "بيت الفطر",
    newCoaster5Alt: "كوستر أبيض برسمة فطر أحمر",
    newCoaster6: "هاري بوتر — الشعار",
    newCoaster6Alt: "كوستر أسود بحروف ذهبية",
    newCoaster7: "بصمة كف",
    newCoaster7Alt: "كوستر أسود ببصمة كف وردية",
    newCoaster8: "توليب وردي",
    newCoaster8Alt: "كوستر بنفسجي بزهرتي توليب ورديتين",
    newCoaster9: "فنجان حب",
    newCoaster9Alt: "كوستر أخضر بفنجان وقلب أحمر",
    newCoaster10: "هاري بوتر",
    newCoaster10Alt: "كوستر أحمر برسمة هاري بوتر",
    newCoaster11: "يقطينة الخريف",
    newCoaster11Alt: "كوستر بني برسمة يقطينة برتقالية",
    productOffWhite: "أوف وايت",
    soldOut: "نفد المخزون",
    productDataUnavailable: "السعر وحالة التوفّر غير متاحين مؤقتًا.",
    homeCushion: "كوشن HOME",
    homeCushionAlt: "كوشن كريمي بكلمة HOME مطرزة بألوان مختلفة وشرابات على انتريه",
    eyebrow: "معمولة بحب.. وبإيدينا. 🤍",
    heroTitle: "هاند ميد بحب",
    heroCopy: "شنط، باوتشات، بانش نيدل وحاجات هاند ميد أكتر.",
    instagram: "إنستجرام",
    facebook: "فيسبوك",
    whatsapp: "كلمينا على واتساب",
    whatsappNote: "راسلينا في أي وقت",
    ourStory: "حكايتنا الصغيرة",
    aboutTitle: "معمولة بإيدينا... عشان تفضل قريبة",
    aboutBody: "قطع هاند ميد معمولة بحب واهتمام بكل تفصيلة، من أول غرزة لآخر لمسة.",
    madeForYou: "معمولالك",
    categoriesTitle: "اختاري القطعة اللي شبهك",
    customOrderKicker: "من خيالك لإيدينا",
    customOrderTitle: "في قطعة في بالك؟",
    customOrderDescription: "لون نفسك فيه، اسم على شنطة، أو تصميم متخيّلاه من الصفر؟ احكيلنا عنه. ابعتي وصف بسيط أو صورة إلهام، ونشوف معاكي إزاي نقدر ننفّذه.",
    customOrderAction: "ابعتي فكرتك على واتساب",
    customOrderSketchNote: "الاسم هنا؟",
    customOrderPause: "إيقاف عرض الصور",
    customOrderPlay: "تشغيل عرض الصور",
    customOrderMessage: "هاي Min-So! عندي فكرة لقطعة مخصوص وحابة أعرف لو ممكن تتنفّذ 🤎",
    categoryTabList: "فئات المنتجات",
    emptyCategory: "لا توجد منتجات معروضة هنا حاليًا.",
    bagTitle: "حديقة الليل",
    bagImageAlt: "شنطة يد سوداء من Min-So",
    bagAvailableColor: "اللون المتاح",
    productTitle: "باوتش XL",
    productImageAlt: "باوتشات Min-So بحجم XL باللونين الأسود والأبيض",
    productSize: "الحجم",
    productDimensions: "الأبعاد",
    productCentimeters: "سم",
    productPrice: "السعر",
    originalPrice: "السعر الأصلي",
    salePrice: "سعر العرض",
    saleBadge: "عرض ٪",
    productCurrency: "جنيه مصري",
    productChooseColor: "اختاري اللون",
    productColorGroup: "الألوان المتاحة",
    productBlack: "أسود",
    productWhite: "أبيض",
    productSelectColor: "اختاري لونًا لإتمام الطلب",
    productSelectedColor: "اللون المختار:",
    productOrder: "اطلبي عبر واتساب",
    productViewImage: "افتحي الصورة بحجم أكبر",
    bags: "توتي باج",
    pouches: "باوتشات",
    coasters: "كوسترات",
    punchNeedle: "كوشنز — بانش نيدل",
    ramadanNights: "ليالي رمضان",
    moonStars: "قمر ونجوم",
    crescentLantern: "هلال وفانوس",
    ramadanNightsAlt: "كوشن بانش نيدل أبيض برسمة رمضان كريم وفانوس وهلال ونجمة",
    moonStarsAlt: "كوشن بانش نيدل أبيض بهلال أبيض ونجوم ذهبية",
    crescentLanternAlt: "كوشن بانش نيدل أبيض برسمة هلال أصفر وفانوس برتقالي وعبارة رمضان كريم",
    fromOurHands: "من إيدينا",
    galleryTitle: "لمحة من شغلنا",
    galleryAltOne: "شنطة كانفاس هاند ميد من مين سو برسمة شمس برتقالية دافية",
    galleryAltTwo: "شنطة كانفاس هاند ميد من مين سو بتصميم ريلاكس بسيط",
    galleryAltThree: "شنطة كانفاس هاند ميد من مين سو بتصميم يو ديسايد لطيف",
    galleryAltFour: "شنطة مين سو هاند ميد بنقشة ورد ملونة في إطلالة خارجية",
    galleryAltFive: "شنطة مين سو هاند ميد سوداء بتصميم جود ثينجز تيك تايم الملون",
    galleryAltSix: "شنطة مين سو هاند ميد سوداء بتصميم بابل تي لطيف",
    galleryPrevious: "الصورة السابقة في المعرض",
    galleryNext: "الصورة التالية في المعرض",
    galleryViewport: "معرض صور مين سو",
    galleryPagination: "اختاري صورة من المعرض",
    galleryOpen: "افتحي الصورة",
    lightboxLabel: "عارض صور المعرض",
    lightboxClose: "إغلاق عارض الصور",
    lightboxPrevious: "الصورة السابقة",
    lightboxNext: "الصورة التالية",
    footerLove: "هاند ميد بحب",
    footerPoweredBy: "بدعم من:",
    darkMode: "الوضع الليلي",
    backToTopLabel: "الرجوع لأعلى الصفحة",
    navLabel: "روابط سريعة",
    navShop: "تسوّق",
    navCustom: "قطعة مخصوص",
    navWhatsApp: "واتساب",
    whatsappToast: "راسلينا في أي وقت 🤍"
  }
};

const languageButton = document.querySelector(".language-toggle");
const themeButton = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeStorageKey = "minso-theme";
let themePreference;
try {
  const savedTheme = localStorage.getItem(themeStorageKey);
  if (savedTheme === "light" || savedTheme === "dark") themePreference = savedTheme;
} catch {
  // The theme can still be changed when storage is unavailable.
}
const languageLabel = document.querySelector("[data-language-label]");
const whatsappLink = document.querySelector("[data-whatsapp-link]");
const customOrderLink = document.querySelector("[data-custom-order-link]");
const toast = document.querySelector("[data-toast]");
const productTriggers = [...document.querySelectorAll("[data-product-trigger]")];
const productPanels = [...document.querySelectorAll("[data-product-panel]")];
productPanels.forEach((panel) => {
  const productCount = panel.querySelectorAll(".product-feature:not([hidden])").length;
  panel.classList.toggle("has-multiple-products", productCount > 1);
});
const categoryTabList = document.querySelector("[data-category-tablist]");
const bottomNav = document.querySelector("[data-bottom-nav]");
const backToTop = document.querySelector("[data-back-to-top]");
const catalogCards = [...document.querySelectorAll("[data-product-id]")];
const mobileShop = matchMedia("(max-width: 51.99rem)");
const productDetails = catalogCards.flatMap((card) => {
  const specs = card.querySelector(".product-specs");
  if (!specs) return [];
  const details = document.createElement("details");
  details.className = "product-details";
  details.open = !mobileShop.matches;
  const summary = document.createElement("summary");
  const label = document.createElement("span");
  label.dataset.i18n = "productDetails";
  label.textContent = translations.en.productDetails;
  const icon = document.createElement("span");
  icon.className = "product-details-icon";
  icon.setAttribute("aria-hidden", "true");
  summary.append(label, icon);
  specs.before(details);
  details.append(summary, specs);
  return [details];
});
mobileShop.addEventListener("change", () => {
  productDetails.forEach((details) => { details.open = !mobileShop.matches; });
});
const productOrders = [];
const productColorGroup = document.querySelector("[data-product-color-group]");
const productColorChoice = productColorGroup.closest(".product-color-choice");
const productColorOptions = [...document.querySelectorAll("[data-product-color]")];
const productSelection = document.querySelector("[data-product-selection]");
let selectedProductColor = null;
let currentLanguage = /^ar\b/i.test(navigator.language) ? "ar" : "en";
let toastTimer;

const galleryViewport = document.querySelector("[data-gallery-viewport]");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const galleryImages = [...document.querySelectorAll(".gallery-item img")];
const productImageButtons = [...document.querySelectorAll("[data-product-image]")];
const workImageButtons = [...document.querySelectorAll("[data-work-image]")];
const workImages = workImageButtons.map((button) => button.querySelector("img"));
const galleryOpenButtons = [...document.querySelectorAll("[data-gallery-index]")];
const galleryPrevious = document.querySelector("[data-gallery-previous]");
const galleryNext = document.querySelector("[data-gallery-next]");
const galleryPagination = document.querySelector("[data-gallery-pagination]");
const galleryDots = galleryItems.map((_, index) => {
  const dot = document.createElement("button");
  dot.className = "gallery-dot";
  dot.type = "button";
  dot.dataset.galleryDot = String(index);
  galleryPagination.append(dot);
  return dot;
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxStage = document.querySelector("[data-lightbox-stage]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCounter = document.querySelector("[data-lightbox-counter]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const lightboxPrevious = document.querySelector("[data-lightbox-previous]");
const lightboxNext = document.querySelector("[data-lightbox-next]");
let activeGalleryIndex = 0;
let lightboxIndex = 0;
let lightboxImages = galleryImages;
let galleryScrollFrame;
let lightboxCloseTimer;
let lastFocusedElement;
let swipeStartX = 0;
let swipeStartY = 0;

function localizedNumber(value) {
  return currentLanguage === "ar"
    ? new Intl.NumberFormat("ar-EG", { useGrouping: false }).format(value)
    : String(value);
}

function updateGalleryLabels() {
  const copy = translations[currentLanguage];
  const total = localizedNumber(galleryItems.length);
  galleryPrevious.setAttribute("aria-label", copy.galleryPrevious);
  galleryNext.setAttribute("aria-label", copy.galleryNext);
  galleryViewport.setAttribute("aria-label", copy.galleryViewport);
  galleryPagination.setAttribute("aria-label", copy.galleryPagination);
  lightbox.setAttribute("aria-label", lightboxImages === galleryImages ? copy.lightboxLabel : copy.productViewImage);
  lightboxClose.setAttribute("aria-label", copy.lightboxClose);
  lightboxPrevious.setAttribute("aria-label", copy.lightboxPrevious);
  lightboxNext.setAttribute("aria-label", copy.lightboxNext);
  galleryOpenButtons.forEach((button, index) => {
    button.setAttribute("aria-label", `${copy.galleryOpen} ${localizedNumber(index + 1)} / ${total}`);
  });
  galleryDots.forEach((dot, index) => {
    dot.setAttribute("aria-label", `${copy.galleryOpen} ${localizedNumber(index + 1)} / ${total}`);
  });
  updateLightbox(lightboxIndex, false);
}

function translateText(root) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translations[currentLanguage][element.dataset.i18n];
  });
}

function applyTheme() {
  const theme = themePreference ?? (systemTheme.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  themeColor?.setAttribute("content", theme === "dark" ? "#241a14" : "#f6eee7");
  themeButton?.setAttribute("aria-pressed", String(theme === "dark"));
}

function setLanguage(language) {
  currentLanguage = language;
  const bagPanel = document.querySelector("#bag-product-panel");
  bagPanel.classList.toggle("has-multiple-products", bagPanel.querySelectorAll(".product-feature:not([hidden])").length > 1);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  translateText(document);
  document.querySelectorAll("[data-alt-i18n]").forEach((image) => {
    image.alt = translations[language][image.dataset.altI18n];
  });
  const customOrderUrl = new URL(WHATSAPP_URL);
  customOrderUrl.searchParams.set("text", translations[language].customOrderMessage);
  customOrderLink.href = customOrderUrl.toString();
  document.querySelectorAll("[data-work-order]").forEach((link) => {
    const url = new URL(WHATSAPP_URL);
    url.searchParams.set("text", translations[language].workOrderMessage.replace("{piece}", translations[language][link.dataset.workOrder]));
    link.href = url.toString();
  });
  workImageButtons.forEach((button) => {
    button.setAttribute("aria-label", `${translations[language].productViewImage}: ${button.querySelector("img").alt}`);
  });
  updateCustomOrderControl();
  languageLabel.textContent = language === "ar" ? "الإنجليزية" : "Arabic";
  languageButton.setAttribute("aria-label", language === "ar" ? "Switch to English" : "Switch to Arabic");
  themeButton?.setAttribute("aria-label", translations[language].darkMode);
  document.title = language === "ar" ? "Min-So | هاند ميد بحب" : "Min-So | Handmade with Love";
  categoryTabList.setAttribute("aria-label", translations[language].categoryTabList);
  bottomNav.setAttribute("aria-label", translations[language].navLabel);
  backToTop?.setAttribute("aria-label", translations[language].backToTopLabel);
  productTriggers.forEach((trigger) => { trigger.disabled = false; });
  selectCategory(0, false);
  updateGalleryLabels();
  updateProductSelection();
  updateProductOrders();
}

function setupCustomOrderSlideshow() {
  const frame = document.querySelector(".custom-order-photo");
  const slides = [...frame.querySelectorAll(".custom-order-photo-window img")];
  const control = frame.querySelector("[data-custom-order-photo-control]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let paused = reducedMotion.matches;
  let inView = false;
  let timer;

  function updateControl() {
    const copy = translations[currentLanguage];
    control.setAttribute("aria-label", paused ? copy.customOrderPlay : copy.customOrderPause);
    control.classList.toggle("is-paused", paused);
  }

  function advanceSlide() {
    const outgoing = slides[activeIndex];
    activeIndex = (activeIndex + 1) % slides.length;
    const incoming = slides[activeIndex];
    outgoing.classList.remove("is-entering");
    outgoing.setAttribute("aria-hidden", "true");
    incoming.setAttribute("aria-hidden", "false");
    incoming.classList.add("is-entering");
  }

  function updateTimer() {
    clearInterval(timer);
    if (inView && !paused && !document.hidden) {
      timer = setInterval(advanceSlide, 3400);
    }
  }

  control.addEventListener("click", () => {
    paused = !paused;
    updateControl();
    updateTimer();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      paused = true;
      updateControl();
      updateTimer();
    }
  });
  document.addEventListener("visibilitychange", updateTimer);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateTimer();
  }).observe(frame);

  control.hidden = false;
  return updateControl;
}

function setupAppVideoSources() {
  if (typeof window.minsoCatalogStatus !== "function" || typeof getAppVideoSource !== "function") return;
  document.querySelectorAll("video").forEach((video) => {
    const sources = video.hasAttribute("src") ? [video] : [...video.querySelectorAll("source[src]")];
    let changed = false;
    sources.forEach((source) => {
      const path = new URL(source.getAttribute("src"), document.baseURI).pathname.replace(/^\/+/, "");
      const media = getAppVideoSource(path);
      if (!media) return;
      const target = source === video ? document.createElement("source") : source;
      target.src = media.src;
      target.type = media.type;
      if (source === video) {
        video.removeAttribute("src");
        video.prepend(target);
      }
      changed = true;
    });
    if (changed) video.load();
  });
}

function setupWorkVideo() {
  const video = document.querySelector(".work-video");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let inView = false;
  let pausedByVisitor = false;
  let automaticPauses = 0;
  video.muted = true;
  video.loop = true;

  function pauseAutomatically() {
    if (!video.paused) {
      automaticPauses += 1;
      video.pause();
    }
  }

  function updatePlayback() {
    if (!inView || document.hidden) {
      pauseAutomatically();
    } else if (!pausedByVisitor && !reducedMotion.matches && video.paused) {
      // Native controls remain available if the browser requires a user gesture.
      video.play().catch(() => {});
    }
  }

  video.addEventListener("pause", () => {
    if (automaticPauses) automaticPauses -= 1;
    else pausedByVisitor = true;
  });
  video.addEventListener("play", () => { pausedByVisitor = false; });
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) pauseAutomatically();
    updatePlayback();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    updatePlayback();
  }, { threshold: [0, 0.35] }).observe(video);
}

function getProductCommerce(product) {
  const { price = null, sale_price: salePrice = null, sold_out: soldOut } = product ?? {};
  const hasPrice = Number.isFinite(price) && price >= 0;
  const validSale = salePrice === null || (hasPrice && Number.isFinite(salePrice) && salePrice >= 0 && salePrice < price);

  if (typeof soldOut !== "boolean" || (!hasPrice && !(soldOut && price === null)) || !validSale) {
    return { price: null, salePrice: null, status: "productDataUnavailable", orderPrice: null };
  }

  return {
    price,
    salePrice,
    status: soldOut ? "soldOut" : null,
    orderPrice: soldOut ? null : (salePrice ?? price)
  };
}

function renderProductCatalog(products) {
  const priceTemplate = document.getElementById("product-price-template");
  const saleTemplate = document.getElementById("product-sale-template");
  const orderTemplate = document.getElementById("product-order-template");

  for (const card of catalogCards) {
    const product = products.get(card.dataset.productId);
    const { price, salePrice, status, orderPrice } = getProductCommerce(product);
    const content = card.querySelector(".product-content");

    if (price !== null) {
      const priceMarkup = (salePrice === null ? priceTemplate : saleTemplate).content.cloneNode(true);
      priceMarkup.querySelector("[data-price-value]").textContent = price;
      if (salePrice !== null) {
        priceMarkup.querySelector("[data-sale-price-value]").textContent = salePrice;
        const badge = document.createElement("span");
        badge.className = "product-sale-badge";
        badge.dataset.i18n = "saleBadge";
        card.querySelector(".product-photo-frame").append(badge);
      }
      content.querySelector("[data-product-price]").replaceWith(priceMarkup);
    }

    if (status) {
      const label = document.createElement("p");
      label.className = "product-sold-out";
      label.dataset.i18n = status;
      content.append(label);
    } else {
      const link = orderTemplate.content.firstElementChild.cloneNode(true);
      content.append(link);
      productOrders.push({ card, product, link, price: orderPrice });
      if (product.id === "xl-pouch") productColorChoice.hidden = false;
    }

    translateText(card);
  }

  updateProductOrders();
}

async function loadProductCatalog() {
  let products = new Map();
  try {
    const response = await fetch("products.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`Catalog returned HTTP ${response.status}`);
    const catalog = await response.json();
    if (!Array.isArray(catalog.products)) throw new Error("Catalog has no product list");

    const records = new Map();
    for (const product of catalog.products) {
      if (!product?.id || typeof product.id !== "string" || records.has(product.id)) {
        throw new Error("Catalog contains a missing or duplicate product ID");
      }
      records.set(product.id, product);
    }
    products = records;
  } catch (error) {
    console.warn("Could not load the product catalog:", error);
  }
  renderProductCatalog(products);
}

function updateProductSelection() {
  const copy = translations[currentLanguage];
  productColorGroup.setAttribute("aria-label", copy.productColorGroup);
  productColorOptions.forEach((option) => {
    option.setAttribute("aria-pressed", String(option.dataset.productColor === selectedProductColor));
  });
  const color = copy[selectedProductColor === "black" ? "productBlack" : "productWhite"];
  productSelection.textContent = selectedProductColor ? `${copy.productSelectedColor} ${color}` : copy.productSelectColor;
}

function getProductOrderMessage(card, product, price) {
  const copy = translations[currentLanguage];
  const isArabic = currentLanguage === "ar";
  const name = copy[card.querySelector("h3").dataset.i18n];

  if (product.id === "xl-pouch") {
    const color = copy[selectedProductColor === "black" ? "productBlack" : "productWhite"];
    const size = card.querySelector("[data-product-size-value]").textContent.trim();
    const dimensions = card.querySelector("[data-product-dimensions-value]").textContent.trim();
    return isArabic
      ? `مرحبًا Min-So، أريد طلب ${name} باللون ${color}. الحجم: ${size}، الأبعاد: ${dimensions} ${copy.productCentimeters}، السعر: ${price} ${copy.productCurrency}.`
      : `Hello Min-So, I'd like to order the ${name} in ${color}. Size: ${size}, dimensions: ${dimensions} ${copy.productCentimeters}, price: ${price} ${copy.productCurrency}.`;
  }

  if (product.id === "night-garden") {
    const dimensions = card.querySelector("[data-bag-dimensions-value]").textContent.trim();
    return isArabic
      ? `مرحبًا Min-So، أريد طلب ${name} باللون ${copy.productBlack}. الأبعاد: ${dimensions} ${copy.productCentimeters}، السعر: ${price} ${copy.productCurrency}.`
      : `Hello Min-So, I'd like to order the ${name} in ${copy.productBlack}. Dimensions: ${dimensions} ${copy.productCentimeters}, price: ${price} ${copy.productCurrency}.`;
  }

  const color = product[`color_${currentLanguage}`];
  const types = {
    totes: { en: "tote bag", ar: "توتي باج" },
    coasters: { en: "coaster", ar: "كوستر" },
    cushions: { en: "cushion", ar: "كوشن" }
  };
  const type = types[product.category]?.[currentLanguage] ?? (isArabic ? "قطعة" : "piece");
  return isArabic
    ? `مرحبًا Min-So، أريد طلب ${type} «${name}»${color ? ` باللون ${color}` : ""}. السعر: ${price} ${copy.productCurrency}.`
    : `Hello Min-So, I'd like to order the "${name}" ${type}${color ? ` in ${color}` : ""}. Price: ${price} ${copy.productCurrency}.`;
}

function updateProductOrders() {
  for (const { card, product, link, price } of productOrders) {
    if (product.id === "xl-pouch") {
      link.setAttribute("aria-disabled", String(!selectedProductColor));
      if (!selectedProductColor) {
        link.removeAttribute("href");
        link.tabIndex = -1;
        continue;
      }
      link.tabIndex = 0;
    }

    const url = new URL(WHATSAPP_URL);
    url.searchParams.set("text", getProductOrderMessage(card, product, price));
    link.href = url.toString();
  }
}

function selectCategory(index, scrollToPanel) {
  let activePanel;
  productTriggers.forEach((trigger, triggerIndex) => {
    const selected = triggerIndex === index;
    trigger.setAttribute("aria-selected", String(selected));
    trigger.tabIndex = selected ? 0 : -1;
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    panel.hidden = !selected;
    if (selected) activePanel = panel;
  });
  if (scrollToPanel && matchMedia("(max-width: 51.99rem)").matches) {
    activePanel.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }
}

productTriggers.forEach((trigger, index) => {
  trigger.addEventListener("click", () => {
    if (!trigger.disabled) selectCategory(index, true);
  });
  trigger.addEventListener("keydown", (event) => {
    if (trigger.disabled) return;
    let nextIndex;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = productTriggers.length - 1;
    if (event.key === "ArrowLeft") nextIndex = (index + 1) % productTriggers.length;
    if (event.key === "ArrowRight") nextIndex = (index - 1 + productTriggers.length) % productTriggers.length;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectCategory(nextIndex, false);
    productTriggers[nextIndex].focus();
  });
});

productColorOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedProductColor = option.dataset.productColor;
    updateProductSelection();
    updateProductOrders();
  });
});

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "ar" : "en"));
if (themeButton) {
  themeButton.addEventListener("click", () => {
    themePreference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme();
    try {
      localStorage.setItem(themeStorageKey, themePreference);
    } catch {
      // Keep the selected theme for the current page.
    }
  });
  themeButton.hidden = false;
}
systemTheme.addEventListener("change", applyTheme);
applyTheme();
if (backToTop) {
  const headerObserver = new IntersectionObserver(([entry]) => {
    backToTop.hidden = entry.isIntersecting;
  });
  headerObserver.observe(document.querySelector("#page-top"));
}

function setActiveGalleryItem(index) {
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  galleryItems.forEach((item, itemIndex) => item.classList.toggle("is-active", itemIndex === activeGalleryIndex));
  galleryDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeGalleryIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function goToGalleryItem(index, behavior = "smooth") {
  const targetIndex = (index + galleryItems.length) % galleryItems.length;
  galleryViewport.scrollTo({ left: galleryItems[targetIndex].offsetLeft, behavior });
  setActiveGalleryItem(targetIndex);
}

galleryPrevious.addEventListener("click", () => goToGalleryItem(activeGalleryIndex - 1));
galleryNext.addEventListener("click", () => goToGalleryItem(activeGalleryIndex + 1));
galleryDots.forEach((dot, index) => dot.addEventListener("click", () => goToGalleryItem(index)));

galleryViewport.addEventListener("scroll", () => {
  cancelAnimationFrame(galleryScrollFrame);
  galleryScrollFrame = requestAnimationFrame(() => {
    const closestIndex = galleryItems.reduce((closest, item, index) => (
      Math.abs(item.offsetLeft - galleryViewport.scrollLeft) < Math.abs(galleryItems[closest].offsetLeft - galleryViewport.scrollLeft)
        ? index
        : closest
    ), 0);
    setActiveGalleryItem(closestIndex);
  });
}, { passive: true });

galleryViewport.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToGalleryItem(activeGalleryIndex - 1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    goToGalleryItem(activeGalleryIndex + 1);
  }
});

function updateLightbox(index, animate = true) {
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  if (animate) lightboxImage.classList.add("is-changing");
  lightboxImage.src = lightboxImages[lightboxIndex].currentSrc || lightboxImages[lightboxIndex].src;
  lightboxImage.alt = lightboxImages[lightboxIndex].alt;
  lightboxCounter.textContent = `${localizedNumber(lightboxIndex + 1)} / ${localizedNumber(lightboxImages.length)}`;
  requestAnimationFrame(() => lightboxImage.classList.remove("is-changing"));
}

function openLightbox(index, opener, images = galleryImages) {
  clearTimeout(lightboxCloseTimer);
  lightboxImages = images;
  lightbox.setAttribute("aria-label", images === galleryImages ? translations[currentLanguage].lightboxLabel : translations[currentLanguage].productViewImage);
  lightboxPrevious.hidden = images.length < 2;
  lightboxNext.hidden = images.length < 2;
  lastFocusedElement = opener;
  updateLightbox(index, false);
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  requestAnimationFrame(() => {
    lightbox.classList.add("is-open");
    lightboxClose.focus();
  });
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxCloseTimer = setTimeout(() => {
    lightbox.hidden = true;
    lastFocusedElement?.focus();
  }, 180);
}

galleryOpenButtons.forEach((button, index) => {
  button.addEventListener("click", () => openLightbox(index, button));
});
workImageButtons.forEach((button, index) => {
  button.addEventListener("click", () => openLightbox(index, button, workImages));
});
productImageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttons = [...button.closest("[data-product-panel]").querySelectorAll("[data-product-image]")].filter((item) => !item.closest("[hidden]"));
    openLightbox(buttons.indexOf(button), button, buttons.map((item) => item.querySelector("img")));
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrevious.addEventListener("click", () => updateLightbox(lightboxIndex - 1));
lightboxNext.addEventListener("click", () => updateLightbox(lightboxIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target === lightboxStage) closeLightbox();
});

lightbox.addEventListener("touchstart", (event) => {
  const touch = event.changedTouches[0];
  swipeStartX = touch.clientX;
  swipeStartY = touch.clientY;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
  const touch = event.changedTouches[0];
  const distanceX = touch.clientX - swipeStartX;
  const distanceY = touch.clientY - swipeStartY;
  if (Math.abs(distanceX) > 48 && Math.abs(distanceX) > Math.abs(distanceY)) {
    updateLightbox(distanceX < 0 ? lightboxIndex + 1 : lightboxIndex - 1);
  }
}, { passive: true });

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") updateLightbox(lightboxIndex - 1);
  if (event.key === "ArrowRight") updateLightbox(lightboxIndex + 1);
  if (event.key === "Tab") {
    const focusable = [lightboxClose, lightboxPrevious, lightboxNext].filter((control) => !control.hidden);
    const currentIndex = focusable.indexOf(document.activeElement);
    const nextIndex = event.shiftKey
      ? (currentIndex - 1 + focusable.length) % focusable.length
      : (currentIndex + 1) % focusable.length;
    event.preventDefault();
    focusable[nextIndex].focus();
  }
});

if (WHATSAPP_URL.startsWith("https://")) {
  whatsappLink.href = WHATSAPP_URL;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener noreferrer";
} else {
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(translations[currentLanguage].whatsappToast);
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.05, rootMargin: "0px 0px 15% 0px" });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
setActiveGalleryItem(0);
const updateCustomOrderControl = setupCustomOrderSlideshow();
setupAppVideoSources();
setupWorkVideo();
setLanguage(currentLanguage);
loadProductCatalog();

/* BEGIN APP VIDEO SOURCES */
// Generated by tools/build_app_ui.py for the already installed Android app.
function getAppVideoSource(path) {
  return ({
  "assets/min-so-drawstring-bag-studio.mp4": {
    "src": "assets/min-so-drawstring-bag-studio.mp4.webp",
    "type": "video/mp4"
  }
})[path] || null;
}
/* END APP VIDEO SOURCES */
