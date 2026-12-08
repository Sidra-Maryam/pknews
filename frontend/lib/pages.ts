import { Lang } from "./i18n";

// Replace with your real contact email
export const CONTACT_EMAIL = "your-email@example.com";

export type PageKey = "about" | "contact" | "privacy";

export type PageContent = {
  title: string;
  updated?: string;
  intro?: string;
  sections: { heading: string; body: string[] }[];
  emailLabel?: string;
};

export const pages: Record<Lang, Record<PageKey, PageContent>> = {
  en: {
    about: {
      title: "About PKNews",
      sections: [
        {
          heading: "Who we are",
          body: ["PKNews is a news website that publishes reports from Pakistan and around the world, in English and Urdu."],
        },
        {
          heading: "What we publish",
          body: ["Our editors write and publish stories on world news, Pakistan, business, technology, sports and health."],
        },
        {
          heading: "Our approach",
          body: ["We aim to report accurately and to correct mistakes when we find them. If you spot an error in a story, please tell us through the Contact page."],
        },
        {
          heading: "Two languages",
          body: ["The Urdu edition has its own articles. Use the language button at the top of any page to switch."],
        },
      ],
    },
    contact: {
      title: "Contact us",
      intro: "Send us an email with your question, feedback or a correction.",
      sections: [
        {
          heading: "Corrections",
          body: ["If you think a story contains a mistake, email us the link to the story and what you think is wrong."],
        },
      ],
      emailLabel: "Email",
    },
    privacy: {
      title: "Privacy Policy",
      updated: "Last updated: 28 November 2026",
      sections: [
        {
          heading: "Summary",
          body: ["PKNews does not ask readers to create an account, and readers cannot post comments. We do not sell personal information."],
        },
        {
          heading: "What we collect",
          body: [
            "Readers: we do not collect personal details such as your name or email address.",
            "Search: the words you type in the search box are sent to our server to find matching articles. We do not save them in our database.",
            "Editors: editors sign in with an email and password. A secure cookie keeps them signed in for up to 7 days.",
          ],
        },
        {
          heading: "Third parties",
          body: ["Fonts are loaded from Google Fonts and images are delivered by Cloudinary. When your browser loads them, these services may receive technical information such as your IP address, under their own privacy policies."],
        },
        {
          heading: "Server logs",
          body: ["Like most websites, our hosting provider may keep standard server logs (such as IP address and pages requested) for security and reliability."],
        },
        {
          heading: "Your choices",
          body: ["You can clear or block cookies in your browser. Readers do not need cookies to use the site."],
        },
        {
          heading: "Changes",
          body: ["We may update this policy. The date at the top shows when it was last changed."],
        },
        {
          heading: "Questions",
          body: ["If you have a question about this policy, see the Contact page."],
        },
      ],
    },
  },
  ur: {
    about: {
      title: "پی کے نیوز کے بارے میں",
      sections: [
        {
          heading: "ہم کون ہیں",
          body: ["پی کے نیوز ایک نیوز ویب سائٹ ہے جو پاکستان اور دنیا بھر کی خبریں اردو اور انگریزی میں شائع کرتی ہے۔"],
        },
        {
          heading: "ہم کیا شائع کرتے ہیں",
          body: ["ہمارے ایڈیٹرز دنیا، پاکستان، کاروبار، ٹیکنالوجی، کھیل اور صحت کی خبریں لکھ کر شائع کرتے ہیں۔"],
        },
        {
          heading: "ہمارا طریقۂ کار",
          body: ["ہماری کوشش ہوتی ہے کہ خبریں درست ہوں، اور غلطی کا پتا چلنے پر اس کی اصلاح کی جائے۔ اگر آپ کو کسی خبر میں غلطی نظر آئے تو رابطہ صفحے کے ذریعے ہمیں بتائیں۔"],
        },
        {
          heading: "دو زبانیں",
          body: ["اردو ایڈیشن کی اپنی خبریں ہیں۔ کسی بھی صفحے کے اوپر زبان کے بٹن سے زبان تبدیل کریں۔"],
        },
      ],
    },
    contact: {
      title: "ہم سے رابطہ",
      intro: "اپنا سوال، رائے یا اصلاح ہمیں ای میل کریں۔",
      sections: [
        {
          heading: "اصلاح",
          body: ["اگر آپ کو لگے کہ کسی خبر میں غلطی ہے تو خبر کا لنک اور غلطی کی تفصیل ہمیں ای میل کریں۔"],
        },
      ],
      emailLabel: "ای میل",
    },
    privacy: {
      title: "پرائیویسی پالیسی",
      updated: "آخری تبدیلی: 28 نومبر 2026",
      sections: [
        {
          heading: "خلاصہ",
          body: ["پی کے نیوز قارئین سے اکاؤنٹ بنانے کا تقاضا نہیں کرتی اور قارئین تبصرے نہیں لکھ سکتے۔ ہم ذاتی معلومات فروخت نہیں کرتے۔"],
        },
        {
          heading: "ہم کیا معلومات لیتے ہیں",
          body: [
            "قارئین: ہم آپ کا نام یا ای میل جیسی ذاتی تفصیلات جمع نہیں کرتے۔",
            "تلاش: سرچ باکس میں لکھے گئے الفاظ مطابقت رکھنے والی خبریں ڈھونڈنے کے لیے ہمارے سرور کو بھیجے جاتے ہیں۔ ہم انھیں اپنے ڈیٹا بیس میں محفوظ نہیں کرتے۔",
            "ایڈیٹرز: ایڈیٹرز ای میل اور پاس ورڈ سے لاگ اِن کرتے ہیں۔ ایک محفوظ کوکی انھیں زیادہ سے زیادہ 7 دن تک لاگ اِن رکھتی ہے۔",
          ],
        },
        {
          heading: "تیسرے فریق",
          body: ["فونٹس گوگل فونٹس سے اور تصاویر کلاؤڈنری سے لوڈ ہوتی ہیں۔ آپ کا براؤزر انھیں لوڈ کرتے وقت یہ سروسز اپنی پرائیویسی پالیسیوں کے مطابق آپ کا آئی پی ایڈریس جیسی تکنیکی معلومات حاصل کر سکتی ہیں۔"],
        },
        {
          heading: "سرور لاگ",
          body: ["زیادہ تر ویب سائٹس کی طرح ہمارا ہوسٹنگ فراہم کنندہ سیکیورٹی اور بہتر کارکردگی کے لیے عام سرور لاگ (جیسے آئی پی ایڈریس اور دیکھے گئے صفحات) رکھ سکتا ہے۔"],
        },
        {
          heading: "آپ کے اختیارات",
          body: ["آپ اپنے براؤزر میں کوکیز ہٹا یا بلاک کر سکتے ہیں۔ قارئین کو سائٹ استعمال کرنے کے لیے کوکیز کی ضرورت نہیں۔"],
        },
        {
          heading: "تبدیلیاں",
          body: ["ہم اس پالیسی میں تبدیلی کر سکتے ہیں۔ اوپر دی گئی تاریخ آخری تبدیلی دکھاتی ہے۔"],
        },
        {
          heading: "سوالات",
          body: ["اس پالیسی کے بارے میں کوئی سوال ہو تو رابطہ صفحہ دیکھیں۔"],
        },
      ],
    },
  },
};