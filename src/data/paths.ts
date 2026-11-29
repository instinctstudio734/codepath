import type { Path } from '../lib/types'

export const PATHS: Path[] = [
  {
    id: 'computer-basics',
    icon: 'monitor',
    hue: 'teal',
    level: 'beginner',
    hours: 6,
    title: { ar: 'أساسيات الحاسوب', en: 'Computer Basics' },
    tagline: { ar: 'من أول ضغطة زر إلى استخدام واثق', en: 'From your first click to confident use' },
    description: {
      ar: 'مسار لمن لم يستخدم الحاسوب بثقة من قبل. نبدأ من معنى الحاسوب، ثم الفأرة ولوحة المفاتيح، ثم الملفات والمجلدات، وننتهي بالإنترنت والأمان الرقمي.',
      en: 'A path for anyone who has never used a computer confidently. We start with what a computer is, move to the mouse and keyboard, then files and folders, and finish with the internet and digital safety.',
    },
    objectives: {
      ar: [
        'تفهم مكوّنات الحاسوب والفرق بين العتاد والبرمجيات',
        'تستخدم الفأرة ولوحة المفاتيح بثقة',
        'تنظّم ملفاتك ومجلداتك وتستعيد المحذوف',
        'تبحث في الإنترنت وتنزّل الملفات بأمان',
        'تحمي حساباتك من التصيّد والروابط المشبوهة',
      ],
      en: [
        'Understand computer components and the difference between hardware and software',
        'Use the mouse and keyboard with confidence',
        'Organise files and folders, and recover deleted items',
        'Search the web and download files safely',
        'Protect your accounts from phishing and suspicious links',
      ],
    },
    modules: [
      { id: 'cb-m1', title: { ar: 'فهم الحاسوب', en: 'Understanding Computers' }, lessons: ['cb-01', 'cb-02'] },
      { id: 'cb-m2', title: { ar: 'الفأرة ولوحة المفاتيح', en: 'Mouse and Keyboard' }, lessons: ['cb-03', 'cb-04'] },
      { id: 'cb-m3', title: { ar: 'فهم سطح المكتب', en: 'Understanding the Desktop' }, lessons: ['cb-05'] },
      { id: 'cb-m4', title: { ar: 'الملفات والمجلدات', en: 'Files and Folders' }, lessons: ['cb-06', 'cb-07'] },
      { id: 'cb-m5', title: { ar: 'أساسيات الإنترنت', en: 'Internet Basics' }, lessons: ['cb-08', 'cb-09'] },
      { id: 'cb-m6', title: { ar: 'الأمان الرقمي', en: 'Digital Safety' }, lessons: ['cb-10'] },
      { id: 'cb-m7', title: { ar: 'مهارات يومية', en: 'Everyday Computer Skills' }, lessons: ['cb-11'] },
      { id: 'cb-m8', title: { ar: 'مشاريع المبتدئين', en: 'Beginner Practical Projects' }, lessons: ['cb-12'] },
    ],
  },
  {
    id: 'windows-skills',
    icon: 'grid',
    hue: 'blue',
    level: 'beginner',
    hours: 3,
    title: { ar: 'مهارات ويندوز', en: 'Windows Skills' },
    tagline: { ar: 'استخدم ويندوز بسرعة وترتيب', en: 'Use Windows quickly and neatly' },
    description: {
      ar: 'مسار عملي في ويندوز: شريط المهام، مستكشف الملفات، الإعدادات، إدارة المهام، والاختصارات التي توفّر وقتك. نذكر دائمًا أن الواجهة قد تختلف قليلًا بين إصدارات ويندوز.',
      en: 'A practical Windows path: the taskbar, File Explorer, Settings, Task Manager, and the shortcuts that save you time. We always note that the interface can differ slightly between Windows versions.',
    },
    objectives: {
      ar: ['تتنقل في ويندوز بثقة', 'تدير ملفاتك من مستكشف الملفات', 'تضبط الشاشة والصوت والشبكة والتخزين', 'تحل مشكلات بسيطة بنفسك'],
      en: ['Navigate Windows confidently', 'Manage your files in File Explorer', 'Adjust display, sound, network and storage', 'Solve simple problems yourself'],
    },
    modules: [
      { id: 'win-m1', title: { ar: 'واجهة ويندوز', en: 'The Windows interface' }, lessons: ['win-01'] },
      { id: 'win-m2', title: { ar: 'مستكشف الملفات', en: 'File Explorer' }, lessons: ['win-02'] },
      { id: 'win-m3', title: { ar: 'إعدادات ويندوز', en: 'Windows Settings' }, lessons: ['win-03'] },
      { id: 'win-m4', title: { ar: 'الصيانة وحل المشكلات', en: 'Maintenance and troubleshooting' }, lessons: ['win-04'] },
    ],
  },
  {
    id: 'web-development',
    icon: 'code',
    hue: 'violet',
    level: 'easy',
    hours: 8,
    title: { ar: 'تطوير الويب', en: 'Web Development' },
    tagline: { ar: 'اصنع صفحتك الأولى بنفسك', en: 'Build your first page yourself' },
    description: {
      ar: 'من فكرة "كيف يعمل الموقع؟" إلى صفحة حقيقية تكتبها بيدك: HTML للهيكل، CSS للشكل، وجافاسكربت للتفاعل. كل درس ينتهي بشيء تراه يعمل في المتصفح.',
      en: 'From “how does a website work?” to a real page you write yourself: HTML for structure, CSS for style, and JavaScript for interaction. Every lesson ends with something you can see working in the browser.',
    },
    objectives: {
      ar: ['تفهم كيف يصل الموقع إلى متصفحك', 'تكتب HTML منظمًا ودلاليًا', 'تصمم صفحة بـCSS وتجعلها متجاوبة', 'تضيف تفاعلًا بجافاسكربت'],
      en: ['Understand how a website reaches your browser', 'Write clean, semantic HTML', 'Style a page with CSS and make it responsive', 'Add interaction with JavaScript'],
    },
    modules: [
      { id: 'web-m1', title: { ar: 'أساسيات الويب', en: 'Web foundations' }, lessons: ['web-01'] },
      { id: 'web-m2', title: { ar: 'HTML', en: 'HTML' }, lessons: ['web-02', 'web-03'] },
      { id: 'web-m3', title: { ar: 'CSS', en: 'CSS' }, lessons: ['web-04', 'web-05'] },
      { id: 'web-m4', title: { ar: 'جافاسكربت', en: 'JavaScript' }, lessons: ['web-06'] },
    ],
  },
  {
    id: 'python',
    icon: 'terminal',
    hue: 'amber',
    level: 'easy',
    hours: 8,
    title: { ar: 'برمجة بايثون', en: 'Python Programming' },
    tagline: { ar: 'أول لغة برمجة، بخطوات صغيرة', en: 'Your first programming language, in small steps' },
    description: {
      ar: 'بايثون لغة واضحة تُقرأ كالجملة. نبدأ من الطباعة والمتغيرات، ونصل إلى الشروط والحلقات والقوائم والدوال، مع تمارين تفاعلية في كل درس.',
      en: 'Python is a clear language that reads almost like a sentence. We start with printing and variables, and reach conditions, loops, lists and functions, with interactive exercises in every lesson.',
    },
    objectives: {
      ar: ['تشغّل كود بايثون وتقرأ الأخطاء', 'تستخدم المتغيرات والأنواع', 'تكتب شروطًا وحلقات', 'تنظم البيانات في قوائم وقواميس', 'تكتب دوالًا وتتعامل مع الملفات'],
      en: ['Run Python code and read error messages', 'Use variables and types', 'Write conditions and loops', 'Organise data in lists and dictionaries', 'Write functions and work with files'],
    },
    modules: [
      { id: 'py-m1', title: { ar: 'مقدمة', en: 'Introduction' }, lessons: ['py-01'] },
      { id: 'py-m2', title: { ar: 'الصيغة الأساسية', en: 'Basic syntax' }, lessons: ['py-02'] },
      { id: 'py-m3', title: { ar: 'المنطق', en: 'Logic' }, lessons: ['py-03'] },
      { id: 'py-m4', title: { ar: 'الحلقات', en: 'Loops' }, lessons: ['py-04'] },
      { id: 'py-m5', title: { ar: 'بنى البيانات', en: 'Data structures' }, lessons: ['py-05'] },
      { id: 'py-m6', title: { ar: 'الدوال والملفات', en: 'Functions and files' }, lessons: ['py-06'] },
    ],
  },
  {
    id: 'digital-productivity',
    icon: 'doc',
    hue: 'green',
    level: 'beginner',
    hours: 3,
    title: { ar: 'الإنتاجية الرقمية', en: 'Digital Productivity' },
    tagline: { ar: 'أنجز شغلك بسرعة وبترتيب', en: 'Get work done quickly and neatly' },
    description: {
      ar: 'مستندات وجداول وبريد وسحابة. لا نفترض أنك تملك برامج مدفوعة: نشرح البدائل المجانية، ونوضح أن الواجهات تختلف بين التطبيقات.',
      en: 'Documents, spreadsheets, email and cloud storage. We never assume you own paid software: free alternatives are covered, and we note that interfaces differ between apps.',
    },
    objectives: {
      ar: ['تنسّق مستندًا واضحًا', 'تكتب صيغًا أساسية في الجداول', 'تتعامل مع البريد باحتراف', 'تنظّم ملفاتك على السحابة وتتعاون عليها'],
      en: ['Format a clear document', 'Write basic spreadsheet formulas', 'Handle email professionally', 'Organise cloud files and collaborate on them'],
    },
    modules: [
      { id: 'prod-m1', title: { ar: 'المستندات', en: 'Documents' }, lessons: ['prod-01'] },
      { id: 'prod-m2', title: { ar: 'الجداول', en: 'Spreadsheets' }, lessons: ['prod-02'] },
      { id: 'prod-m3', title: { ar: 'البريد والتعاون', en: 'Email and collaboration' }, lessons: ['prod-03'] },
    ],
  },
  {
    id: 'cs-fundamentals',
    icon: 'chip',
    hue: 'rose',
    level: 'intermediate',
    hours: 4,
    title: { ar: 'أساسيات علوم الحاسب', en: 'Computer Science Fundamentals' },
    tagline: { ar: 'الأفكار التي يقوم عليها كل شيء', en: 'The ideas underneath everything' },
    description: {
      ar: 'كيف يخزّن الحاسوب الأرقام والحروف؟ كيف نحل مشكلة بخطوات واضحة؟ كيف تتحدث الأجهزة مع بعضها؟ مسار يفتح الصندوق الأسود.',
      en: 'How does a computer store numbers and letters? How do we solve a problem in clear steps? How do machines talk to each other? A path that opens the black box.',
    },
    objectives: {
      ar: ['تفهم الثنائية وتمثيل البيانات', 'تصمم خوارزمية ومخططًا انسيابيًا', 'تفهم دور نظام التشغيل والشبكات وقواعد البيانات'],
      en: ['Understand binary and data representation', 'Design an algorithm and a flowchart', 'Understand the role of operating systems, networks and databases'],
    },
    modules: [
      { id: 'cs-m1', title: { ar: 'البيانات', en: 'Data' }, lessons: ['cs-01'] },
      { id: 'cs-m2', title: { ar: 'الخوارزميات', en: 'Algorithms' }, lessons: ['cs-02'] },
      { id: 'cs-m3', title: { ar: 'الأنظمة والشبكات', en: 'Systems and networks' }, lessons: ['cs-03'] },
    ],
  },
]

export const PATH_BY_ID = Object.fromEntries(PATHS.map((p) => [p.id, p]))
export const TOTAL_LESSONS = PATHS.reduce((n, p) => n + p.modules.reduce((m, mo) => m + mo.lessons.length, 0), 0)
