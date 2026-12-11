// Localized landing-page copy for search visibility in Korean, Chinese and Spanish.
// English lives on "/". Add a language by adding an entry here plus a route that renders it.

export type Lang = "ko" | "zh" | "zh-tw" | "es";

export interface Dish { name: string; ko?: string; desc: string }

export interface LangContent {
  /** BCP 47 tag for html lang / hreflang / og:locale */
  tag: string;
  ogLocale: string;
  /** Native name for the language switcher */
  label: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  intro: string;
  dishesTitle: string;
  dishes: Dish[];
  orderTitle: string;
  orderText: string;
  pickup: string;
  delivery: string;
  locationsTitle: string;
  directions: string;
  call: string;
  hoursLabels: Record<string, string>;
  closed: string;
  englishSite: string;
}

export const LANGS: Lang[] = ["ko", "zh", "zh-tw", "es"];

export const content: Record<Lang, LangContent> = {
  ko: {
    tag: "ko",
    ogLocale: "ko_KR",
    label: "한국어",
    title: "진쿡 | LA 한식당 – 글렌데일, 산타모니카, 다운타운 LA 순두부·갈비탕·돼지국밥",
    description:
      "LA 한식 맛집 진쿡(Jin Cook). 글렌데일, 산타모니카, 다운타운 LA 세 곳. 순두부찌개, 갈비탕, 돼지국밥, 돌솥비빔밥, 갈비찜, 돈까스. 온라인 픽업·배달 주문.",
    keywords: ["LA 한식당", "LA 한식", "LA 순두부", "글렌데일 한식당", "산타모니카 한식당", "다운타운 LA 한식", "LA 갈비탕", "LA 돼지국밥", "LA 돌솥비빔밥", "LA 갈비찜", "진쿡", "한국 식당 로스앤젤레스"],
    h1: "LA 한식 맛집, 진쿡",
    intro:
      "진쿡은 글렌데일, 산타모니카, 다운타운 LA에서 정성껏 끓인 한식을 내는 한식당입니다. 보글보글 순두부찌개, 진한 갈비탕, 든든한 돼지국밥, 지글지글 돌솥비빔밥과 푹 졸인 갈비찜까지 온라인으로 픽업·배달 주문하세요.",
    dishesTitle: "대표 메뉴",
    dishes: [
      { name: "순두부찌개", desc: "얼큰하고 부드러운 순두부 찌개" },
      { name: "갈비탕", desc: "오래 끓인 맑고 진한 소갈비 국물" },
      { name: "돼지국밥", desc: "뽀얀 국물에 수육과 부추, 소면" },
      { name: "돌솥비빔밥", desc: "뜨거운 돌솥에 바삭한 누룽지까지" },
      { name: "갈비찜", desc: "야채와 떡을 넣고 푹 졸인 갈비찜" },
      { name: "커리 돈까스", desc: "돌솥에 담아 내는 카레 돈까스" },
    ],
    orderTitle: "온라인 주문",
    orderText: "토스트(Toast)로 픽업 주문하거나 도어대시(DoorDash)로 배달 주문하세요.",
    pickup: "픽업 주문",
    delivery: "배달 주문",
    locationsTitle: "매장 위치 · 영업시간",
    directions: "길찾기",
    call: "전화",
    hoursLabels: { "Mon–Thu": "월–목", "Fri–Sat": "금–토", Sun: "일" },
    closed: "휴무",
    englishSite: "English site",
  },
  zh: {
    tag: "zh-Hans",
    ogLocale: "zh_CN",
    label: "中文",
    title: "Jin Cook 韩国餐厅 | 洛杉矶 格伦代尔、圣莫尼卡、市中心 嫩豆腐汤·排骨汤·石锅拌饭",
    description:
      "洛杉矶正宗韩国餐厅 Jin Cook(진쿡),三家分店:格伦代尔、圣莫尼卡、洛杉矶市中心。嫩豆腐汤、排骨汤、猪肉汤饭、石锅拌饭、炖排骨、咖喱炸猪排。在线订餐,自取或外送。",
    keywords: ["洛杉矶韩国餐厅","洛杉矶韩餐","洛杉矶韩国料理","洛杉矶好吃的韩国菜","洛杉矶嫩豆腐","嫩豆腐汤","韩国豆腐煲","豆腐锅","石锅拌饭","韩式排骨汤","韩式牛排骨汤","韩式炖排骨","韩式猪肉汤饭","韩式炸猪排","咖喱炸猪排","格伦代尔韩餐","圣莫尼卡韩餐","洛杉矶市中心韩餐","洛杉矶外卖韩餐","Jin Cook","진쿡"],
    h1: "洛杉矶韩国餐厅 Jin Cook",
    intro:
      "Jin Cook 在格伦代尔、圣莫尼卡和洛杉矶市中心三地,用心烹制正宗韩国料理:热腾腾的嫩豆腐汤、浓郁的排骨汤、猪肉汤饭、滋滋作响的石锅拌饭,以及慢火炖煮的韩式炖排骨。欢迎在线订餐,到店自取或外送到家。",
    dishesTitle: "招牌菜",
    dishes: [
      { name: "嫩豆腐汤", ko: "순두부찌개", desc: "香辣滑嫩的韩式嫩豆腐汤" },
      { name: "排骨汤", ko: "갈비탕", desc: "慢火熬制的清澈浓郁牛排骨汤" },
      { name: "猪肉汤饭", ko: "돼지국밥", desc: "奶白猪骨汤配猪肉片、韭菜和面条" },
      { name: "石锅拌饭", ko: "돌솥비빔밥", desc: "滚烫石锅,锅巴香脆" },
      { name: "韩式炖排骨", ko: "갈비찜", desc: "配蔬菜和年糕慢炖而成" },
      { name: "咖喱炸猪排", ko: "커리 돈까스", desc: "石锅盛装的咖喱炸猪排" },
    ],
    orderTitle: "在线订餐",
    orderText: "通过 Toast 在线下单自取,或通过 DoorDash 外送。",
    pickup: "到店自取",
    delivery: "外送",
    locationsTitle: "分店地址与营业时间",
    directions: "导航",
    call: "电话",
    hoursLabels: { "Mon–Thu": "周一至周四", "Fri–Sat": "周五至周六", Sun: "周日" },
    closed: "休息",
    englishSite: "English site",
  },
  "zh-tw": {
    tag: "zh-Hant",
    ogLocale: "zh_TW",
    label: "繁體中文",
    title: "Jin Cook 韓國餐廳 | 洛杉磯 格倫代爾、聖塔莫尼卡、市中心 嫩豆腐湯·排骨湯·石鍋拌飯",
    description:
      "洛杉磯道地韓國餐廳 Jin Cook(진쿡),三家分店:格倫代爾、聖塔莫尼卡、洛杉磯市中心。嫩豆腐湯、排骨湯、豬肉湯飯、石鍋拌飯、燉排骨、咖哩炸豬排。線上訂餐,自取或外送。",
    keywords: ["洛杉磯韓國餐廳","洛杉磯韓式料理","洛杉磯韓國菜","洛杉磯嫩豆腐","嫩豆腐湯","韓國豆腐煲","豆腐鍋","石鍋拌飯","韓式排骨湯","韓式燉排骨","韓式豬肉湯飯","韓式炸豬排","咖哩炸豬排","格倫代爾韓國餐廳","聖塔莫尼卡韓國餐廳","洛杉磯市中心韓國餐廳","洛杉磯外送韓餐","Jin Cook","진쿡"],
    h1: "洛杉磯韓國餐廳 Jin Cook",
    intro:
      "Jin Cook 在格倫代爾、聖塔莫尼卡和洛杉磯市中心三地,用心烹調道地韓國料理:熱騰騰的嫩豆腐湯、濃郁的排骨湯、豬肉湯飯、滋滋作響的石鍋拌飯,以及慢火燉煮的韓式燉排骨。歡迎線上訂餐,到店自取或外送到家。",
    dishesTitle: "招牌菜",
    dishes: [
      { name: "嫩豆腐湯", ko: "순두부찌개", desc: "香辣滑嫩的韓式嫩豆腐湯" },
      { name: "排骨湯", ko: "갈비탕", desc: "慢火熬製的清澈濃郁牛排骨湯" },
      { name: "豬肉湯飯", ko: "돼지국밥", desc: "奶白豬骨湯配豬肉片、韭菜和麵條" },
      { name: "石鍋拌飯", ko: "돌솥비빔밥", desc: "滾燙石鍋,鍋巴香脆" },
      { name: "韓式燉排骨", ko: "갈비찜", desc: "搭配蔬菜和年糕慢燉而成" },
      { name: "咖哩炸豬排", ko: "커리 돈까스", desc: "石鍋盛裝的咖哩炸豬排" },
    ],
    orderTitle: "線上訂餐",
    orderText: "透過 Toast 線上下單自取,或透過 DoorDash 外送。",
    pickup: "到店自取",
    delivery: "外送",
    locationsTitle: "分店地址與營業時間",
    directions: "導航",
    call: "電話",
    hoursLabels: { "Mon–Thu": "週一至週四", "Fri–Sat": "週五至週六", Sun: "週日" },
    closed: "休息",
    englishSite: "English site",
  },
  es: {
    tag: "es",
    ogLocale: "es_US",
    label: "Español",
    title: "Jin Cook | Restaurante coreano en Glendale, Santa Monica y Downtown LA",
    description:
      "Restaurante de comida coreana en Los Ángeles con tres sucursales: Glendale, Santa Monica y Downtown LA. Sundubu (sopa de tofu suave), galbitang, bibimbap en piedra caliente, costillas estofadas y katsu. Pide para recoger o a domicilio.",
    keywords: ["restaurante coreano Los Ángeles", "comida coreana Los Ángeles", "sundubu", "sopa de tofu coreana", "bibimbap", "galbitang", "costillas coreanas", "restaurante coreano Glendale", "restaurante coreano Santa Monica", "restaurante coreano Downtown LA", "Jin Cook"],
    h1: "Restaurante coreano en Los Ángeles",
    intro:
      "Jin Cook sirve comida coreana casera en Glendale, Santa Monica y Downtown LA: sopa de tofu suave (sundubu), sopa de costilla de res (galbitang), sopa de cerdo (dwaeji gukbap), bibimbap en piedra caliente y costillas estofadas a fuego lento. Pide en línea para recoger o a domicilio.",
    dishesTitle: "Platos favoritos",
    dishes: [
      { name: "Sundubu jjigae", ko: "순두부찌개", desc: "Sopa picante de tofu suave" },
      { name: "Galbitang", ko: "갈비탕", desc: "Caldo claro y profundo de costilla de res" },
      { name: "Dwaeji gukbap", ko: "돼지국밥", desc: "Sopa de cerdo con cebollín y fideos" },
      { name: "Bibimbap en piedra caliente", ko: "돌솥비빔밥", desc: "Arroz crujiente en olla de piedra" },
      { name: "Galbi jjim", ko: "갈비찜", desc: "Costilla estofada con verduras y pastel de arroz" },
      { name: "Curry katsu", ko: "커리 돈까스", desc: "Chuleta empanizada con curry en piedra caliente" },
    ],
    orderTitle: "Pide en línea",
    orderText: "Pide para recoger con Toast o a domicilio con DoorDash.",
    pickup: "Recoger",
    delivery: "A domicilio",
    locationsTitle: "Ubicaciones y horarios",
    directions: "Cómo llegar",
    call: "Llamar",
    hoursLabels: { "Mon–Thu": "Lun–Jue", "Fri–Sat": "Vie–Sáb", Sun: "Dom" },
    closed: "Cerrado",
    englishSite: "English site",
  },
};

/** Dish photos with a description in each language (index = position in `dishes`). Same order in every language. */
export interface DishImage { src: string; alt: string }
const WIX = "https://static.wixstatic.com/media/";
export const dishImages: Record<Lang, Record<number, DishImage>> = {
  ko: {
    2: { src: `${WIX}8b8c8d_05d5059cf7264c9aac3ac6dfa760f27a~mv2.jpg`, alt: "뽀얀 국물에 수육과 부추, 소면이 담긴 돼지국밥 한 그릇" },
    3: { src: "/photos/food-6.jpg", alt: "검은 돌솥에 담긴 돌솥비빔밥과 불고기, 계란프라이" },
    4: { src: `${WIX}8b8c8d_ac93f76553b840fc98ead9c5c2ef17f4~mv2.jpg`, alt: "당근, 무, 떡을 넣어 윤기 나게 졸인 갈비찜" },
    5: { src: "/photos/food-5.jpg", alt: "돌솥에 밥과 함께 담긴 카레 돈까스, 초록 고추를 올림" },
  },
  zh: {
    2: { src: `${WIX}8b8c8d_05d5059cf7264c9aac3ac6dfa760f27a~mv2.jpg`, alt: "一碗奶白汤底的猪肉汤饭,配猪肉片、韭菜和面条" },
    3: { src: "/photos/food-6.jpg", alt: "黑色石锅中的石锅拌饭,配烤牛肉和煎蛋" },
    4: { src: `${WIX}8b8c8d_ac93f76553b840fc98ead9c5c2ef17f4~mv2.jpg`, alt: "配胡萝卜、白萝卜和年糕的酱汁炖排骨" },
    5: { src: "/photos/food-5.jpg", alt: "石锅中的咖喱炸猪排配米饭,上面放有一根青辣椒" },
  },
  "zh-tw": {
    2: { src: `${WIX}8b8c8d_05d5059cf7264c9aac3ac6dfa760f27a~mv2.jpg`, alt: "一碗奶白湯底的豬肉湯飯,配豬肉片、韭菜和麵條" },
    3: { src: "/photos/food-6.jpg", alt: "黑色石鍋中的石鍋拌飯,配烤牛肉和煎蛋" },
    4: { src: `${WIX}8b8c8d_ac93f76553b840fc98ead9c5c2ef17f4~mv2.jpg`, alt: "配紅蘿蔔、白蘿蔔和年糕的醬汁燉排骨" },
    5: { src: "/photos/food-5.jpg", alt: "石鍋中的咖哩炸豬排配米飯,上面放有一根青辣椒" },
  },
  es: {
    2: { src: `${WIX}8b8c8d_05d5059cf7264c9aac3ac6dfa760f27a~mv2.jpg`, alt: "Un tazón de sopa de cerdo con caldo blanco, rebanadas de cerdo, cebollín y fideos" },
    3: { src: "/photos/food-6.jpg", alt: "Bibimbap en una olla de piedra negra con bulgogi y huevo frito" },
    4: { src: `${WIX}8b8c8d_ac93f76553b840fc98ead9c5c2ef17f4~mv2.jpg`, alt: "Costilla estofada brillante con zanahoria, rábano y pastel de arroz" },
    5: { src: "/photos/food-5.jpg", alt: "Chuleta de cerdo empanizada con curry y arroz en una olla de piedra, con un chile verde encima" },
  },
};

/** Extra photo gallery for the localized pages: shared files, per-language heading and alt text. */
export const galleryTitle: Record<Lang, string> = {
  ko: "사진으로 보는 진쿡",
  zh: "图片中的 Jin Cook",
  "zh-tw": "圖片中的 Jin Cook",
  es: "Jin Cook en fotos",
};
export const gallery: { src: string; alt: Record<Lang, string> }[] = [
  {
    src: "/photos/dumplings.jpg",
    alt: {
      ko: "대나무 찜기에 담긴 찐만두와 간장 소스 한 컵",
      zh: "竹蒸笼里的蒸饺,中间放着一小杯酱油蘸料",
      "zh-tw": "竹蒸籠裡的蒸餃,中間放著一小杯醬油沾醬",
      es: "Dumplings al vapor en una vaporera de bambú con un vasito de salsa de soja",
    },
  },
  {
    src: "/photos/food-4.jpg",
    alt: {
      ko: "밥과 여러 가지 반찬이 함께 나오는 돈까스 한 상",
      zh: "炸猪排配米饭和多样韩式小菜",
      "zh-tw": "炸豬排配白飯和多樣韓式小菜",
      es: "Chuleta de cerdo empanizada con arroz y varios acompañamientos coreanos",
    },
  },
  {
    src: "/photos/food-2.jpg",
    alt: {
      ko: "검은 돌솥에서 숟가락으로 비비고 있는 비빔밥, 나물과 밥이 섞여 있음",
      zh: "黑色石锅中正用勺子搅拌的拌饭,蔬菜和米饭已混合",
      "zh-tw": "黑色石鍋中正用湯匙攪拌的拌飯,蔬菜和白飯已混合",
      es: "Bibimbap en una olla de piedra negra mezclándose con una cuchara, con verduras y arroz",
    },
  },
  {
    src: "/photos/exterior.jpg",
    alt: {
      ko: "갈색 차양에 진쿡 간판이 달린 가게 입구와 나무 문, 영업시간 표지판",
      zh: "带有 Jin Cook 标志的棕色遮阳篷、木门和营业时间招牌的店门口",
      "zh-tw": "帶有 Jin Cook 標誌的棕色遮陽篷、木門和營業時間招牌的店門口",
      es: "Entrada del restaurante con toldo marrón de Jin Cook, puerta de madera y cartel de horario",
    },
  },
  {
    src: "/photos/food-1.jpg",
    alt: {
      ko: "밤에 불이 켜진 진쿡 간판과 유리문이 있는 매장 외관",
      zh: "夜晚亮着 Jin Cook 招牌、带玻璃门的店面外观",
      "zh-tw": "夜晚亮著 Jin Cook 招牌、帶玻璃門的店面外觀",
      es: "Fachada del restaurante de noche, con el letrero iluminado de Jin Cook y puerta de cristal",
    },
  },
];
