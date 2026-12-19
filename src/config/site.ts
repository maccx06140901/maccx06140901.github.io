/**
 * Single source of truth for personal info and social links.
 * Components must read from here instead of hard-coding values.
 * Do not add phone number, address or student ID (CLAUDE.md section 8).
 */
export const site = {
  name: {
    'zh-tw': '覃家璿',
    en: 'Max Chyn',
  },
  url: 'https://maccx06140901.github.io',
  // Stored in parts and assembled client-side; never render as a plain mailto in HTML.
  email: {
    user: 'maxchynkb24',
    domain: 'gmail.com',
  },
  social: {
    github: {
      handle: 'maccx06140901',
      url: 'https://github.com/maccx06140901',
    },
    instagram: {
      handle: 'maccx',
      url: 'https://www.instagram.com/maccx/',
    },
    // TODO: LinkedIn (if any)
    linkedin: null as { handle: string; url: string } | null,
  },
  education: {
    'zh-tw': '國立成功大學 資訊工程學系 大三',
    en: 'Junior, Computer Science and Information Engineering, National Cheng Kung University',
  },
  skills: ['C', 'C++', 'Unity'] as readonly string[],
  resume: {
    // TODO: provided by Max; remove phone and address before uploading.
    'zh-tw': '/resume/resume-zh.pdf',
    en: '/resume/resume-en.pdf',
  },
} as const;
