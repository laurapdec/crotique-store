export type Product = {
  slug: string;
  name: string;
  priceNGN: number;
  description: string;
  images: string[];
  category: string;
  collection?: string;
  order: number;
};

export const WHATSAPP_NUMBER = "2348164864260";
export const USD_RATE = 1600;

export function formatPrice(priceNGN: number, currency: "NGN" | "USD") {
  if (currency === "USD") {
    const usd = priceNGN / USD_RATE;
    return `$${usd.toFixed(0)}`;
  }
  return `₦${priceNGN.toLocaleString()}`;
}

export const PRODUCTS: Product[] = [
  {
    slug: "Flora-set",
    name: "Flora Set",
    priceNGN: 480000,
    description: "Bold orange fringe crochet dress, statement energy",
    images: ["/p_C7OOo6rt-7p_(0).jpg", "/p_C7OPVc0twyu_(0).jpg"],
    category: "Dresses",
    collection: "'23",
    order: 401,
  },
  {
    slug: "r-sweater",
    name: "R-SWEATER",
    priceNGN: 560000,
    description: "Green, orange and pink, a sweater that refuses to whisper",
    images: ["/p_DDjjAOGuqjj(0).jpg", "/p_DDjjAOGuqjj(2).jpg"],
    category: "Tops",
    collection: "'24",
    order: 302,
  },
  {
    slug: "owu-oge-dress",
    name: "Owu-Oge Dress",
    priceNGN: 480000,
    description: "Red crochet fringe on leather, fearless and unforgettable",
    images: ["/p_DQM8TdiiCUv(0).jpg", "/p_DQM8TdiiCUv(1).jpg", "/p_DQM8TdiiCUv(2).jpg", "/p_DQM8TdiiCUv(3).jpg"],
    category: "Dresses",
    collection: "'24",
    order: 303,
  },
  {
    slug: "bloom-three-piece-set",
    name: "Bloom Three Piece Set",
    priceNGN: 560000,
    description: "Warm brown blazer and shorts with orange flower trim",
    images: ["/p_DQmj8jAjKki(0).jpg", "/p_DQmj8jAjKki(1).jpg", "/p_DQmj8jAjKki(2).jpg", "/p_DQmj8jAjKki(3).jpg"],
    category: "Sets",
    collection: "'24",
    order: 304,
  },
  {
    slug: "sunset-dress",
    name: "Sonita Dress",
    priceNGN: 480000,
    description: "Cream crochet maxi with a pink-to-orange ombré hem",
    images: ["/p_DAB9HcRRO9K(0).jpg", "/p_DAB9HcRRO9K(1).jpg"],
    category: "Dresses",
    collection: "'24",
    order: 305,
  },
  {
    slug: "shirt-lade-polo",
    name: "Shirt Lade Polo",
    priceNGN: 560000,
    description: "100% handcrafted with dramatic body fringe that gives it a unique appearance",
    images: ["/p_DJCEUleIiRP(0).jpg", "/p_DJCEUleIiRP(4).jpg"],
    category: "Tops",
    collection: "'24",
    order: 306,
  },
  {
    slug: "zahra-two-piece-set",
    name: "Zahra Two Piece Set",
    priceNGN: 560000,
    description: "She blooms in color, fearless and full of life. Passionate roses meet sunset warmth in every stitch.",
    images: ["/p_DQqpPiYDJNF(0).jpg", "/p_DQqpPiYDJNF(1).jpg", "/p_DQqpPiYDJNF(2).jpg", "/p_DQqpPiYDJNF(3).jpg"],
    category: "Sets",
    collection: "Hey Laugh",
    order: 107,
  },
  {
    slug: "clara-set",
    name: "Clara Set",
    priceNGN: 560000,
    description: "Fresh cropped two-piece set in baby blue",
    images: ["/p_C7OQQbptUeL_(0).jpg","/p_C7OQS-QNdw0_(0).jpg"],
    category: "Sets",
    collection: "'23",
    order: 408,
  },
  {
    slug: "green-two-piece-set",
    name: "Green Two Piece Set",
    priceNGN: 560000,
    description: "Fresh cropped sets and two-piece combos in vibrant colors",
    images: [ "/p_C7OWsx0t_Cq_(0).jpg"],
    category: "Sets",
    collection: "'23",
    order: 409,
  },
  {
    slug: "laila-set",
    name: "Laila Set",
    priceNGN: 560000,
    description: "Fresh cropped sets and two-piece combos in vibrant colors",
    images: ["/p_DNWbSRvo1_o_(0).jpg"],
    category: "Sets",
    collection: "'25",
    order: 210,
  },
  {
    slug: "lume-set",
    name: "Lumé Set",
    priceNGN: 560000,
    description: "She glows wherever she flows. Radiant, free-spirited light that doesn't wait for permission.",
    images: ["/p_DQoGkKeDNN_(0).jpg", "/p_DQoGkKeDNN_(1).jpg", "/p_DQoGkKeDNN_(2).jpg"],
    category: "Sets",
    collection: "Hey Laugh",
    order: 111,
  },
  {
    slug: "desola-dress",
    name: "Desola Dress Live",
    priceNGN: 480000,
    description: "Soft, open-stitch crochet wrap, effortless warmth",
    images: ["/p_DQi5IaJjFYK(0).jpg", "/p_DQi5IaJjFYK(1).jpg", "/p_DQi5IaJjFYK(2).jpg"],
    category: "Tops",
    collection: "'24",
    order: 312,
  },
  {
    slug: "solae-set",
    name: "Solaé Set",
    priceNGN: 560000,
    description: "She was born from light, the kind that dances on gold and whispers confidence. Sweet, grounded, and effortlessly radiant.",
    images: ["/p_DQtKvRVjASY(0).jpg", "/p_DQtKvRVjASY(1).jpg", "/p_DQtKvRVjASY(2).jpg", "/p_DQtKvRVjASY(3).jpg"],
    category: "Sets",
    collection: "Hey Laugh",
    order: 113,
  },
  {
    slug: "oge-owu-dress",
    name: "Oge-Òwù Dress",
    priceNGN: 480000,
    description: "Where fear once lived, she wove courage. Bold, reflective, transformative. Cobweb resilience meets the freedom of wind.",
    images: ["/p_DQxbFx1jFcO(0).jpg", "/p_DQxbFx1jFcO(1).jpg", "/p_DQxbFx1jFcO(2).jpg", "/p_DQxbFx1jFcO(3).jpg"],
    category: "Dresses",
    collection: "Hey Laugh",
    order: 114,
  },
  {
    slug: "zaza-shirt",
    name: "Zaza Shirt",
    priceNGN: 560000,
    description: "Bold zigzag crochet jacket, electric green statement",
    images: ["/p_DQ7V0J0jk_K(0).jpg", "/p_DQ7V0J0jk_K(3).jpg", "/p_DZBAUJkDhWd(1).jpg", "/p_DZBAUJkDhWd(2).jpg"],
    category: "Tops",
    collection: "Hey Laugh",
    order: 115,
  },
  {
    slug: "yari-jacket",
    name: "Yari Jacket",
    priceNGN: 560000,
    description: "Blue jacket, Ocean Blooms. Depth, Renewal. Calm, Creative, Nurturing. Born from a blue garden where peace meets creation and every stitch carries the rhythm of renewal.",
    images: ["/p_DQ7VBOxDl7c(1).jpg", "/p_DQ7VBOxDl7c(3).jpg", "/p_DQ7VBOxDl7c(4).jpg"],
    category: "Tops",
    collection: "Hey Laugh",
    order: 116,
  },
  {
    slug: "lade-sweatshirt",
    name: "Lade Sweatshirt",
    priceNGN: 480000,
    description: "Purple sweatshirt, Garden Threads. Growth, Harmony.",
    images: ["/p_DQ7VBOxDl7c(2).jpg", "/p_DQ7VBOxDl7c(5).jpg", "/p_DQ7VBOxDl7c(4).jpg"],
    category: "Tops",
    collection: "Hey Laugh",
    order: 117,
  },
  {
    slug: "amfani-bag",
    name: "Amfani Bag",
    priceNGN: 240000,
    description: "Handcrafted textured bags bursting with color",
    images: ["/p_DZNLkihCCWC(0).jpg", "/p_DZNLkihCCWC(1).jpg", "/p_DZNLkihCCWC(2).jpg"],
    category: "Bags",
    collection: "'24",
    order: 318,
  },
  {
    slug: "dundun-bag",
    name: "Dundun Bag",
    priceNGN: 240000,
    description: "Classic Dundun BAG perfectly crafted with hands to serve a functional aesthetic, ranging from vacation to dates and every other outing you can think of.",
    images: [ "/p_C_5atiXANoV(2).jpg", "/p_C_5atiXANoV(1).jpg"],
    category: "Bags",
    collection: "'24",
    order: 319,
  },
  {
    slug: "Abeke",
    name: "Abeke Set",
    priceNGN: 560000,
    description: "Monochrome striped crochet two-piece, graphic and bold",
    images: ["/p_DNWxIeQo006(1).jpg", "/p_DNWxIeQo006(3).jpg"],
    category: "Sets",
    collection: "'24",
    order: 320,
  },
  {
    slug: "Cynt",
    name: "Cynt Ski-Mask",
    priceNGN: 120000,
    description: "Balaclavas, berets, and sets to complete the look",
    images: ["/p_C4s7uaUt6aZ(0).jpg", "/p_C4s7uaUt6aZ(1).jpg"],
    category: "Accessories",
    collection: "'24",
    order: 321,
  },
  {
    slug: "Fila-cap",
    name: "Fila Cap",
    priceNGN: 80000,
    description: "Command the day with the exquisite Fila cap handcrafted with love",
    images: ["/p_DJi5vpboS1M(0).jpg", "/p_DJi5vpboS1M(1).jpg"],
    category: "Accessories",
    collection: "'24",
    order: 322,
  },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

export const HEY_LAUGH = {
  title: "Hey Laugh Collection",
  description: "Designs inspired by joy and laughter, each stitch holds a story",
  images: [
    "/p_DQ6mLCAjCjM(1).jpg",
    "/p_DQ6mLCAjCjM(2).jpg",
    "/p_DQ6mLCAjCjM(3).jpg",
    "/p_DQ6mLCAjCjM(4).jpg",
    "/p_DQ6mLCAjCjM(5).jpg",
    "/p_DQ6mLCAjCjM(6).jpg",
    "/p_DQ6mLCAjCjM(7).jpg",
  ],
};

export const VIDEOS = [
  "/p_DQ3fdo3gEVP_(0).mp4",
  "/p_DQtTOVAgFdu_(0).mp4",
  "/p_DSE5snZCArf_(0).mp4",
  "/p_DZDF_SQIXyN_(0).mp4",
];
