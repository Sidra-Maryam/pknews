export type Lang = "en" | "ur";

export const categories = [
  { slug: "world", en: "World", ur: "دنیا" },
  { slug: "pakistan", en: "Pakistan", ur: "پاکستان" },
  { slug: "business", en: "Business", ur: "کاروبار" },
  { slug: "technology", en: "Technology", ur: "ٹیکنالوجی" },
  { slug: "sports", en: "Sports", ur: "کھیل" },
  { slug: "health", en: "Health", ur: "صحت" },
];

export const categoryLabel = (slug: string, lang: Lang) => {
  const c = categories.find((x) => x.slug === slug);
  return c ? c[lang] : slug.charAt(0).toUpperCase() + slug.slice(1);
};

export const withLang = (lang: Lang, path: string) =>
  lang === "ur" ? `/ur${path === "/" ? "" : path}` : path;

export const text = {
  en: {
    siteName: "PKNews",
    search: "Search",
    go: "Go",
    switchLabel: "اردو",
    moreNews: "More news",
    noArticles: "No articles published yet.",
    noCategoryArticles: "No articles in this category yet.",
    resultsFor: (q: string) => `Results for "${q}"`,
    found: (n: number) => `${n} ${n === 1 ? "article" : "articles"} found`,
    searchPrompt: "Type something in the search box to find articles.",
    noResults: "No articles matched your search.",
    notFound: "Article not found.",
    backHome: "Back to Home",
    by: "By",
    related: "Related articles",
    news: "News",
    justNow: "Just now",
    minsAgo: (n: number) => `${n} ${n === 1 ? "min" : "mins"} ago`,
    hrsAgo: (n: number) => `${n} ${n === 1 ? "hr" : "hrs"} ago`,
    daysAgo: (n: number) => `${n} ${n === 1 ? "day" : "days"} ago`,
    footerTagline: "Delivering accurate and timely news from Pakistan and around the world.",
    footerCategories: "Categories",
    footerCompany: "Company",
    footerLinks: ["About", "Contact", "Privacy Policy"],
    copyright: "2026 PKNews. All rights reserved.",
  },
  ur: {
    siteName: "پی کے نیوز",
    search: "تلاش",
    go: "جائیں",
    switchLabel: "English",
    moreNews: "مزید خبریں",
    noArticles: "ابھی کوئی خبر شائع نہیں ہوئی۔",
    noCategoryArticles: "اس زمرے میں ابھی کوئی خبر نہیں۔",
    resultsFor: (q: string) => `"${q}" کے نتائج`,
    found: (n: number) => `${n} خبریں ملیں`,
    searchPrompt: "خبریں تلاش کرنے کے لیے سرچ باکس میں کچھ لکھیں۔",
    noResults: "آپ کی تلاش سے کوئی خبر نہیں ملی۔",
    notFound: "خبر نہیں ملی۔",
    backHome: "ہوم پیج پر واپس جائیں",
    by: "از",
    related: "متعلقہ خبریں",
    news: "خبریں",
    justNow: "ابھی",
    minsAgo: (n: number) => `${n} منٹ پہلے`,
    hrsAgo: (n: number) => `${n} گھنٹے پہلے`,
    daysAgo: (n: number) => `${n} دن پہلے`,
    footerTagline: "پاکستان اور دنیا بھر سے درست اور بروقت خبریں۔",
    footerCategories: "زمرے",
    footerCompany: "ادارہ",
    footerLinks: ["ہمارے بارے میں", "رابطہ", "پرائیویسی پالیسی"],
    copyright: "2026 پی کے نیوز۔ جملہ حقوق محفوظ ہیں۔",
  },
};