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

    'a11y.skipToContent': '跳到主要內容',
    'nav.label': '主選單',
    'nav.home': '回到首頁',
    'nav.about': '關於',
    'nav.projects': '專案',
    'nav.blog': '部落格',
    'lang.short': '中',
    'lang.switchTo': '切換為中文',
    'theme.toggle': '切換深色模式',
    'footer.social': '社群連結',
    'social.github': 'GitHub',
    'social.instagram': 'Instagram',
    'social.email': 'Email',
  },
  en: {
    'site.title': 'Max Chyn',
    'site.description': 'Personal website of Max Chyn: projects, notes and resume.',
    'home.underConstruction': 'This site is under construction.',

    'a11y.skipToContent': 'Skip to main content',
    'nav.label': 'Main',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.blog': 'Blog',
    'lang.short': 'EN',
    'lang.switchTo': 'Switch to English',
    'theme.toggle': 'Toggle dark mode',
    'footer.social': 'Social links',
    'social.github': 'GitHub',
    'social.instagram': 'Instagram',
    'social.email': 'Email',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLocale];
