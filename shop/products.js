// 款式、價格、顏色（依供應商圖片整理）。要改價格或顏色只需改這個檔案。
export const GROUPS = [
  { id: "fleece", name: "加絨款", price: 330 },
  { id: "henley", name: "亨利領", price: 280 },
  { id: "turtle", name: "高領款", price: 250 },
];

export const PRODUCTS = [
  {
    id: "2078", group: "fleece", name: "2078 亨利大U領排扣", desc: "加絨加厚・撞色紐扣", price: 330, img: "img/2078-full.jpg",
    colors: ["黑色","白色","深花灰","綠咖色","花灰色","藏青色","南瓜色","粉色","淺藍色","奶茶杏","咖啡色"],
  },
  {
    id: "2090", group: "fleece", name: "2090 側褶U領", desc: "加絨加厚・側邊褶皺", price: 330, img: "img/2090-full.jpg",
    colors: ["黑色","白色","麻灰色","綠咖","深咖色","燕麥色","南瓜桔","奶茶色","蘋果綠","淺藍色","淺粉色","尼羅蘭","大象灰"],
  },
  {
    id: "2081", group: "fleece", name: "2081 亨利領排扣", desc: "加絨加厚・金屬扣", price: 330, img: "img/2081-full.jpg",
    colors: ["黑色","白色","深咖色","南瓜橘","奶茶色","綠咖色","燕麥色","花灰色","藏青色","尼羅藍","淺藍色","淺粉色","綠色","深花灰"],
  },
  {
    id: "9903", group: "fleece", name: "9903 兩粒扣弧擺", desc: "加絨加厚・小V兩粒扣", price: 330, img: "img/9903-full.jpg",
    colors: ["黑色","白色","深花灰","南瓜橘","果綠色","深咖色","奶茶色","大象灰","藏青色","燕麥色","軍綠色","高級灰","可可棕"],
  },
  {
    id: "530", group: "henley", name: "530 亨利領紐扣", desc: "秋季百搭瘦瘦T", price: 280, img: "img/530-full.jpg",
    colors: ["黑色","白色","深花灰","酒紅色","深咖色","花灰色","南瓜橘","苔綠色","淺粉色","高級灰","藏青色","奶茶色","綠咖色","奶杏色","卡其色","淺藍色"],
  },
  {
    id: "567", group: "turtle", name: "567 荷葉邊高領（淨面）", desc: "荷葉邊半高領", price: 250, img: "img/567-full.jpg",
    colors: ["黑色","紅色","醬紫色","深花灰","奶茶色","深咖色","淺紫色","白灰色","南瓜色","白色","藏青色","綠咖色","米杏色","淺粉色","淺藍色","花灰色","奶黃色","果綠色","高級灰"],
  },
  {
    id: "568", group: "turtle", name: "568 荷葉邊高領（波點）", desc: "荷葉邊半高領・波點", price: 250, img: "img/568-full.jpg",
    colors: ["白點點","深灰點點","花灰點點","淺藍點點","黃點點","粉點點","白灰點點","米杏點點"],
  },
];

const BASE = {
  黑色:"#1f1f1f", 白色:"#fafafa", 紅色:"#c4161c", 酒紅色:"#7a1f2b", 醬紫色:"#4a2a35",
  深花灰:"#4b4f55", 花灰色:"#9a9da2", 高級灰:"#3a3d44", 大象灰:"#6b6a68", 麻灰色:"#6f747c", 白灰色:"#d6d8da",
  奶茶色:"#d9cdb8", 深咖色:"#4a3326", 綠咖:"#4e4a2a", 綠咖色:"#4e4a2a", 淺紫色:"#d9b8d9",
  南瓜色:"#d9892b", 南瓜橘:"#d9892b", 南瓜桔:"#d9892b", 藏青色:"#1c2748", 米杏色:"#f2ead8", 奶杏色:"#f3ecd6",
  淺粉色:"#efd3d8", 淺藍色:"#bcd9ef", 奶黃色:"#f4eab8", 果綠色:"#8aa62a", 苔綠色:"#6f8a2a", 蘋果綠:"#a9c13a",
  軍綠色:"#55583d", 裸粉色:"#e6c6c1", 卡其色:"#b69a76", 燕麥色:"#cbb894", 尼羅蘭:"#1f6fb5", 尼羅藍:"#1f6fb5",
  綠色:"#a3b92f", 可可棕:"#6b4a38", 粉色:"#efc4d0", 奶茶杏:"#e6dcc6", 咖啡色:"#3f2b22",
  白點點:"#fafafa", 深灰點點:"#555a60", 花灰點點:"#9a9da2", 淺藍點點:"#bcd9ef", 黃點點:"#f4eab8",
  粉點點:"#efd3d8", 白灰點點:"#d6d8da", 米杏點點:"#f2ead8",
};

// 色票圓點（點點款加上圓點花紋）
export function swatchStyle(name) {
  const c = BASE[name] || "#ccc";
  return name.endsWith("點點")
    ? `background:radial-gradient(circle,#222 22%,transparent 24%) 0 0/6px 6px,${c}`
    : `background:${c}`;
}

export const PRICE = Object.fromEntries(PRODUCTS.map(p => [p.id, p.price]));
export const NAME = Object.fromEntries(PRODUCTS.map(p => [p.id, p.name]));
