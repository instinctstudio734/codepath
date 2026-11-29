import type { Lesson } from '../../lib/types'

const GCF_CB = { title: 'GCFGlobal LearnFree — Computer Basics', url: 'https://edu.gcfglobal.org/en/computerbasics/' }
const GCF_SHEETS = { title: 'GCFGlobal LearnFree — Google Sheets', url: 'https://edu.gcfglobal.org/en/googlespreadsheets/' }
const GCF_NET = { title: 'GCFGlobal LearnFree — Internet Basics', url: 'https://edu.gcfglobal.org/en/internetbasics/' }
const MS_WIN = { title: 'Microsoft Learn — Windows documentation', url: 'https://learn.microsoft.com/en-us/windows/' }
const NCSC = { title: 'NCSC — Top tips for staying secure online', url: 'https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online' }

export const productivityLessons: Lesson[] = [
  {
    id: 'prod-01',
    pathId: 'digital-productivity',
    moduleId: 'prod-m1',
    order: 1,
    title: { ar: 'المستندات والتنسيق', en: 'Documents and formatting' },
    description: {
      ar: 'كيف تكتب مستندًا يُقرأ بسهولة: بنية واضحة، تنسيق معتدل، وحفظ بصيغة مناسبة.',
      en: 'How to write a document people can read easily: clear structure, restrained formatting, and the right file format.',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تستخدم الأنماط بدل التنسيق اليدوي', 'تبني مستندًا بعناوين وفقرات وقوائم', 'تحفظ بصيغة PDF عند المشاركة'],
      en: ['Use styles instead of manual formatting', 'Build a document with headings, paragraphs and lists', 'Save as PDF when sharing'],
    },
    sections: [
      {
        heading: { ar: 'البنية قبل التنسيق', en: 'Structure before styling' },
        body: {
          ar: 'المستند الجيد يُفهم من عنوانه وعناوينه الفرعية قبل أن يُقرأ. ابدأ بالبنية:\n\n- عنوان رئيسي واحد.\n- عناوين فرعية للأقسام.\n- فقرات قصيرة (٣-٥ أسطر).\n- قوائم للنقاط المتعددة.\n- خاتمة أو خطوة تالية.\n\n**لا تنسّق يدويًا**: استخدم **الأنماط** (Styles) في Word أو Google Docs. النمط يطبّق حجمًا ولونًا متسقين، ويسمح بإنشاء فهرس تلقائي وتغيير كل العناوين مرة واحدة.',
          en: 'A good document is understood from its title and subheadings before it is read. Start with structure:\n\n- One main title.\n- Subheadings for sections.\n- Short paragraphs (3-5 lines).\n- Lists for multiple points.\n- A closing or next step.\n\n**Do not format by hand**: use **Styles** in Word or Google Docs. A style applies consistent size and colour, allows an automatic table of contents, and lets you change every heading at once.',
        },
      },
      {
        heading: { ar: 'قواعد تنسيق عملية', en: 'Practical formatting rules' },
        body: {
          ar: '- خط واحد للمستند كله (مثلًا Cairo للعربية).\n- حجم 11-12 للنص الأساسي، 1.4-1.6 لتباعد الأسطر.\n- **لا تكتب فقرة كاملة بحروف كبيرة**، ولا تستخدم أكثر من لونين.\n- استخدم التعداد النقطي بدل الشرطات اليدوية.\n- اترك مسافة بيضاء: الهوامش والفراغ حول العناوين تجعل القراءة أسهل.\n- للعربية: اضبط اتجاه الفقرة RTL وتأكد من علامات الترقيم في مكانها.',
          en: '- One font for the whole document (Cairo for Arabic, for example).\n- 11-12pt body text and 1.4-1.6 line spacing.\n- **Never write a whole paragraph in capitals**, and use no more than two colours.\n- Use real bullet lists instead of typing dashes.\n- Leave white space: margins and space around headings make reading easier.\n- For Arabic: set paragraph direction to RTL and check punctuation placement.',
        },
      },
      {
        heading: { ar: 'الحفظ والمشاركة', en: 'Saving and sharing' },
        body: {
          ar: '- `.docx` للتعديل، و**PDF** للمشاركة والطباعة لأنه يظهر كما صمّمته على أي جهاز.\n- سمّ الملف بتاريخ ووصف: `2026-11-29-خطاب-طلب-عمل.docx`.\n- قبل الإرسال: اقرأ المستند مرة كاملة، وتأكد من الاسم والتاريخ والأرقام، وتحقق من أن المرفق هو الملف الصحيح.\n- لا ترسل مستندًا فيه بيانات شخصية لجهة غير موثوقة.',
          en: '- `.docx` for editing, and **PDF** for sharing and printing because it looks as designed on any device.\n- Name the file with a date and description: `2026-11-29-job-application-letter.docx`.\n- Before sending: read the whole document once, check names, dates and numbers, and confirm the attachment is the right file.\n- Never send a document with personal data to an untrusted party.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ مستندًا جديدًا في Word أو Google Docs.',
        'اكتب عنوانًا وثلاثة عناوين فرعية.',
        'طبّق نمط Heading 1 وHeading 2 بدل التنسيق اليدوي.',
        'أضف قائمة نقطية بثلاث نقاط.',
        'اضبط تباعد الأسطر على 1.5.',
        'صدّر المستند PDF وافتحه للتأكد.',
      ],
      en: [
        'Create a new document in Word or Google Docs.',
        'Write a title and three subheadings.',
        'Apply Heading 1 and Heading 2 styles instead of manual formatting.',
        'Add a bullet list with three points.',
        'Set line spacing to 1.5.',
        'Export to PDF and open it to check.',
      ],
    },
    example: {
      ar: 'سيرة ذاتية بسيطة: عنوان باسمك، ثم أقسام «الخبرة»، «التعليم»، «المهارات». كل قسم بعنوان فرعي موحّد. تُقرأ في ٣٠ ثانية، وهذا هدفها.',
      en: 'A simple CV: your name as the title, then sections “Experience”, “Education”, “Skills”, each with a consistent subheading. It reads in 30 seconds, which is the point.',
    },
    practice: {
      ar: 'اكتب صفحة واحدة عن نفسك: عنوان، ثلاث فقرات، وقائمة مهارات، ثم صدّرها PDF.',
      en: 'Write one page about yourself: a title, three paragraphs and a skills list, then export it to PDF.',
      items: {
        ar: ['استخدمت الأنماط للعناوين', 'أضفت قائمة نقطية', 'صدّرت PDF وتأكدت من شكله'],
        en: ['I used heading styles', 'I added a bullet list', 'I exported a PDF and checked it'],
      },
    },
    quiz: [
      {
        id: 'prod-01-q1',
        q: { ar: 'لماذا نستخدم الأنماط بدل التنسيق اليدوي؟', en: 'Why use styles instead of manual formatting?' },
        options: [
          { ar: 'لتوفير الوقت فقط', en: 'Only to save time' },
          { ar: 'لاتساق الشكل وسهولة التعديل الشامل والفهرس التلقائي', en: 'For consistency, easy global edits, and an automatic table of contents' },
          { ar: 'لأن التنسيق اليدوي ممنوع', en: 'Because manual formatting is forbidden' },
          { ar: 'لتصغير حجم الملف', en: 'To reduce file size' },
        ],
        answer: [1],
        explain: {
          ar: 'الأنماط تربط الشكل بالمعنى، فيتغيّر كل عنوان مرة واحدة، ويُبنى الفهرس تلقائيًا.',
          en: 'Styles tie appearance to meaning, so all headings change at once and the contents page builds itself.',
        },
      },
      {
        id: 'prod-01-q2',
        q: { ar: 'أي صيغة أفضل لإرسال مستند لجهة لا تعرف برامجها؟', en: 'Best format for sending a document to someone whose software you do not know?' },
        options: [
          { ar: 'docx', en: 'docx' },
          { ar: 'pdf', en: 'pdf' },
          { ar: 'txt', en: 'txt' },
          { ar: 'صورة الشاشة', en: 'A screenshot' },
        ],
        answer: [1],
        explain: {
          ar: 'PDF يظهر كما صُمّم على أي جهاز، ويحفظ التنسيق والخطوط. docx قد يختلف شكله بين البرامج.',
          en: 'PDF looks as designed on any device and preserves layout and fonts. docx can render differently across programs.',
        },
      },
      {
        id: 'prod-01-q3',
        q: { ar: 'ما أفضل ممارسة قبل إرسال مستند مهم؟', en: 'Best practice before sending an important document?' },
        options: [
          { ar: 'إرساله فورًا لتوفير الوقت', en: 'Send it immediately to save time' },
          { ar: 'قراءته كاملًا والتأكد من الأسماء والتواريخ والمرفق', en: 'Read it fully and check names, dates and the attachment' },
          { ar: 'تغيير الخط', en: 'Change the font' },
          { ar: 'إضافة كل الألوان', en: 'Add every colour' },
        ],
        answer: [1],
        explain: {
          ar: 'أغلب أخطاء المستندات أسماء خاطئة أو تاريخ قديم أو مرفق مختلف. مراجعة واحدة تمنعها.',
          en: 'Most document mistakes are a wrong name, an old date, or the wrong attachment. One read-through prevents them.',
        },
      },
    ],
    summary: {
      ar: 'البنية أولًا بالأنماط، ثم تنسيق معتدل، ثم PDF للمشاركة. ومراجعة أخيرة قبل الإرسال تحمي سمعتك.',
      en: 'Structure first with styles, restrained formatting next, then PDF to share. A final read before sending protects your reputation.',
    },
    sources: [GCF_CB, MS_WIN],
    review: 'draft',
  },
  {
    id: 'prod-02',
    pathId: 'digital-productivity',
    moduleId: 'prod-m2',
    order: 2,
    title: { ar: 'الجداول والصيغ الأساسية', en: 'Spreadsheets and basic formulas' },
    description: {
      ar: 'الخلية والصف والعمود، وأربع صيغ تحلّ معظم العمل اليومي: SUM وAVERAGE وIF وCOUNT.',
      en: 'Cells, rows and columns, and four formulas that cover most daily work: SUM, AVERAGE, IF and COUNT.',
    },
    level: 'beginner',
    minutes: 10,
    objectives: {
      ar: ['تتنقل في الخلايا وتكتب صيغة', 'تستخدم SUM وAVERAGE', 'تستخدم IF لقرار بسيط'],
      en: ['Move around cells and write a formula', 'Use SUM and AVERAGE', 'Use IF for a simple decision'],
    },
    sections: [
      {
        heading: { ar: 'الشبكة', en: 'The grid' },
        body: {
          ar: 'الجدول شبكة: **أعمدة** بحروف (A, B, C) و**صفوف** بأرقام (1, 2, 3). التقاطع **خلية** مثل `B3`.\n\nكل صيغة تبدأ بـ`=`. أمثلة:\n\n- `=A1+A2` جمع خليتين.\n- `=SUM(A1:A10)` جمع نطاق كامل.\n- `=AVERAGE(B2:B8)` متوسط.\n- `=MAX(C1:C5)` أكبر قيمة.\n- `=COUNT(A1:A100)` عدد الخلايا الرقمية.\n\n**اسحب مقبض التعبئة** (المربع الصغير في زاوية الخلية) لنسخ الصيغة إلى الصفوف التالية تلقائيًا.',
          en: 'A spreadsheet is a grid: **columns** with letters (A, B, C) and **rows** with numbers (1, 2, 3). The crossing point is a **cell** such as `B3`.\n\nEvery formula starts with `=`. Examples:\n\n- `=A1+A2` adds two cells.\n- `=SUM(A1:A10)` adds a whole range.\n- `=AVERAGE(B2:B8)` averages.\n- `=MAX(C1:C5)` gives the largest value.\n- `=COUNT(A1:A100)` counts numeric cells.\n\n**Drag the fill handle** (the small square at the cell corner) to copy a formula down automatically.',
        },
      },
      {
        heading: { ar: 'صيغة IF', en: 'The IF formula' },
        body: {
          ar: '`=IF(الشرط, قيمة_إن_صح, قيمة_إن_خطأ)`\n\nمثال: `=IF(C2>=50, "ناجح", "راسب")`.\n\nيمكن تركيب شروط: `=IF(C2>=90,"ممتاز",IF(C2>=70,"جيد","يحتاج مراجعة"))`.\n\n**خطأ شائع**: كتابة النص بلا علامات تنصيص. النص دائمًا بين `"` وإلا فُهم كاسم نطاق.',
          en: '`=IF(condition, value_if_true, value_if_false)`\n\nExample: `=IF(C2>=50, "Pass", "Fail")`.\n\nConditions can nest: `=IF(C2>=90,"Excellent",IF(C2>=70,"Good","Needs review"))`.\n\n**Common mistake**: writing text without quotes. Text always goes in `"`, otherwise it is read as a range name.',
        },
      },
      {
        heading: { ar: 'قواعد تمنع الفوضى', en: 'Rules that prevent mess' },
        body: {
          ar: '- **صف عناوين واحد** في الأعلى، بلا خلايا مدمجة.\n- **عمود لكل نوع بيانات**: التاريخ في عمود، المبلغ في عمود.\n- **لا تكتب أرقامًا كنص**: الأرقام محاذاة لليمين افتراضيًا؛ إن ظهرت لليسار فقد تكون نصًا.\n- **بيانات خام في ورقة، وتحليل في ورقة أخرى**.\n- أضف تنسيقًا شرطيًا لتلوين القيم (مثلًا كل درجة أقل من 50 بالأحمر).',
          en: '- **One header row** at the top, with no merged cells.\n- **One column per data type**: dates in one, amounts in another.\n- **Do not store numbers as text**: numbers align right by default; if yours align left they may be text.\n- **Raw data on one sheet, analysis on another**.\n- Add conditional formatting to colour values (for example every score under 50 in red).',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ جدولًا بأعمدة: الاسم، الدرجة، النتيجة.',
        'أدخل خمسة صفوف بيانات.',
        'اكتب =SUM للدرجات في خلية أسفلها.',
        'اكتب =AVERAGE للمتوسط.',
        'أضف عمود النتيجة بصيغة IF.',
        'اسحب الصيغة لبقية الصفوف.',
      ],
      en: [
        'Create a sheet with columns: Name, Score, Result.',
        'Enter five rows of data.',
        'Write =SUM for the scores in a cell below.',
        'Write =AVERAGE for the mean.',
        'Add a Result column with an IF formula.',
        'Drag the formula down the remaining rows.',
      ],
    },
    example: {
      ar: 'مصاريف شهر: عمود التاريخ، عمود البند، عمود المبلغ. أسفل الجدول: `=SUM(C2:C100)` للإجمالي، و`=AVERAGE(C2:C100)` للمتوسط اليومي. هذا كل ما تحتاجه لميزانية بسيطة.',
      en: 'Monthly expenses: a date column, an item column, an amount column. Below the table: `=SUM(C2:C100)` for the total and `=AVERAGE(C2:C100)` for the daily average. That is all a simple budget needs.',
    },
    practice: {
      ar: 'أنشئ جدول مصاريفك لآخر أسبوع، واحسب الإجمالي والمتوسط.',
      en: 'Build a table of your expenses for the last week and calculate total and average.',
      items: {
        ar: ['أنشأت صف عناوين', 'استخدمت SUM', 'استخدمت IF أو AVERAGE'],
        en: ['I created a header row', 'I used SUM', 'I used IF or AVERAGE'],
      },
    },
    quiz: [
      {
        id: 'prod-02-q1',
        q: { ar: 'بماذا تبدأ كل صيغة في الجداول؟', en: 'Every spreadsheet formula starts with:' },
        options: [
          { ar: '=', en: '=' },
          { ar: '#', en: '#' },
          { ar: '+', en: '+' },
          { ar: '!', en: '!' },
        ],
        answer: [0],
        explain: {
          ar: 'علامة = تخبر الجدول أن هذا حساب لا نص. بدونها تُعرض الصيغة كنص عادي.',
          en: 'The = sign tells the sheet this is a calculation, not text. Without it the formula shows as plain text.',
        },
      },
      {
        id: 'prod-02-q2',
        q: { ar: 'ما وظيفة SUM(A1:A10)؟', en: 'What does SUM(A1:A10) do?' },
        options: [
          { ar: 'تجمع الخلايا من A1 إلى A10', en: 'Adds cells A1 to A10' },
          { ar: 'تنسخ الخلايا', en: 'Copies the cells' },
          { ar: 'تحذف النطاق', en: 'Deletes the range' },
          { ar: 'ترتب النطاق', en: 'Sorts the range' },
        ],
        answer: [0],
        explain: {
          ar: 'النقطتان تعنيان نطاقًا من الخلية الأولى إلى الأخيرة، وSUM تجمع قيمها.',
          en: 'The colon means a range from the first cell to the last, and SUM adds their values.',
        },
      },
      {
        id: 'prod-02-q3',
        q: { ar: 'أي صيغة IF صحيحة؟', en: 'Which IF formula is correct?' },
        options: [
          { ar: '=IF(A1>50, ناجح, راسب)', en: '=IF(A1>50, Pass, Fail)' },
          { ar: '=IF(A1>50, "ناجح", "راسب")', en: '=IF(A1>50, "Pass", "Fail")' },
          { ar: 'IF A1>50 THEN ناجح', en: 'IF A1>50 THEN Pass' },
          { ar: '=IF A1>50', en: '=IF A1>50' },
        ],
        answer: [1],
        explain: {
          ar: 'النصوص تحتاج علامات تنصيص، والصيغة تحتاج = وفواصل بين الأجزاء الثلاثة.',
          en: 'Text needs quotes, and the formula needs = and commas between its three parts.',
        },
      },
    ],
    summary: {
      ar: 'الخلية عنوانها عمود وصف. كل صيغة تبدأ بـ=. SUM وAVERAGE وIF تكفي لأغلب العمل، وبنية الجدول النظيفة أهم من الصيغ المعقدة.',
      en: 'A cell is addressed by column and row. Every formula starts with =. SUM, AVERAGE and IF cover most work, and clean structure matters more than complex formulas.',
    },
    sources: [GCF_SHEETS, GCF_CB],
    review: 'draft',
  },
  {
    id: 'prod-03',
    pathId: 'digital-productivity',
    moduleId: 'prod-m3',
    order: 3,
    title: { ar: 'البريد والسحابة والتعاون', en: 'Email, cloud storage and collaboration' },
    description: {
      ar: 'بريد واضح ومهني، تنظيم ملفات على السحابة، وتعاون بلا نسخ متضاربة.',
      en: 'Clear professional email, organised cloud files, and collaboration without conflicting copies.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تكتب بريدًا واضحًا بهيكل ثابت', 'تنظّم ملفاتك على السحابة', 'تشارك ملفًا بصلاحية مناسبة'],
      en: ['Write a clear email with a consistent structure', 'Organise your cloud files', 'Share a file with suitable permission'],
    },
    sections: [
      {
        heading: { ar: 'بريد يُقرأ ويُجاب', en: 'Email that gets read and answered' },
        body: {
          ar: 'الهيكل الذي يعمل:\n\n1. **موضوع محدد**: «طلب موعد اجتماع الخميس» أفضل من «سؤال».\n2. **تحية قصيرة**.\n3. **السبب في أول سطرين**: لا تترك القارئ يبحث عن المطلوب.\n4. **التفاصيل في نقاط**.\n5. **طلب واضح** بما تريده ومتى.\n6. **توقيع** باسمك.\n\nقواعد: لا تُرسل غاضبًا، ولا تكتب بلغة التلميح لما تريده. راجع الاسم والمرفق قبل الإرسال. ولا تضغط روابط مشبوهة في رسائل تطلب كلمة مرور.',
          en: 'The structure that works:\n\n1. **A specific subject**: “Request: meeting Thursday” beats “Question”.\n2. **A short greeting**.\n3. **The reason in the first two lines**: do not make the reader hunt for it.\n4. **Details as bullets**.\n5. **A clear ask**, with what you need and when.\n6. **A signature** with your name.\n\nRules: never send angry, and never hint at what you want. Check the name and the attachment before sending. And do not click suspicious links in messages asking for passwords.',
        },
      },
      {
        heading: { ar: 'السحابة', en: 'The cloud' },
        body: {
          ar: 'التخزين السحابي (Google Drive أو OneDrive) يعني أن ملفاتك على خادم، تصل إليها من أي جهاز. الفوائد: نسخ احتياطي، ومشاركة، وتحرير من الهاتف.\n\n**تنظيم**: مجلدات رئيسية، وأسماء تبدأ بالتاريخ، وعدم ترك الملفات في «الكل». **تنزيل نسخة محلية** للملفات المهمة دوريًا، فالسحابة ليست بديلًا كاملًا عن نسخة احتياطية.',
          en: 'Cloud storage (Google Drive or OneDrive) means your files live on a server you can reach from any device. Benefits: backup, sharing, editing from a phone.\n\n**Organising**: top-level folders, names starting with the date, and no files left in “All”. **Download a local copy** of important files regularly, because the cloud is not a complete substitute for a backup.',
        },
      },
      {
        heading: { ar: 'التعاون والصلاحيات', en: 'Collaboration and permissions' },
        body: {
          ar: 'عند مشاركة ملف، اختر أقل صلاحية تكفي:\n\n- **مشاهد**: يقرأ فقط.\n- **معلّق**: يضيف ملاحظات.\n- **محرّر**: يعدّل.\n\nشارك مع **أشخاص محددين** بدل «أي شخص لديه الرابط» إلا إذا كان الملف عامًا فعلًا. وراجع المشاركات القديمة من وقت لآخر: ملف قديم ما زال مفتوحًا للجميع ثغرة صغيرة.\n\nللتعديل الجماعي: ملف واحد يحرّره الجميع أفضل من ثلاث نسخ تُدمج يدويًا.',
          en: 'When sharing a file, choose the least permission that works:\n\n- **Viewer**: reads only.\n- **Commenter**: adds notes.\n- **Editor**: can change it.\n\nShare with **specific people** rather than “anyone with the link” unless the file really is public. Review old shares now and then: an old file still open to everyone is a small hole.\n\nFor group work: one file everyone edits beats three copies merged by hand.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب بريدًا لطلب موعد، بموضوع محدد وطلب واضح.',
        'أضف مرفقًا وتأكد من اسمه قبل الإرسال.',
        'أنشئ مجلدًا على السحابة باسم «مشروع» وارفع ثلاثة ملفات.',
        'شارك الملف مع شخص بصلاحية مشاهد فقط.',
        'نزّل نسخة محلية في مجلد احتياطي.',
      ],
      en: [
        'Write an email requesting a meeting, with a specific subject and a clear ask.',
        'Add an attachment and check its name before sending.',
        'Create a cloud folder called “project” and upload three files.',
        'Share the file with someone as viewer only.',
        'Download a local copy into a backup folder.',
      ],
    },
    example: {
      ar: 'موضوع: «تسليم مشروع الوحدة الثانية - الأحد ٦ ديسمبر»\n\nمساء الخير،\nأرفق ملف المشروع النهائي بصيغة PDF. أنجزت المتطلبات الثلاثة وأضفت صفحة المصادر.\nهل تحتاج نسخة Word للتعديل؟\n\nشكرًا،\nسارة',
      en: 'Subject: “Unit 2 project submission - Sunday 6 December”\n\nGood evening,\nAttached is the final project as a PDF. All three requirements are done and I added a sources page.\nDo you need a Word copy for editing?\n\nThanks,\nSara',
    },
    practice: {
      ar: 'أرسل لنفسك بريدًا تجريبيًا بموضوع واضح ومرفق، ثم راجعه بعين المستقبل.',
      en: 'Send yourself a test email with a clear subject and an attachment, then read it as the recipient.',
      items: {
        ar: ['كتبت موضوعًا محددًا', 'أضفت مرفقًا وتحققت منه', 'شاركت ملفًا بصلاحية محدودة'],
        en: ['I wrote a specific subject', 'I added and checked an attachment', 'I shared a file with limited permission'],
      },
    },
    quiz: [
      {
        id: 'prod-03-q1',
        q: { ar: 'ما أفضل موضوع بريد؟', en: 'Which subject line is best?' },
        options: [
          { ar: 'سؤال', en: 'Question' },
          { ar: 'طلب موعد اجتماع الخميس ١٠ صباحًا', en: 'Request: meeting Thursday 10am' },
          { ar: 'مرحبا', en: 'Hi' },
          { ar: 'مهم جدًا', en: 'Very important' },
        ],
        answer: [1],
        explain: {
          ar: 'الموضوع المحدد يخبر القارئ بالمحتوى والمطلوب قبل الفتح، فيُجاب أسرع.',
          en: 'A specific subject tells the reader the content and the ask before opening, so it gets answered faster.',
        },
      },
      {
        id: 'prod-03-q2',
        q: { ar: 'أي صلاحية تمنح لشخص يحتاج قراءة الملف فقط؟', en: 'Which permission suits someone who only needs to read a file?' },
        options: [
          { ar: 'محرّر', en: 'Editor' },
          { ar: 'مشاهد', en: 'Viewer' },
          { ar: 'مالك', en: 'Owner' },
          { ar: 'معلّق', en: 'Commenter' },
        ],
        answer: [1],
        explain: {
          ar: 'مشاهد يقرأ بلا تعديل. امنح أقل صلاحية تكفي، وارفعها عند الحاجة فقط.',
          en: 'Viewer reads without editing. Grant the least permission that works and raise it only when needed.',
        },
      },
      {
        id: 'prod-03-q3',
        q: { ar: 'هل السحابة تغني عن النسخ الاحتياطي المحلي؟', en: 'Does the cloud replace a local backup?' },
        options: [
          { ar: 'نعم تمامًا', en: 'Completely' },
          { ar: 'لا، يُفضّل نسخة محلية للملفات المهمة', en: 'No; keep a local copy of important files' },
          { ar: 'نعم إن كان الاشتراك مدفوعًا', en: 'Yes if the plan is paid' },
          { ar: 'لا فرق', en: 'No difference' },
        ],
        answer: [1],
        explain: {
          ar: 'الحساب قد يُغلق أو يُخترق أو تنتهي مساحته. نسخة محلية دورية تحمي من ذلك.',
          en: 'An account can be locked, compromised or run out of space. A periodic local copy protects against that.',
        },
      },
    ],
    summary: {
      ar: 'البريد الواضح يبدأ بموضوع محدد وطلب صريح. السحابة للمشاركة والوصول، لا بديلًا كاملًا عن نسخة محلية. وامنح أقل صلاحية تكفي.',
      en: 'Clear email starts with a specific subject and an explicit ask. The cloud is for sharing and access, not a full replacement for a local copy. Grant the least permission that works.',
    },
    sources: [GCF_NET, GCF_SHEETS, NCSC],
    review: 'draft',
  },
]
