export const languages = {
  'zh-tw': '中文',
  en: 'English',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'zh-tw';

/** Value for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = {
  'zh-tw': 'zh-Hant-TW',
  en: 'en',
};

export const ui = {
  'zh-tw': {
    'site.title': '覃家璿 Max Chyn',
    'site.description': '覃家璿（Max Chyn）的個人網站：專案、技術筆記與履歷。',
    'home.underConstruction': '網站建置中，敬請期待。',
  },
  en: {
    'site.title': 'Max Chyn',
    'site.description': 'Personal website of Max Chyn: projects, notes and resume.',
    'home.underConstruction': 'This site is under construction.',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLocale];
