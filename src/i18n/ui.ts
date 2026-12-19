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
    'home.eyebrow': 'MAX CHYN · 成大資工系大三',
    // TODO: 第一人稱短段落（3–5 句），由 Max 提供；補上前不要上線。
    'home.intro': '[第一人稱短段落，3 到 5 句：我是誰、正在做什麼、喜歡做什麼樣的東西。]',
    'home.heroAlt': '插畫：戴著耳機的男生坐在電腦前打字',
    'home.cta.email': '寄信給我',
    'home.cta.projects': '看專案',
    'home.skills': '技能',
    'home.featured': '精選專案',
    'home.allProjects': '所有專案',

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
    'footer.cta': '一起聊聊',
    'social.github': 'GitHub',
    'social.instagram': 'Instagram',
    'social.email': 'Email',

    'projects.title': '專案',
    'projects.description': '覃家璿做過的專案：問題、做法、挑戰、成果，以及我負責的部分。',
    'projects.intro': '每個專案都寫了問題、做法、挑戰、成果，以及我負責的部分。',
    'projects.empty': '專案整理中。',
    'project.myPart': '我負責：',
    'project.date': '日期',
    'project.role': '我的角色',
    'project.type': '類型',
    'project.type.team': '團隊專案',
    'project.type.solo': '個人專案',
    'project.status': '狀態',
    'project.status.completed': '已完成',
    'project.status.in-progress': '進行中',
    'project.repo': '原始碼',
    'project.demo': 'Demo',
    'project.tags': '技術標籤',
    'project.back': '所有專案',
  },
  en: {
    'site.title': 'Max Chyn',
    'site.description': 'Personal website of Max Chyn: projects, notes and resume.',
    'home.eyebrow': '覃家璿 · CSIE junior at NCKU',
    // TODO: first-person intro (3–5 sentences) from Max; do not deploy before it is filled in.
    'home.intro': '[First-person intro, 3–5 sentences: who I am, what I am working on, what I like to build.]',
    'home.heroAlt': 'Illustration: a guy in headphones typing at his computer',
    'home.cta.email': 'Email me',
    'home.cta.projects': 'See projects',
    'home.skills': 'Skills',
    'home.featured': 'Featured projects',
    'home.allProjects': 'All projects',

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
    'footer.cta': "Let's talk",
    'social.github': 'GitHub',
    'social.instagram': 'Instagram',
    'social.email': 'Email',

    'projects.title': 'Projects',
    'projects.description':
      'Projects by Max Chyn: the problem, approach, challenges, result, and the part I was responsible for.',
    'projects.intro':
      'Each project covers the problem, approach, challenges, result, and the part I was responsible for.',
    'projects.empty': 'Projects are on the way.',
    'project.myPart': 'My part: ',
    'project.date': 'Date',
    'project.role': 'My role',
    'project.type': 'Type',
    'project.type.team': 'Team project',
    'project.type.solo': 'Solo project',
    'project.status': 'Status',
    'project.status.completed': 'Completed',
    'project.status.in-progress': 'In progress',
    'project.repo': 'Source code',
    'project.demo': 'Demo',
    'project.tags': 'Tags',
    'project.back': 'All projects',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLocale];
