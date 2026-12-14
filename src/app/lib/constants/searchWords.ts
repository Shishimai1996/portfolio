interface Search {
  label: string
  keys: string[]
  page: number
}
export const searchList: Search[] = [
  {
    label: 'Profile',
    keys: ['bio', 'overview', 'background'],
    page: 0,
  },
  {
    label: 'Skill',
    keys: [
      'Abilities',
      'Expertise',
      'Competencies',
      'Proficiencies',
      'Capabilities',
    ],
    page: 1,
  },
  {
    label: 'Work',
    keys: [
      'Work Style',
      'Projects',
      'Job',
      'Pieces',
      'Creations',
      'Examples',
      'Portfolio Items',
    ],
    page: 2,
  },
  {
    label: 'Resume',
    keys: ['cv', 'career summary', 'professional history', 'employment record'],
    page: 3,
  },
  {
    label: 'Contact address',
    keys: [
      'get in touch',
      'reach out',
      'connect',
      'contact information',
      'inquiries',
    ],
    page: 0,
  },
  {
    label: 'About me',
    keys: ['about', 'me', 'introduction', 'personal statement'],
    page: 0,
  },
  {
    label: 'Programming',
    keys: [
      'coding',
      'software development',
      'software engineering',
      'application development',
    ],
    page: 1,
  },
  {
    label: 'Language',
    keys: ['scripting', 'technologies'],
    page: 1,
  },
  {
    label: 'Framework',
    keys: ['library', 'toolkit', 'architecture', 'system'],
    page: 1,
  },
  { label: 'Design tool', keys: ['graphics tool', 'creative tool'], page: 1 },

  {
    label: 'Development',
    keys: ['engineering', 'construction', 'build', 'implementation'],
    page: 1,
  },
  {
    label: 'Grafana',
    keys: [
      'dashboard',
      'visualization tool',
      'analytics platform',
      'reporting tool',
    ],
    page: 2,
  },
  {
    label: 'Chart',
    keys: [
      'graph',
      'diagram',
      'plot',
      'visualization',
      'figure',
      'data representation',
    ],
    page: 2,
  },
]

// Japanese tab names so the search also works in the JA view.
const jaAliases: Record<number, string[]> = {
  0: ['プロフィール', '自己紹介', '連絡先'],
  1: ['スキル', '技術'],
  2: ['実績', '作品', 'プロジェクト'],
  3: ['経歴', '職務経歴', '履歴書'],
}

/**
 * Resolve a search query to a tab index.
 * Exact label/keyword matches win over partial ones, so "work" opens Work
 * rather than Skill (whose "Framework" label merely contains "work").
 */
export const findSearchPage = (query: string): number | undefined => {
  const q = query.trim().toLowerCase()
  if (!q) return undefined
  const entries = [
    ...searchList.map((item) => ({ page: item.page, words: [item.label, ...item.keys] })),
    ...Object.entries(jaAliases).map(([page, words]) => ({ page: Number(page), words })),
  ]
  const exact = entries.find((e) => e.words.some((w) => w.toLowerCase() === q))
  if (exact) return exact.page
  const prefix = entries.find((e) => e.words.some((w) => w.toLowerCase().startsWith(q)))
  if (prefix) return prefix.page
  return entries.find((e) => e.words.some((w) => w.toLowerCase().includes(q)))?.page
}
