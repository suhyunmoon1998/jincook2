// Localized landing-page copy for search visibility in Korean, Chinese and Spanish.
// English lives on "/". Add a language by adding an entry here plus a route that renders it.

export type Lang = "ko" | "zh" | "es";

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

export const LANGS: Lang[] = ["ko", "zh", "es"];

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
    keywords: ["洛杉矶韩国餐厅", "洛杉矶韩餐", "嫩豆腐汤", "韩国豆腐煲", "石锅拌饭", "韩式排骨汤", "韩式炖排骨", "格伦代尔韩餐", "圣莫尼卡韩餐", "洛杉矶市中心韩餐", "Jin Cook", "진쿡"],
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
