// ─────────────────────────────────────────────────────────────
//  ALL portfolio content lives in this file.
//  The scroll page, the desktop windows, the resume window and
//  both terminals read from here — edit once, updates everywhere.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Amy',
  lastName:  'Ng',
  name:      'Amy Ng',
  title:     'Software Developer',
  location:  'Singapore',
  email:     'amyng.dev@gmail.com',
  github:    'https://github.com/amyng56',
  githubLabel: 'github.com/amyng56',
  // Set to true to show the "Open to work" badges
  openToWork: false,
  // Rotating typewriter roles in the hero
  roles: ['Software Developer', 'Full Stack Developer', 'AI-Assisted Development', 'System Integration'],
  heroTagline:
    'Software developer building business systems and integrations, using AI as an assistant in day-to-day development.',
  quote:
    '"Good software is clear, reliable, and easy to change — and AI should make it more so, not less."',
  about: [
    "Hi, I'm Amy — a software developer who started in QA automation and grew into full stack development. I care about software that works, and about the tests and structure that keep it working.",
    'Today I own end-to-end delivery of a company-wide sales platform: back office, field-sales web app, and integrations with ERP, HR and single sign-on. I also helped migrate from PHP to a modern TypeScript stack, and introduced AI-assisted development standards so AI-generated code stays consistent and reviewable.',
  ],
}

export const navLinks = [
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills',     label: 'Skills' },
  { id: 'projects',   label: 'Projects' },
  { id: 'contact',    label: 'Contact' },
]

export const services = [
  { num: '01', title: 'Full Stack Development',  badge: 'Full Stack'  },
  { num: '02', title: 'AI-Assisted Development', badge: 'AI'          },
  { num: '03', title: 'System Integration',      badge: 'ERP · SSO'   },
  { num: '04', title: 'QA & Test Automation',    badge: 'QA'          },
]

const YSQ_START    = 'Sep 2024'
const YSQ_LOCATION = 'Singapore 🇸🇬'

export const experiences = [
  {
    date: `${YSQ_START} – Present`,
    title: 'Software Developer',
    company: 'YSQ International',
    country: YSQ_LOCATION,
    summary: 'Internal applications in Laravel and TypeScript, company-wide sales platform, ERP integrations, AI-assisted development standards.',
    points: [
      'Continuously develop internal applications, implementing backend features and RESTful APIs using PHP with Laravel.',
      'Maintain APIs using TypeScript for frontend integration.',
      'Collaborate closely with frontend developers and the team lead to align on requirements and ensure timely delivery.',
      'Own end-to-end delivery of a company-wide sales platform that replaces an outsourced system: a back office for head office and regional markets, plus a web app for field sales teams.',
      'Moved field sales from native mobile apps to a browser app, so updates reach the sales force immediately instead of waiting on app-store releases.',
      'Connected the platform to the ERP (Microsoft Dynamics NAV), HR and single sign-on.',
      'Maintain the master data hub that feeds ERP data to business apps, and support the trademark and sample-inventory systems.',
      'Helped move the team from PHP to a modern TypeScript stack and introduced AI-assisted development standards that keep AI-generated code consistent and reviewable.',
      'Initiated and built an AI meeting-notes tool, then handed it over to a colleague to run.',
    ],
  },
  {
    date: 'Apr 2022 – Aug 2023',
    title: 'Software Engineer L1',
    company: 'Stampede Solution Sdn. Bhd.',
    country: 'Malaysia 🇲🇾',
    summary: 'Full stack Laravel development, APIs, Redis caching, SQL optimisation, scheduled jobs.',
    points: [
      'Full stack development in Agile teams — new features and bug fixes using PHP Laravel, Bootstrap and DevExpress.',
      'Developed and maintained APIs integrating multiple systems with cross-functional teams.',
      'Created and optimised scheduled jobs using cron and Laravel Scheduler for automated processes.',
      'Integrated Redis for efficient data caching; maintained databases with optimised SQL queries.',
      'Implemented dynamic UIs with Handlebars; supported Linux-based servers, adding error handling and logging.',
    ],
  },
  {
    date: 'Jul 2021 – Sep 2021',
    title: 'Software Engineer L1 (Part-time)',
    company: 'Stampede Solution Sdn. Bhd.',
    country: 'Malaysia 🇲🇾',
    summary: 'PHP/SQL debugging and XSS security fixes.',
    points: [
      'Analysed and debugged existing PHP/SQL code to resolve raised software issues.',
      'Improved security via input validation and sanitisation to prevent XSS vulnerabilities.',
    ],
  },
  {
    date: 'Aug 2020 – Feb 2021',
    title: 'Automation QA & Software Developer Intern',
    company: 'Stampede Solution Sdn. Bhd.',
    country: 'Malaysia 🇲🇾',
    summary: 'Manual testing, test plans, Cypress regression automation, Laravel development.',
    points: [
      'Conducted manual testing, reported issues via Redmine, and designed comprehensive test plans and scenarios.',
      'Researched automation tools (SikuliX, Nightwatch.js, Cypress) and implemented automated regression testing with Cypress.',
      'Transitioned to the Software Development team — bug fixes and the Laravel MVC pattern.',
    ],
  },
]

// icon: devicon name (devicon.dev). Items without an icon show as text tags.
export const skillGroups = [
  {
    cat: 'Frontend',
    items: [
      { name: 'TypeScript',  icon: 'typescript',  color: '#3178c6' },
      { name: 'JavaScript',  icon: 'javascript',  color: '#f7df1e' },
      { name: 'React',       icon: 'react',       color: '#61dafb' },
      { name: 'Next.js',     icon: 'nextjs',      color: '#888888' },
      { name: 'Redux',       icon: 'redux',       color: '#764abc' },
      { name: 'HTML',        icon: 'html5',       color: '#e34f26' },
      { name: 'CSS',         icon: 'css3',        color: '#1572b6' },
      { name: 'Tailwind',    icon: 'tailwindcss', color: '#06b6d4' },
      { name: 'Bootstrap',   icon: 'bootstrap',   color: '#7952b3' },
    ],
  },
  {
    cat: 'Backend',
    items: [
      { name: 'PHP',         icon: 'php',         color: '#777bb4' },
      { name: 'Laravel',     icon: 'laravel',     color: '#ff2d20' },
      { name: 'Node.js',     icon: 'nodejs',      color: '#339933' },
      { name: 'Express',     icon: 'express',     color: '#888888', variant: 'original' },
      { name: 'tRPC',        icon: 'trpc',        color: '#398ccb' },
      { name: 'Python',      icon: 'python',      color: '#3776ab' },
      { name: 'Django',      icon: 'django',      color: '#2ba977' },
      { name: 'Golang',      icon: 'go',          color: '#00add8' },
      { name: 'Java',        icon: 'java',        color: '#f89820' },
    ],
  },
  {
    cat: 'Database',
    items: [
      { name: 'MySQL',       icon: 'mysql',       color: '#4479a1' },
      { name: 'Redis',       icon: 'redis',       color: '#dc382d' },
      { name: 'MongoDB',     icon: 'mongodb',     color: '#47a248' },
      { name: 'Prisma',      icon: 'prisma',      color: '#5a67d8' },
    ],
  },
  {
    cat: 'Testing & Tools',
    items: [
      { name: 'Cypress',            icon: 'cypressio',         color: '#69d3a7' },
      { name: 'Playwright',         icon: 'playwright',        color: '#2ead33' },
      { name: 'Vitest',             icon: 'vitest',            color: '#6e9f18' },
      { name: 'Git',                icon: 'git',               color: '#f05032' },
      { name: 'Linux',              icon: 'linux',             color: '#fcc624' },
      { name: 'Docker',             icon: 'docker',            color: '#2496ed' },
      { name: 'Cloudflare Workers', icon: 'cloudflareworkers', color: '#f38020' },
      { name: 'Apache Airflow',     icon: 'apacheairflow',     color: '#017cee' },
      { name: 'Chrome Extensions',  icon: 'chrome',            color: '#4285f4' },
    ],
  },
  {
    cat: 'Integrations',
    items: [
      { name: 'Microsoft Dynamics NAV' },
      { name: 'Single Sign-On (SSO)' },
      { name: 'REST APIs' },
    ],
  },
]

// Plain-text skill list (resume window + terminal)
export const skillList = skillGroups.flatMap(g => g.items.map(i => i.name))

// link: { label, url } or null.
export const projects = [
  {
    num: '01',
    name: 'MY Seat Watch',
    short: 'Chrome extension for KTMB train seat alerts',
    desc: 'A Chrome extension that watches train seat availability on KTMB’s KITS site and alerts you when the seats you want open up. It plans split-ticket journeys when direct trains are sold out, and sends optional Telegram alerts through a Cloudflare Worker relay. It only reads pages: you always book yourself.',
    tags: ['TypeScript', 'Preact', 'Cloudflare Workers', 'Telegram Bot'],
    link: { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/my-seat-watch/dddpodhflinkekomiidjfmjcgnhpnjgf' },
  },
  {
    num: '02',
    name: 'YouTube Percentage Tracker',
    short: 'Chrome extension for YouTube progress, queue and watch stats',
    desc: 'A Chrome extension that tracks YouTube progress in real time, with chapter detection, one-click playback speed, a To-Watch queue with total time remaining, watch history and stats. It works from a popup, a side panel or a full dashboard with daily watch-time charts and streaks, and all data stays on the device.',
    tags: ['Chrome Extension', 'Manifest V3', 'JavaScript', 'Side Panel'],
    link: { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/youtube-percentage-tracke/bekongddebkdppffgakajpbjpdmhmafg' },
  },
  {
    num: '03',
    name: 'Rate Watcher',
    short: 'Chrome extension + Node.js API for CIMB SGD → MYR rate alerts',
    desc: 'A Chrome extension that sends a notification when the CIMB SGD → MYR exchange rate hits your target. A Node.js backend scrapes the rate with Cheerio and caches it, and the extension checks it on a schedule. It also has an on-page widget, a trend chart, pause and resume, and light and dark modes.',
    tags: ['Chrome Extension', 'Node.js', 'Express', 'Cheerio'],
    link: { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/rate-watcher-cimb-sgd-%E2%86%92-m/jgfmjmlndiapeofgfhgncfafhoneepgk' },
  },
]

export const stats = [
  ['4+', 'Years exp.'],
  [`${skillList.length}+`, 'Technologies'],
  [String(projects.length), 'Side projects'],
]

export const marqueeItems = [
  'TypeScript', 'React', 'Node.js', 'AI-Assisted Development', 'Laravel', 'PHP',
  'Dynamics NAV', 'SSO', 'Chrome Extensions', 'MySQL', 'Redis', 'Cypress', 'Docker', 'Python',
]

const careerLines = experiences.flatMap((e, i) => [
  ...(i ? [{ c:'t-o', v:'' }] : []),
  { c:'t-b', v:`  ${e.date}  ·  ${e.title}` },
  { c:'t-m', v:`  ${e.company} — ${e.summary}` },
])

export const terminalCommands = {
  help: () => [
    { c:'t-a', v:'Available commands:' },
    { c:'t-o', v:'  hire        — why you should hire Amy 👀' },
    { c:'t-o', v:'  joke        — a terrible dev joke 😄' },
    { c:'t-o', v:'  whoami      — who is Amy, really?' },
    { c:'t-o', v:'  skills      — full tech stack' },
    { c:'t-o', v:'  projects    — side projects' },
    { c:'t-o', v:'  experience  — work history' },
    { c:'t-o', v:'  contact     — get in touch' },
    { c:'t-o', v:'  secret      — 🤫' },
    { c:'t-o', v:'  clear       — wipe the terminal' },
    { c:'t-o', v:'  exit        — close this thing' },
  ],
  whoami: () => [
    { c:'t-b', v:"Hi! I'm Amy Ng 👋" },
    { c:'t-o', v:`${profile.title} based in ${profile.location}.` },
    { c:'t-o', v:'I build business platforms end to end — TypeScript apps,' },
    { c:'t-o', v:'ERP integrations, and AI-assisted workflows that stay reviewable.' },
    { c:'t-m', v:'→ try: hire, skills, joke' },
  ],
  hire: () => [
    { c:'t-a', v:'════════════════════════════════' },
    { c:'t-a', v:'  WHY YOU SHOULD HIRE AMY' },
    { c:'t-a', v:'════════════════════════════════' },
    { c:'t-o', v:'' },
    { c:'t-b', v:'✅  Owns delivery end to end' },
    { c:'t-o', v:'    A company-wide sales platform, from back office to field app.' },
    { c:'t-o', v:'' },
    { c:'t-b', v:'✅  Connects systems' },
    { c:'t-o', v:'    Dynamics NAV, HR and SSO, all wired into one platform.' },
    { c:'t-o', v:'' },
    { c:'t-b', v:'✅  Uses AI with discipline' },
    { c:'t-o', v:'    Standards that keep AI-generated code consistent and reviewable.' },
    { c:'t-o', v:'' },
    { c:'t-b', v:'✅  Started in QA' },
    { c:'t-o', v:'    Cypress automation and test plans — she checks her own work.' },
    { c:'t-a', v:'════════════════════════════════' },
    { c:'t-m', v:'→ contact to reach out' },
  ],
  joke: () => {
    const jokes = [
      ['Why do programmers prefer dark mode?','Because light attracts bugs! 🐛'],
      ['How many programmers does it take to change a light bulb?',"None — that's a hardware problem."],
      ['A SQL query walks into a bar and sees two tables…','"Can I join you?" 😂'],
      ["Why did Amy write `git commit -m 'final'`?",'Because \'final_v2_ACTUAL_final\' was too honest.'],
      ["What's a developer's favourite music?",'algo-rithm and blues 🎵'],
      ['Why do Java devs wear glasses?',"Because they don't C#! 👓"],
      ['I told my rubber duck about a bug.','It fixed itself out of embarrassment. 🦆'],
      ['Debugging: being the detective in a crime movie','where you are also the murderer. 🔍'],
    ]
    const [q, a] = jokes[Math.floor(Math.random() * jokes.length)]
    return [{ c:'t-w', v:'😄 Dev Joke:' },{ c:'t-o', v:q },{ c:'t-o', v:'' },{ c:'t-b', v:a },{ c:'t-m', v:'→ run again for another' }]
  },
  skills: () => [
    { c:'t-a', v:'Tech Stack:' },
    ...skillGroups.map(g => ({ c:'t-o', v:`  ${g.cat.padEnd(16)}→  ${g.items.map(i => i.name).join(', ')}` })),
  ],
  projects: () => [
    { c:'t-a', v:'Side Projects:' },
    ...projects.flatMap((p, i) => [
      ...(i ? [{ c:'t-o', v:'' }] : []),
      { c:'t-b', v:`  [${p.num}] ${p.name}` },
      { c:'t-o', v:`       ${p.short}` },
      ...(p.link ? [{ c:'t-x', v:`       → ${p.link.label}`, u: p.link.url }] : []),
    ]),
  ],
  experience: () => [{ c:'t-a', v:'Work History:' }, ...careerLines],
  contact: () => [
    { c:'t-a', v:'Get in touch:' },
    { c:'t-o', v:`  📧  ${profile.email}` },
    { c:'t-x', v:`  🐙  ${profile.githubLabel}`, u: profile.github },
    { c:'t-o', v:'' },
    { c:'t-w', v:'  Or use the contact form on the portfolio page! 👇' },
  ],
  secret: () => [
    { c:'t-m', v:'loading secret.txt…' },
    { c:'t-o', v:'' },
    { c:'t-w', v:"🤫 You found the terminal. That means you're" },
    { c:'t-w', v:'   curious, thorough, and a little bit of a hacker.' },
    { c:'t-o', v:'' },
    { c:'t-b', v:'   Those are exactly the qualities Amy values in a team.' },
    { c:'t-o', v:'' },
    { c:'t-a', v:'   Coincidence? I think not. 👀' },
    { c:'t-m', v:'→ try: hire' },
  ],
}
