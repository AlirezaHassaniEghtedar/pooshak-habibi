import { digits } from "./format";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  original?: number;
  image: string;
  detail: string;
  category: string;
  gender: string;
  colors: string[];
  sizes: string[];
  description: string;
  material: string;
  care: string;
  rank: number;
};

export const categories: Record<string, string> = {
  women: "زنانه",
  men: "مردانه",
  tops: "بالاتنه",
  pants: "شلوار و دامن",
  outerwear: "کت و پالتو",
  accessories: "اکسسوری",
};

const swatches = {
  شیری: "#F1EADB",
  سفید: "#FFFFFF",
  کرم: "#E7D9BF",
  بژ: "#CEB99E",
  شتری: "#B7895F",
  کاراملی: "#AF6B3C",
  عسلی: "#97512E",
  قهوه‌ای: "#593C2F",
  شکلاتی: "#423029",
  زیتونی: "#687051",
  آبی: "#85A4BE",
  سرمه‌ای: "#29364B",
  طوسی: "#8C8C88",
  مشکی: "#212120",
};

export const palette: Record<string, string> = swatches;

const standard = ["S", "M", "L", "XL"];
const oneSize = ["تک‌سایز"];
type Stock = Partial<Record<keyof typeof swatches, string[]>>;
const inventory = new Map<string, Record<string, string[]>>();

type Listing = Omit<
  Product,
  "id" | "image" | "detail" | "colors" | "sizes" | "gender" | "category"
> & {
  gender: "women" | "men";
  category: "tops" | "pants" | "outerwear" | "accessories";
  stock: Stock;
  sizes?: string[];
};

function product(
  code: number,
  { stock, sizes = standard, ...item }: Listing,
): Product {
  const id = `HB-${1000 + code}`;
  inventory.set(id, stock);
  return {
    ...item,
    id,
    image: `/images/p${code}.webp`,
    detail: `/images/detail${code}.webp`,
    colors: Object.keys(stock),
    sizes: [...sizes],
  };
}

// Newest first. Each color lists the sizes currently in stock.
export const products: Product[] = [
  product(1, {
    slug: "linen-blazer",
    name: "کت لینن زنانه",
    gender: "women",
    category: "outerwear",
    price: 2_490_000,
    original: 2_990_000,
    rank: 96,
    stock: { شیری: ["S", "M", "L"], زیتونی: ["M", "L", "XL"], مشکی: standard },
    description:
      "سرشانهٔ نرم و برش آزاد این کت، جا برای یک پیراهن نخی سبک می‌گذارد. بافت ریز لینن روی یقهٔ برگردان آن پیداست.",
    material: "۷۰٪ لینن و ۳۰٪ ویسکوز با آستر نخی در قسمت سرشانه",
    care: "برای حفظ فرم یقه و سرشانه، کت را به خشکشویی بسپارید و روی چوب‌لباسی پهن نگه دارید.",
  }),
  product(2, {
    slug: "twill-overshirt",
    name: "پیراهن رویی کتان مردانه",
    gender: "men",
    category: "outerwear",
    price: 2_180_000,
    rank: 78,
    stock: { شکلاتی: standard, بژ: ["S", "M", "XL"] },
    description:
      "کتان ضخیم و برش صاف به این پیراهن فرم می‌دهند. دکمه‌ها را باز بگذارید و آن را روی تی‌شرت بپوشید.",
    material: "کتان کج‌راه از ۱۰۰٪ پنبه",
    care: "با لباس‌های تیره و آب ۳۰ درجه بشویید. پیش از خشک شدن، یقه و سجاف را با دست صاف کنید.",
  }),
  product(3, {
    slug: "leather-handbag",
    name: "کیف دستی چرمی زنانه",
    gender: "women",
    category: "accessories",
    price: 3_450_000,
    rank: 99,
    sizes: oneSize,
    stock: { عسلی: oneSize, مشکی: oneSize, قهوه‌ای: [] },
    description:
      "دستهٔ کوتاه و بدنهٔ فرم‌دار برای حمل کیف در دست طراحی شده‌اند. جیب داخلی، کلید و کارت‌ها را جدا از تلفن همراه نگه می‌دارد.",
    material: "چرم طبیعی گاوی با آستر پارچه‌ای و یراق فلزی",
    care: "گردوغبار را با پارچهٔ نرم پاک کنید. برای نگهداری طولانی، داخل کیف را با کاغذ سفید پر کنید.",
  }),
  product(4, {
    slug: "linen-trousers",
    name: "شلوار لینن پیلی‌دار زنانه",
    gender: "women",
    category: "pants",
    price: 1_690_000,
    original: 1_990_000,
    rank: 89,
    stock: { بژ: standard, شیری: ["S", "M"], زیتونی: ["M", "L"] },
    description:
      "پیلی‌های جلو از کمر بلند شلوار باز می‌شوند و به ران‌ها فضای بیشتری می‌دهند. پاچهٔ آزاد تا روی کفش می‌افتد.",
    material: "۵۵٪ لینن و ۴۵٪ پنبه با آستر نخی جیب",
    care: "با آب سرد و دور ملایم بشویید. تا پارچه کمی نم دارد، پیلی‌ها را از پشت اتو کنید.",
  }),
  product(5, {
    slug: "linen-shirt",
    name: "پیراهن لینن مردانه",
    gender: "men",
    category: "tops",
    price: 1_570_000,
    rank: 91,
    stock: { زیتونی: ["M", "L", "XL"], سفید: standard, آبی: ["S", "L"] },
    description:
      "بافت باز لینن و فاصلهٔ آزاد پارچه از بدن، این پیراهن آستین‌بلند را برای روزهای گرم مناسب می‌کند.",
    material: "۱۰۰٪ لینن با بافت ساده",
    care: "با شویندهٔ ملایم و آب ۳۰ درجه بشویید. پیراهن را در سایه آویزان کنید و کمی نم‌دار اتو بزنید.",
  }),
  product(6, {
    slug: "long-trench",
    name: "بارانی بلند زنانه",
    gender: "women",
    category: "outerwear",
    price: 4_850_000,
    rank: 80,
    stock: { مشکی: ["S", "M", "L"], سرمه‌ای: ["M", "XL"] },
    description:
      "دامن بلند و چاک پشت این ترنچ اجازه می‌دهند راحت قدم بردارید. با بستن کمربند، گشادی کمر را تنظیم کنید.",
    material: "گاباردین با ۶۵٪ پنبه و ۳۵٪ پلی‌استر، آستر ویسکوز",
    care: "کمربند را جدا کنید و هر دو تکه را با هم به خشکشویی بسپارید. برای صاف کردن آستر از بخار ملایم استفاده کنید.",
  }),
  product(7, {
    slug: "knit-polo",
    name: "پولوشرت بافت مردانه",
    gender: "men",
    category: "tops",
    price: 1_380_000,
    rank: 87,
    stock: { شیری: standard, سرمه‌ای: ["S", "M", "L"] },
    description:
      "یقهٔ برگردان روی بافت ظریف پنبه‌ای قرار می‌گیرد. لبهٔ کشباف پایین پولوشرت، قد آن را روی کمر شلوار نگه می‌دارد.",
    material: "بافت ریز از نخ ۱۰۰٪ پنبه",
    care: "پشت‌ورو با برنامهٔ لباس ظریف بشویید. یقه را مرتب کنید و روی سطح صاف خشک کنید.",
  }),
  product(8, {
    slug: "striped-shirt",
    name: "شومیز راه‌راه زنانه",
    gender: "women",
    category: "tops",
    price: 1_290_000,
    original: 1_590_000,
    rank: 94,
    stock: { آبی: ["S", "M", "L"], طوسی: standard },
    description:
      "راه‌های باریک و عمودی روی زمینهٔ روشن پوپلین بافته شده‌اند. آستین بلند شومیز را می‌توانید تا بالای مچ برگردانید.",
    material: "پوپلین راه‌راه از ۱۰۰٪ پنبه",
    care: "با رنگ‌های روشن در آب ۳۰ درجه بشویید. سرآستین را باز بگذارید و درزها را از پشت اتو کنید.",
  }),
  product(9, {
    slug: "pleated-trousers",
    name: "شلوار پارچه‌ای پیلی‌دار مردانه",
    gender: "men",
    category: "pants",
    price: 1_940_000,
    rank: 72,
    stock: { مشکی: standard, طوسی: ["M", "L"], سرمه‌ای: ["S", "XL"] },
    description:
      "پیلی‌های جلو به بالای شلوار کمی آزادی می‌دهند. خط اتو از پایین پیلی تا لبهٔ پاچهٔ راسته ادامه دارد.",
    material: "فاستونی سبک از ۴۰٪ پشم، ۵۸٪ پلی‌استر و ۲٪ الاستین",
    care: "برای نگهداری خط اتو، شلوار را از روی همان خط تا بزنید. شست‌وشو را به خشکشویی بسپارید.",
  }),
  product(10, {
    slug: "silk-headscarf",
    name: "روسری ابریشمی زنانه",
    gender: "women",
    category: "accessories",
    price: 1_240_000,
    rank: 73,
    sizes: oneSize,
    stock: { کاراملی: oneSize, کرم: oneSize },
    description:
      "این روسری مربعی با ضلع ۹۰ سانتی‌متر، لبه‌ای باریک و دوخته‌شده دارد. سطح ساتن هنگام تا زدن نور را با شدت‌های مختلف بازمی‌تاباند.",
    material: "ساتن از ۱۰۰٪ ابریشم طبیعی",
    care: "با دست، آب خنک و شویندهٔ مخصوص ابریشم بشویید. بدون چلاندن، رطوبت را با حوله بگیرید.",
  }),
  product(11, {
    slug: "cotton-t-shirt",
    name: "تی‌شرت نخی مردانه",
    gender: "men",
    category: "tops",
    price: 690_000,
    original: 890_000,
    rank: 98,
    stock: { سرمه‌ای: standard, مشکی: ["S", "M", "XL"], سفید: standard },
    description:
      "یقهٔ گرد کشباف به گردن نزدیک می‌نشیند و آستین‌ها تا میانهٔ بازو می‌رسند. تن‌خور راسته برای پوشیدن زیر پیراهن هم مناسب است.",
    material: "پارچهٔ یک‌رو از نخ ۱۰۰٪ پنبهٔ شانه‌شده",
    care: "با رنگ‌های مشابه در آب ۳۰ درجه بشویید و در سایه خشک کنید. هنگام آویزان کردن، یقه را نکشید.",
  }),
  product(12, {
    slug: "utility-jacket",
    name: "کت کوتاه کتان زنانه",
    gender: "women",
    category: "outerwear",
    price: 2_350_000,
    rank: 68,
    stock: { زیتونی: ["S", "M", "L"], بژ: ["M", "L", "XL"] },
    description:
      "قد کوتاه کت با شلوار فاق‌بلند هماهنگ می‌شود. پارچهٔ کتان، خط صاف پایین کت را هنگام حرکت حفظ می‌کند.",
    material: "۹۸٪ پنبهٔ کج‌راه و ۲٪ الاستین",
    care: "پیش از شست‌وشو جیب‌ها را خالی کنید. با آب سرد بشویید و دور از آفتاب مستقیم خشک کنید.",
  }),
  product(13, {
    slug: "wool-overcoat",
    name: "پالتوی پشمی مردانه",
    gender: "men",
    category: "outerwear",
    price: 5_980_000,
    rank: 84,
    stock: { شتری: ["M", "L", "XL"], مشکی: ["S", "L", "XL"] },
    description:
      "یقهٔ انگلیسی پهن و قد بلند، خطوط اصلی این پالتو را می‌سازند. در قسمت بازو برای پوشیدن روی پلیور جا دارد.",
    material: "ماهوت با ۷۵٪ پشم و ۲۵٪ پلی‌آمید، آستر ویسکوز",
    care: "پرزها را با برس مخصوص پشم در یک جهت بگیرید. برای شست‌وشوی کامل از خشکشویی استفاده کنید.",
  }),
  product(14, {
    slug: "tailored-blazer",
    name: "کت رسمی زنانه",
    gender: "women",
    category: "outerwear",
    price: 3_270_000,
    rank: 90,
    stock: { مشکی: standard, طوسی: ["M", "L"] },
    description:
      "برش‌های عمودی در دو طرف کت، کمر را کمی جمع می‌کنند. آستر صاف کمک می‌کند کت به‌راحتی روی شومیز قرار بگیرد.",
    material: "کرپ با ۶۴٪ پلی‌استر، ۳۳٪ ویسکوز و ۳٪ الاستین، آستر کامل",
    care: "برای حفظ فرم کت از خشکشویی استفاده کنید. روی پارچهٔ تیره مستقیم اتو نکشید تا برق نیفتد.",
  }),
  product(15, {
    slug: "leather-belt",
    name: "کمربند چرمی مردانه",
    gender: "men",
    category: "accessories",
    price: 980_000,
    rank: 77,
    stock: { قهوه‌ای: standard, مشکی: ["M", "L", "XL"] },
    description:
      "بند چرمی با عرض ۳ سانتی‌متر از پل بیشتر شلوارهای پارچه‌ای و جین می‌گذرد. سگک فلزی با زبانهٔ تکی بسته می‌شود.",
    material: "چرم طبیعی گاوی با سگک فلزی مات",
    care: "با دستمال کمی نم‌دار تمیز کنید و بلافاصله خشک کنید. کمربند را آزاد حلقه کنید تا چرم تا نخورد.",
  }),
  product(16, {
    slug: "straight-jeans",
    name: "شلوار جین راسته مردانه",
    gender: "men",
    category: "pants",
    price: 2_120_000,
    original: 2_650_000,
    rank: 92,
    stock: { آبی: ["S", "M", "XL"], مشکی: standard },
    description:
      "این جین فاق متوسط دارد و عرض پاچه از زانو به پایین ثابت می‌ماند. کمی کشسانی پارچه، نشستن و حرکت را راحت‌تر می‌کند.",
    material: "دنیم با ۹۹٪ پنبه و ۱٪ الاستین",
    care: "برای حفظ رنگ جین، زیپ را ببندید و شلوار را پشت‌ورو با آب سرد بشویید. بار اول جداگانه بشویید.",
  }),
  product(17, {
    slug: "cable-sweater",
    name: "پلیور بافت پیچ زنانه",
    gender: "women",
    category: "tops",
    price: 1_870_000,
    rank: 75,
    stock: { شکلاتی: ["S", "M", "L"], کرم: ["M", "L", "XL"] },
    description:
      "پیچ‌های برجستهٔ بافت روی تنه قرار گرفته‌اند. کشباف پهن دور مچ، آستین‌های آزاد را جمع می‌کند.",
    material: "نخ ترکیبی از ۵۰٪ پشم، ۳۰٪ پنبه و ۲۰٪ پلی‌آمید",
    care: "با دست و آب سرد بشویید. پلیور را روی حوله به شکل اولیه برگردانید و در همان حالت خشک کنید.",
  }),
  product(18, {
    slug: "bomber-jacket",
    name: "کاپشن بامبر مردانه",
    gender: "men",
    category: "outerwear",
    price: 2_890_000,
    rank: 85,
    stock: { بژ: standard, زیتونی: ["L", "XL"] },
    description:
      "این کاپشن سبک تا روی کمر می‌رسد. لبهٔ کشباف پایین تنه و سرآستین‌ها به فرم گرد بامبر حجم می‌دهند.",
    material: "رویهٔ مات از ۶۰٪ پنبه و ۴۰٪ نایلون، آستر پلی‌استر",
    care: "زیپ را کامل ببندید و کاپشن را با برنامهٔ ملایم بشویید. برای محافظت از کشباف، از خشک‌کن داغ استفاده نکنید.",
  }),
  product(19, {
    slug: "classic-trench",
    name: "ترنچ‌کت کمربنددار زنانه",
    gender: "women",
    category: "outerwear",
    price: 4_190_000,
    original: 4_990_000,
    rank: 95,
    stock: { بژ: ["S", "M", "L"], شتری: ["S", "L", "XL"] },
    description:
      "یقهٔ باز و کمربند هم‌جنس بدنه از جزئیات این بارانی هستند. برای پوشیدن با جلوی باز، کمربند را پشت کمر گره بزنید.",
    material: "گاباردین پنبه‌ای با ۳۰٪ پلی‌استر و آستر نخی",
    care: "لکه‌های سطحی را با پارچهٔ مرطوب بردارید. برای شست‌وشوی کامل، بارانی و کمربند را به خشکشویی بدهید.",
  }),
  product(20, {
    slug: "poplin-shirt",
    name: "پیراهن پوپلین مردانه",
    gender: "men",
    category: "tops",
    price: 1_490_000,
    rank: 83,
    stock: { سفید: standard, آبی: ["S", "M", "L"] },
    description:
      "بافت متراکم پوپلین، سطح صاف پیراهن را زیر کت حفظ می‌کند. قد پیراهن برای قرار گرفتن داخل شلوار در نظر گرفته شده است.",
    material: "پوپلین از ۱۰۰٪ پنبه با یقه و سرآستین لایی‌دار",
    care: "دکمه‌های یقه و سرآستین را باز کنید. پیراهن را با رنگ‌های روشن بشویید و وقتی کمی نم دارد اتو کنید.",
  }),
  product(21, {
    slug: "leather-tote",
    name: "کیف توت چرمی زنانه",
    gender: "women",
    category: "accessories",
    price: 3_780_000,
    rank: 88,
    sizes: oneSize,
    stock: { مشکی: oneSize, عسلی: oneSize },
    description:
      "دسته‌های بلند برای حمل روی شانه طراحی شده‌اند. دهانهٔ باز و فضای یکپارچهٔ این کیف جای کافی برای دفتر و وسایل روزانه دارد.",
    material: "چرم طبیعی با آستر کتان و جیب داخلی زیپ‌دار",
    care: "با دستمال خشک تمیز کنید. هنگام نگهداری، کیف را خالی روی کف آن بگذارید تا دسته‌ها کشیده نشوند.",
  }),
  product(22, {
    slug: "pleated-midi-skirt",
    name: "دامن میدی پلیسه زنانه",
    gender: "women",
    category: "pants",
    price: 1_760_000,
    rank: 71,
    stock: { مشکی: standard, شکلاتی: ["S", "M", "XL"] },
    description:
      "پلیسه‌های باریک از زیر کمر شروع می‌شوند و با هر قدم باز می‌شوند. لبهٔ دامن تا میانهٔ ساق می‌رسد.",
    material: "کرپ پلیسه از ۱۰۰٪ پلی‌استر با آستر سبک",
    care: "با دست و آب سرد بشویید و از کمر آویزان کنید. برای حفظ چین‌ها اتو را مستقیم روی پلیسه‌ها نگذارید.",
  }),
  product(23, {
    slug: "knit-cardigan",
    name: "ژاکت بافت مردانه",
    gender: "men",
    category: "tops",
    price: 2_240_000,
    rank: 82,
    stock: { قهوه‌ای: ["M", "L", "XL"], طوسی: standard },
    description:
      "جلوی دکمه‌دار ژاکت را می‌توانید روی تی‌شرت یا پیراهن یقه‌دار باز بگذارید. بافت کشی مچ تا روی دست می‌نشیند.",
    material: "۶۰٪ پنبه و ۴۰٪ پشم مرینو",
    care: "دکمه‌ها را ببندید و با برنامهٔ مخصوص پشم بشویید. ژاکت را روی سطح صاف خشک کنید و تاخورده در کمد بگذارید.",
  }),
  product(24, {
    slug: "cashmere-scarf",
    name: "شال کشمیر زنانه",
    gender: "women",
    category: "accessories",
    price: 2_790_000,
    rank: 65,
    sizes: oneSize,
    stock: { کرم: [], شتری: [] },
    description:
      "این شال نرم ۱۸۰ سانتی‌متر طول دارد. می‌توانید آن را دو بار دور گردن بپیچید یا باز روی شانه‌ها بیندازید.",
    material: "۳۰٪ کشمیر و ۷۰٪ پشم مرینو",
    care: "با آب سرد و شویندهٔ مخصوص پشم به‌آرامی بشویید. بدون کشیدن دو سر شال، آن را روی حولهٔ تمیز پهن کنید.",
  }),
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function available(p: Product, color: string, size: string): boolean {
  return (
    p.colors.includes(color) &&
    p.sizes.includes(size) &&
    inventory.get(p.id)?.[color]?.includes(size) === true
  );
}

export function matchesCategory(p: Product, key: string): boolean {
  return !key || key === "all" || p.gender === key || p.category === key;
}

export function normalize(s: string): string {
  return digits(s.normalize("NFKC"))
    .toLowerCase()
    .replace(/[ىي]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ةۀ]/g, "ه")
    .replace(/[\u0640\u064B-\u065F\u0670\u200E\u200F]/g, "")
    .replace(/[\s\u200C\u200D_-]+/g, " ")
    .trim();
}

function matchesQuery(p: Product, query: string): boolean {
  const fields = [
    p.name,
    p.slug,
    p.id,
    categories[p.gender],
    p.material,
    ...p.colors,
  ];
  // Also accept words typed without a half space, such as تیشرت.
  const compact = fields.map((value) => normalize(value).replaceAll(" ", ""));
  return query
    .split(" ")
    .every((term) => compact.some((field) => field.includes(term)));
}

function priceLimit(value: string | null, fallback: number): number {
  const amount = digits(value ?? "").replace(/[\s,٬،]/g, "");
  return /^\d+$/.test(amount) ? Number(amount) : fallback;
}

export function filterProducts(
  params: URLSearchParams,
  source: Product[] = products,
): Product[] {
  const query = normalize(params.get("q") ?? "");
  const category = params.get("category") ?? "";
  const gender = params.get("gender");
  const color = params.get("color");
  const size = params.get("size");
  const stock = params.get("stock") === "1";
  const min = priceLimit(params.get("min"), 0);
  const max = priceLimit(params.get("max"), Infinity);

  const result = source.filter((p) => {
    if (p.price < min || p.price > max || !matchesCategory(p, category))
      return false;
    if (gender && gender !== p.gender) return false;
    if (query && !matchesQuery(p, query)) return false;
    return p.colors.some(
      (c) =>
        (!color || color === c) &&
        p.sizes.some(
          (s) => (!size || size === s) && (!stock || available(p, c, s)),
        ),
    );
  });

  switch (params.get("sort")) {
    case "low":
      return result.sort((a, b) => a.price - b.price);
    case "high":
      return result.sort((a, b) => b.price - a.price);
    case "popular":
      return result.sort((a, b) => b.rank - a.rank);
    case "new":
    default:
      return result;
  }
}
