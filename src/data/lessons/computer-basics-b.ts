import type { Lesson } from '../../lib/types'

const GCF_CB = { title: 'GCFGlobal LearnFree — Computer Basics', url: 'https://edu.gcfglobal.org/en/computerbasics/' }
const GCF_OS = { title: 'GCFGlobal LearnFree — Understanding operating systems', url: 'https://edu.gcfglobal.org/en/computerbasics/understanding-operating-systems/1/' }
const MS_WIN = { title: 'Microsoft Learn — Windows documentation', url: 'https://learn.microsoft.com/en-us/windows/' }
const GCF_WIN = { title: 'GCFGlobal LearnFree — Windows Basics', url: 'https://edu.gcfglobal.org/en/windowsbasics/' }
const FE = { title: 'Microsoft Support — File Explorer in Windows', url: 'https://support.microsoft.com/en-us/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1' }
const GCF_NET = { title: 'GCFGlobal LearnFree — Internet Basics', url: 'https://edu.gcfglobal.org/en/internetbasics/' }
const NCSC = { title: 'NCSC — Top tips for staying secure online', url: 'https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online' }
const MDN = { title: 'MDN — Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn' }

export const computerBasicsB: Lesson[] = [
  {
    id: 'cb-07',
    pathId: 'computer-basics',
    moduleId: 'cb-m4',
    order: 7,
    title: { ar: 'أسماء الملفات والامتدادات والتنظيم', en: 'File names, extensions and organisation' },
    description: {
      ar: 'لماذا ينتهي اسم الملف بـ.docx أو .jpg؟ وكيف تسمّي ملفاتك بحيث تجدها بعد سنة؟',
      en: 'Why does a file name end in .docx or .jpg? And how do you name files so you can still find them a year later?',
    },
    level: 'beginner',
    minutes: 7,
    objectives: {
      ar: ['تقرأ امتداد الملف وتعرف نوعه', 'تسمّي الملفات بأسماء واضحة', 'تبني نظام مجلدات بسيطًا يدوم'],
      en: ['Read a file extension and know its type', 'Name files clearly', 'Build a simple folder system that lasts'],
    },
    sections: [
      {
        heading: { ar: 'الامتداد يقول لك نوع الملف', en: 'The extension tells you the type' },
        body: {
          ar: 'الجزء الأخير بعد النقطة في اسم الملف هو **الامتداد**، وهو يخبر النظام بأي برنامج يفتح الملف:\n\n- **.docx / .doc** مستند نصي\n- **.pdf** مستند ثابت العرض يعمل على أي جهاز\n- **.jpg / .png** صور\n- **.mp4** فيديو، **.mp3** صوت\n- **.xlsx / .csv** جداول\n- **.zip** ملف مضغوط يحوي عدة ملفات\n- **.exe** برنامج تثبيت في ويندوز — لا تشغّله إلا من مصدر تثق به\n\n**لا تغيّر الامتداد يدويًا** لتغيير نوع الملف: تغيير `.jpg` إلى `.png` لا يحوّل الصورة، بل يجعلها لا تفتح.',
          en: 'The last part after the dot in a file name is the **extension**, and it tells the system which program opens the file:\n\n- **.docx / .doc** a text document\n- **.pdf** a fixed-layout document that works on any device\n- **.jpg / .png** images\n- **.mp4** video, **.mp3** audio\n- **.xlsx / .csv** spreadsheets\n- **.zip** a compressed file that holds several files\n- **.exe** a Windows installer — only run it from a source you trust\n\n**Do not rename the extension** to change the file type: turning `.jpg` into `.png` does not convert the image, it just stops it opening.',
        },
      },
      {
        heading: { ar: 'أسماء تجدها بعد سنة', en: 'Names you can still find a year later' },
        body: {
          ar: 'الاسم الجيد يجيب على ثلاثة أسئلة: **ماذا**، **متى**، **لمن**. مثال:\n\n- ضعيف: `ملف جديد (3).docx`\n- جيد: `2026-11-29-تقرير-المصروفات-الشهري.docx`\n\nقواعد صغيرة تصنع فرقًا:\n\n- ابدأ التاريخ بصيغة سنة-شهر-يوم لترتيب تلقائي صحيح.\n- استخدم شرطة `-` أو شرطة سفلية `_` بدل المسافات.\n- تجنّب الرموز الغريبة `/ \\ : * ? " < > |` لأنها ممنوعة في أسماء الملفات.',
          en: 'A good name answers three questions: **what**, **when**, **for whom**. For example:\n\n- Weak: `new file (3).docx`\n- Good: `2026-11-29-monthly-expenses-report.docx`\n\nSmall rules that make a difference:\n\n- Start with the date as year-month-day so sorting works automatically.\n- Use `-` or `_` instead of spaces.\n- Avoid the characters `/ \\ : * ? " < > |`, which are not allowed in file names.',
        },
      },
      {
        heading: { ar: 'نظام مجلدات بسيط', en: 'A simple folder system' },
        body: {
          ar: 'لا تحتاج تصنيفًا معقدًا. أربعة إلى ستة مجلدات رئيسية تكفي معظم الناس: عمل، دراسة، مالي، شخصي، صور، أرشيف. داخل كل واحد، سنة أو مشروع.\n\nقاعدة ذهبية: **لا تترك ملفًا على سطح المكتب أكثر من أسبوع.** سطح المكتب مساحة عمل مؤقتة، لا مخزن.',
          en: 'You do not need a complicated taxonomy. Four to six top folders cover most people: Work, Study, Finance, Personal, Photos, Archive. Inside each, a year or a project.\n\nA golden rule: **no file stays on the desktop longer than a week.** The desktop is a workbench, not a store room.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح مجلد المستندات واعرض الملفات.',
        'من قائمة العرض، فعّل خيار إظهار امتدادات أسماء الملفات.',
        'لاحظ امتداد كل ملف ونوعه.',
        'أعد تسمية ملف باسم يبدأ بالتاريخ.',
        'أنشئ مجلدًا للأرشيف وانقل إليه ملفات قديمة.',
      ],
      en: [
        'Open the Documents folder and look at the files.',
        'In the View menu, turn on file name extensions.',
        'Note each file’s extension and type.',
        'Rename a file so the name starts with the date.',
        'Create an Archive folder and move old files into it.',
      ],
    },
    example: {
      ar: 'مجلد صور مرتب هكذا: `2024/رحلة-الإسكندرية`، `2025/عيد-ميلاد`، `2026/تخرج`. بعد سنتين، تجد الصورة في ثوانٍ بدل البحث في مئات الملفات.',
      en: 'A tidy photo folder looks like this: `2024/alexandria-trip`, `2025/birthday`, `2026/graduation`. Two years later you find a photo in seconds instead of searching hundreds of files.',
    },
    practice: {
      ar: 'أعد تسمية ثلاثة ملفات على جهازك بأسماء تبدأ بالتاريخ وتصف المحتوى.',
      en: 'Rename three files on your machine so the names start with the date and describe the content.',
      items: {
        ar: ['فعّلت إظهار الامتدادات', 'أعدت تسمية ثلاثة ملفات', 'نقلت ملفًا قديمًا إلى الأرشيف'],
        en: ['I turned on extensions', 'I renamed three files', 'I moved an old file to the archive'],
      },
    },
    quiz: [
      {
        id: 'cb-07-q1',
        q: { ar: 'ملف باسم report.pdf، ما نوعه؟', en: 'A file named report.pdf is:' },
        options: [
          { ar: 'صورة', en: 'an image' },
          { ar: 'مستند ثابت العرض', en: 'a fixed-layout document' },
          { ar: 'برنامج تثبيت', en: 'an installer' },
          { ar: 'ملف مضغوط', en: 'a compressed file' },
        ],
        answer: [1],
        explain: {
          ar: 'امتداد pdf يعني مستندًا يُعرض كما صُمّم على أي جهاز، ولا يحتاج البرنامج الذي أنشأه.',
          en: 'A pdf extension means a document that shows as designed on any device, without needing the program that created it.',
        },
      },
      {
        id: 'cb-07-q2',
        q: { ar: 'غيّرت امتداد صورة من jpg إلى png. ماذا يحدث؟', en: 'You rename an image from .jpg to .png. What happens?' },
        options: [
          { ar: 'تتحول الصورة إلى صيغة png فعليًا', en: 'The image really converts to PNG' },
          { ar: 'يتغير الاسم فقط وقد لا تفتح الصورة', en: 'Only the name changes; the image may stop opening' },
          { ar: 'تصبح الصورة أصغر', en: 'The image gets smaller' },
          { ar: 'لا شيء يتغير إطلاقًا', en: 'Nothing at all changes' },
        ],
        answer: [1],
        explain: {
          ar: 'الامتداد اسم لا محوّل. التحويل الحقيقي يحتاج برنامجًا يعيد ترميز الصورة.',
          en: 'The extension is a label, not a converter. Real conversion needs a program that re-encodes the image.',
        },
      },
      {
        id: 'cb-07-q3',
        q: { ar: 'أي اسم ملف أفضل؟', en: 'Which file name is better?' },
        options: [
          { ar: 'ملف جديد (3).docx', en: 'new file (3).docx' },
          { ar: '2026-11-29-تقرير-المصروفات.docx', en: '2026-11-29-expenses-report.docx' },
          { ar: 'asdf.docx', en: 'asdf.docx' },
          { ar: 'مهم جدًا.docx', en: 'very important.docx' },
        ],
        answer: [1],
        explain: {
          ar: 'التاريخ أولًا يرتّب الملفات تلقائيًا، والوصف يجعل البحث سهلًا. الأسماء العامة تتكرر وتضيع.',
          en: 'Date first sorts files automatically, and the description makes them searchable. Generic names repeat and get lost.',
        },
      },
    ],
    summary: {
      ar: 'الامتداد يحدد النوع ولا يجب تغييره. الاسم الجيد يبدأ بالتاريخ ويصف المحتوى. نظام مجلدات بسيط أفضل من تصنيف معقّد لا تلتزم به.',
      en: 'The extension sets the type and should not be changed. A good name starts with the date and describes the content. A simple folder system beats a complex one you do not follow.',
    },
    sources: [FE, GCF_CB],
    review: 'draft',
  },
  {
    id: 'cb-08',
    pathId: 'computer-basics',
    moduleId: 'cb-m5',
    order: 8,
    title: { ar: 'الإنترنت والمتصفح', en: 'The internet and the browser' },
    description: {
      ar: 'ما الفرق بين الإنترنت والموقع والمتصفح؟ وكيف تقرأ عنوانًا مثل https://example.com؟',
      en: 'What is the difference between the internet, a website and a browser? And how do you read an address like https://example.com?',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تفرّق بين الإنترنت والموقع والمتصفح', 'تقرأ أجزاء عنوان URL', 'تستخدم التبويبات والمفضلة والبحث'],
      en: ['Separate the internet, a website and a browser', 'Read the parts of a URL', 'Use tabs, bookmarks and search'],
    },
    sections: [
      {
        heading: { ar: 'ثلاثة أشياء مختلفة', en: 'Three different things' },
        body: {
          ar: '- **الإنترنت**: الشبكة العالمية التي تربط الأجهزة ببعضها.\n- **الموقع**: محتوى موجود على جهاز يُسمّى **خادمًا** (server).\n- **المتصفح**: البرنامج على جهازك الذي يطلب هذا المحتوى ويعرضه لك: كروم، إيدج، فايرفوكس، سفاري.\n\nتشبيه: الإنترنت طريق، والموقع بيت على هذا الطريق، والمتصفح السيارة التي توصلك إليه.',
          en: '- **The internet**: the global network connecting devices.\n- **A website**: content stored on a machine called a **server**.\n- **The browser**: the program on your device that requests that content and displays it: Chrome, Edge, Firefox, Safari.\n\nAn analogy: the internet is the road, a website is a house on that road, and the browser is the car that takes you there.',
        },
      },
      {
        heading: { ar: 'كيف تقرأ عنوانًا (URL)', en: 'How to read an address (URL)' },
        body: {
          ar: 'خذ `https://learn.example.com/page?id=5`:\n\n- **https** هو البروتوكول: طريقة النقل. حرف **s** يعني اتصالًا مشفّرًا.\n- **learn.example.com** اسم النطاق. الجزء قبل الأخير (`example`) هو الموقع الحقيقي، و`learn` نطاق فرعي.\n- **/page** مسار الصفحة داخل الموقع.\n- **?id=5** بيانات إضافية تمرَّر للصفحة.\n\n**قاعدة أمان**: عند التحقق من رابط، انظر إلى الجزء الذي قبل أول شرطة بعد `https://`. `paypal.com.secure-login.ru` ليس باي بال، بل موقع على نطاق `secure-login.ru`.',
          en: 'Take `https://learn.example.com/page?id=5`:\n\n- **https** is the protocol: the transport. The **s** means an encrypted connection.\n- **learn.example.com** is the domain name. The part just before the last dot (`example`) is the real site, and `learn` is a subdomain.\n- **/page** is the path inside the site.\n- **?id=5** extra data passed to the page.\n\n**Safety rule**: when checking a link, look at the part right before the first slash after `https://`. `paypal.com.secure-login.ru` is not PayPal; it is a site on the domain `secure-login.ru`.',
        },
      },
      {
        heading: { ar: 'التبويبات والمفضلة', en: 'Tabs and bookmarks' },
        body: {
          ar: '**التبويب** صفحة مفتوحة داخل المتصفح. يمكنك فتح عدة تبويبات والعمل بينها، و**Ctrl+T** يفتح تبويبًا جديدًا و**Ctrl+W** يغلقه و**Ctrl+Shift+T** يعيد آخر تبويب أغلقته بالخطأ.\n\n**المفضلة** (Bookmarks) تحفظ صفحات تعود إليها كثيرًا. نظّمها في مجلدات: عمل، دراسة، أدوات.',
          en: 'A **tab** is an open page inside the browser. You can open several and work between them: **Ctrl+T** opens one, **Ctrl+W** closes one, and **Ctrl+Shift+T** reopens the last one you closed by accident.\n\n**Bookmarks** save pages you return to often. Keep them in folders: Work, Study, Tools.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح المتصفح واكتب في شريط العنوان: example.com',
        'لاحظ القفل بجوار العنوان ومعناه أن الاتصال مشفّر.',
        'افتح تبويبًا جديدًا بـCtrl+T وابحث عن موضوع يهمك.',
        'أضف الصفحة إلى المفضلة في مجلد «أدوات».',
        'أغلق التبويب ثم استعده بـCtrl+Shift+T.',
      ],
      en: [
        'Open the browser and type example.com in the address bar.',
        'Notice the lock icon next to the address; it means the connection is encrypted.',
        'Open a new tab with Ctrl+T and search for a topic you care about.',
        'Bookmark the page into a folder called “Tools”.',
        'Close the tab, then bring it back with Ctrl+Shift+T.',
      ],
    },
    example: {
      ar: 'تلقيت رسالة تقول إن حسابك في البنك موقوف وتطلب الضغط على رابط. الرابط: `bank-login.verify-account.top`. النطاق الحقيقي هو `verify-account.top` وليس بنكك. لا تضغط، وافتح موقع البنك بكتابة عنوانه بنفسك.',
      en: 'You get a message saying your bank account is suspended with a link: `bank-login.verify-account.top`. The real domain is `verify-account.top`, not your bank. Do not click; open the bank’s site by typing its address yourself.',
    },
    practice: {
      ar: 'افتح ثلاثة مواقع تستخدمها، وأضفها إلى المفضلة داخل مجلدات مناسبة.',
      en: 'Open three sites you use and bookmark them into sensible folders.',
      items: {
        ar: ['فتحت تبويبًا جديدًا بلوحة المفاتيح', 'أضفت موقعين إلى المفضلة', 'راجعت عنوان موقع ولاحظت نطاقه'],
        en: ['I opened a new tab with the keyboard', 'I bookmarked two sites', 'I checked a site address and noticed its domain'],
      },
    },
    quiz: [
      {
        id: 'cb-08-q1',
        q: { ar: 'ما الفرق بين المتصفح والإنترنت؟', en: 'What is the difference between a browser and the internet?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: 'المتصفح برنامج على جهازك، والإنترنت شبكة الأجهزة', en: 'The browser is a program on your device; the internet is the network of devices' },
          { ar: 'الإنترنت برنامج والمتصفح شبكة', en: 'The internet is a program and the browser is a network' },
          { ar: 'المتصفح يحتاج اشتراكًا والإنترنت مجاني', en: 'The browser needs a subscription and the internet is free' },
        ],
        answer: [1],
        explain: {
          ar: 'المتصفح تطبيق يعرض المحتوى. الإنترنت هو الشبكة التي يجلب منها المحتوى.',
          en: 'A browser is an app that displays content. The internet is the network the content comes from.',
        },
      },
      {
        id: 'cb-08-q2',
        q: { ar: 'في العنوان https://shop.example.com، ما اسم النطاق الأساسي؟', en: 'In https://shop.example.com, what is the base domain?' },
        options: [
          { ar: 'shop', en: 'shop' },
          { ar: 'example.com', en: 'example.com' },
          { ar: 'https', en: 'https' },
          { ar: 'com.shop', en: 'com.shop' },
        ],
        answer: [1],
        explain: {
          ar: 'الجزء قبل الأخير مع الامتداد هو النطاق: example.com. وshop نطاق فرعي تابع له.',
          en: 'The part just before the final dot plus the suffix is the domain: example.com. “shop” is a subdomain of it.',
        },
      },
      {
        id: 'cb-08-q3',
        q: { ar: 'ماذا يعني الحرف s في https؟', en: 'What does the “s” in https mean?' },
        options: [
          { ar: 'الموقع سريع', en: 'The site is fast' },
          { ar: 'الاتصال مشفّر', en: 'The connection is encrypted' },
          { ar: 'الموقع مجاني', en: 'The site is free' },
          { ar: 'الموقع آمن تمامًا', en: 'The site is completely safe' },
        ],
        answer: [1],
        explain: {
          ar: 'https يعني تشفير النقل بينك وبين الموقع. لكنه لا يعني أن الموقع صادق أو موثوق: مواقع الاحتيال قد تستخدم https أيضًا.',
          en: 'https means the traffic between you and the site is encrypted. It does not mean the site is honest or trustworthy: scam sites use https too.',
        },
      },
    ],
    summary: {
      ar: 'الإنترنت شبكة، والموقع محتوى على خادم، والمتصفح برنامج. اقرأ النطاق الحقيقي في أي رابط قبل النقر، واستخدم التبويبات والمفضلة لتنظيم عملك.',
      en: 'The internet is a network, a website is content on a server, and a browser is a program. Read the real domain before clicking any link, and use tabs and bookmarks to organise your work.',
    },
    sources: [GCF_NET, MDN],
    review: 'draft',
  },
  {
    id: 'cb-09',
    pathId: 'computer-basics',
    moduleId: 'cb-m5',
    order: 9,
    title: { ar: 'البحث الجيد والتنزيل والرفع', en: 'Searching well, downloading and uploading' },
    description: {
      ar: 'كيف تجد ما تريد في أول نتيجة؟ وكيف تنزّل ملفًا بأمان وترفعه إلى موقع؟',
      en: 'How do you find what you want in the first result? And how do you download a file safely and upload it to a site?',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تكتب استعلام بحث دقيقًا', 'تتحقق من مصداقية نتيجة', 'تنزّل وترفع ملفات بأمان'],
      en: ['Write a precise search query', 'Check whether a result is trustworthy', 'Download and upload files safely'],
    },
    sections: [
      {
        heading: { ar: 'البحث مهارة', en: 'Searching is a skill' },
        body: {
          ar: 'كلما كانت كلماتك أدق، كانت النتائج أفضل:\n\n- اكتب ما تريده لا ما تشعر به: «طريقة عمل جدول في Excel» أفضل من «مشكلة في الأوفيس».\n- استخدم علامات الاقتباس للجملة الحرفية: `"الملف غير موجود"`.\n- أضف كلمة `site:` لتحديد موقع: `site:microsoft.com إعدادات الشبكة`.\n- ابحث بالإنجليزية أيضًا: معظم الشروحات التقنية أوسع بالإنجليزية.\n- جرّب صياغات مختلفة بدل تكرار نفس البحث.',
          en: 'The more precise your words, the better the results:\n\n- Write what you want, not how you feel: “how to make a table in Excel” beats “problem with Office”.\n- Use quotes for an exact phrase: `"file not found"`.\n- Add `site:` to limit to one site: `site:microsoft.com network settings`.\n- Search in English too: most technical material is wider in English.\n- Try different wording instead of repeating the same search.',
        },
      },
      {
        heading: { ar: 'هل أثق بهذه النتيجة؟', en: 'Can I trust this result?' },
        body: {
          ar: 'قبل أن تتبع تعليمات من الإنترنت، اسأل:\n\n- من صاحب الموقع؟ هل هو جهة معروفة (مايكروسوفت، MDN، جامعة) أم مدونة مجهولة؟\n- هل التاريخ حديث؟ الشروحات القديمة قد تصف واجهة لم تعد موجودة.\n- هل هناك مصدر آخر يقول نفس الشيء؟\n- هل الموقع يطلب تحميل برنامج «لتشغيل الفيديو» أو «تحديث مشغّل»؟ هذه إشارة خطر شائعة.',
          en: 'Before following instructions from the internet, ask:\n\n- Who owns the site? A known organisation (Microsoft, MDN, a university) or an unknown blog?\n- Is the date recent? Old guides describe interfaces that no longer exist.\n- Does a second source say the same thing?\n- Is the site asking you to download a “video player” or “codec update” to continue? That is a common danger sign.',
        },
      },
      {
        heading: { ar: 'التنزيل والرفع', en: 'Downloading and uploading' },
        body: {
          ar: '**التنزيل** نقل ملف من الإنترنت إلى جهازك، ويذهب عادة إلى مجلد «التنزيلات». **الرفع** نقل ملف من جهازك إلى موقع، مثل إرسال صورة أو تسليم واجب.\n\nقواعد أمان للتنزيل:\n\n- نزّل البرامج من موقع الشركة الرسمي فقط.\n- تجاهل أزرار «تحميل» الكبيرة داخل إعلانات؛ ابحث عن الرابط الحقيقي.\n- ملفات `.exe` و`.msi` و`.zip` تحتاج حذرًا أكبر: افحصها بمضاد الفيروسات.\n- احذف ملفات التنزيلات القديمة لتوفير المساحة.',
          en: '**Downloading** moves a file from the internet to your device, usually into a Downloads folder. **Uploading** moves a file from your device to a site, such as sending a photo or submitting homework.\n\nSafety rules for downloads:\n\n- Get software only from the company’s official site.\n- Ignore big “Download” buttons inside adverts; find the real link.\n- `.exe`, `.msi` and `.zip` files need extra care: scan them with antivirus.\n- Clear old downloads to free space.',
        },
      },
    ],
    steps: {
      ar: [
        'ابحث عن «شرح استخدام مستكشف الملفات» بالعربية ثم بالإنجليزية.',
        'قارن أول نتيجتين: من صاحب كل موقع؟',
        'أضف site:microsoft.com إلى البحث ولاحظ الفرق.',
        'نزّل صورة أو مستندًا صغيرًا من موقع رسمي.',
        'افتح مجلد التنزيلات وحدّد مكان الملف.',
      ],
      en: [
        'Search “how to use file explorer” in English and in Arabic.',
        'Compare the first two results: who owns each site?',
        'Add site:microsoft.com to the search and note the difference.',
        'Download a small image or document from an official site.',
        'Open the Downloads folder and locate the file.',
      ],
    },
    example: {
      ar: 'بحثك: «برنامج تحويل PDF مجاني». أول نتيجة قد تكون موقعًا مليئًا بالإعلانات يطلب تثبيت «أدوات إضافية». الأفضل: استخدم أداة معروفة أو ميزة موجودة في متصفحك أو نظامك بدل تثبيت برنامج مجهول.',
      en: 'Your search: “free PDF converter”. The first result may be an ad-heavy site that wants to install “extra tools”. Better: use a known tool, or a feature already in your browser or system, instead of installing an unknown program.',
    },
    practice: {
      ar: 'ابحث عن سؤال تقني يهمك، واكتب مصدرين مختلفين وتحقق من صاحب كل موقع.',
      en: 'Search a technical question you care about, note two different sources, and check who owns each site.',
      items: {
        ar: ['استخدمت علامات الاقتباس أو site:', 'قارنت مصدرين', 'نزّلت ملفًا من موقع رسمي'],
        en: ['I used quotes or site:', 'I compared two sources', 'I downloaded a file from an official site'],
      },
    },
    quiz: [
      {
        id: 'cb-09-q1',
        q: { ar: 'ما وظيفة site: في البحث؟', en: 'What does site: do in a search?' },
        options: [
          { ar: 'تبحث في كل المواقع', en: 'Searches every site' },
          { ar: 'تحصر النتائج في موقع معيّن', en: 'Limits results to one site' },
          { ar: 'تفتح الموقع الأول', en: 'Opens the first site' },
          { ar: 'تحذف النتائج القديمة', en: 'Removes old results' },
        ],
        answer: [1],
        explain: {
          ar: 'مثال: `site:microsoft.com شبكة` يعرض نتائج من موقع مايكروسوفت فقط، وهذا مفيد للوصول للتوثيق الرسمي.',
          en: 'For example `site:microsoft.com network` shows results only from Microsoft, which is useful for reaching official documentation.',
        },
      },
      {
        id: 'cb-09-q2',
        q: { ar: 'موقع يطلب تنزيل «مشغّل فيديو» لمشاهدة مقطع عادي. ما الأرجح؟', en: 'A site asks you to download a “video player” to watch a normal clip. Most likely?' },
        options: [
          { ar: 'أمر طبيعي في كل المواقع', en: 'Normal on every site' },
          { ar: 'إشارة خطر محتملة', en: 'A possible danger sign' },
          { ar: 'تحسين لجودة الصوت', en: 'An audio quality upgrade' },
          { ar: 'مطلوب من مزوّد الإنترنت', en: 'Required by your internet provider' },
        ],
        answer: [1],
        explain: {
          ar: 'المتصفحات الحديثة تعرض الفيديو دون إضافات. طلب تنزيل مشغّل من موقع مجهول أسلوب شائع لتوزيع برامج ضارة.',
          en: 'Modern browsers play video without add-ons. Asking for a player download from an unknown site is a common way to distribute malware.',
        },
      },
      {
        id: 'cb-09-q3',
        q: { ar: 'أي ملف يحتاج حذرًا أكبر عند تنزيله؟', en: 'Which download needs the most caution?' },
        options: [
          { ar: 'صورة jpg', en: 'A jpg image' },
          { ar: 'ملف exe', en: 'An exe file' },
          { ar: 'مستند pdf', en: 'A pdf document' },
          { ar: 'ملف نصي txt', en: 'A txt file' },
        ],
        answer: [1],
        explain: {
          ar: 'ملف exe برنامج قابل للتشغيل ويمكن أن ينفّذ أي شيء على جهازك. نزّله فقط من مصدر رسمي وتأكد منه.',
          en: 'An exe is an executable program that can do anything on your machine. Only get it from an official source and verify it.',
        },
      },
    ],
    summary: {
      ar: 'البحث الدقيق يوصل أسرع. تحقق من صاحب الموقع وتاريخه. نزّل من المصادر الرسمية واحذر ملفات التشغيل.',
      en: 'Precise searching gets you there faster. Check who owns a site and when it was written. Download from official sources and be careful with executables.',
    },
    sources: [GCF_NET, NCSC],
    review: 'draft',
  },
  {
    id: 'cb-10',
    pathId: 'computer-basics',
    moduleId: 'cb-m6',
    order: 10,
    title: { ar: 'كلمات المرور والتصيّد والأمان', en: 'Passwords, phishing and staying safe' },
    description: {
      ar: 'كيف تصنع كلمة مرور قوية وتتذكرها، وكيف تكتشف رسالة تصيّد قبل أن تضغط؟',
      en: 'How to make a strong password you can remember, and how to spot a phishing message before you click.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تصنع كلمة مرور قوية', 'تستخدم مدير كلمات مرور والتحقق بخطوتين', 'تكتشف علامات رسالة تصيّد'],
      en: ['Create a strong password', 'Use a password manager and two-factor authentication', 'Recognise the signs of a phishing message'],
    },
    sections: [
      {
        heading: { ar: 'ما يجعل كلمة المرور قوية', en: 'What makes a password strong' },
        body: {
          ar: 'الطول أهم من التعقيد. كلمة من **أربع كلمات عشوائية** أطول وأقوى من كلمة قصيرة مليئة بالرموز. تجنّب: اسمك، تاريخ ميلادك، `123456`، `password`، أو نفس كلمة المرور لكل الحسابات.\n\n**القاعدة الأهم**: كلمة مرور مختلفة لكل حساب مهم. لأن تسريب موقع صغير لا يجب أن يفتح بريدك وحسابك البنكي.',
          en: 'Length matters more than complexity. **Four random words** make a longer, stronger password than a short string full of symbols. Avoid: your name, your birthday, `123456`, `password`, or the same password everywhere.\n\n**The most important rule**: a different password for each important account. A leak at a small site must not open your email and your bank.',
        },
      },
      {
        heading: { ar: 'أدوات تساعدك', en: 'Tools that help' },
        body: {
          ar: '- **مدير كلمات المرور**: برنامج يحفظ كلماتك المشفّرة ويولّد كلمات قوية. تحتاج أن تحفظ كلمة مرور رئيسية واحدة قوية.\n- **التحقق بخطوتين (2FA)**: بعد كلمة المرور، رمز إضافي من تطبيق أو رسالة. حتى لو سُرقت كلمة المرور، لا يدخل أحد بلا الرمز.\n- **تنبيهات تسجيل الدخول**: فعّلها لتعرف إذا دخل أحد لحسابك.',
          en: '- **A password manager**: stores your passwords encrypted and generates strong ones. You only memorise one strong master password.\n- **Two-factor authentication (2FA)**: after the password, an extra code from an app or message. Even if the password leaks, nobody gets in without the code.\n- **Login alerts**: turn them on to know when someone signs in.',
        },
      },
      {
        heading: { ar: 'كيف تكتشف التصيّد', en: 'How to spot phishing' },
        body: {
          ar: 'رسالة تصيّد تحاول أن تجعلك تتصرف بسرعة أو خوف. علامات متكررة:\n\n- **استعجال**: «حسابك سيُغلق خلال ٢٤ ساعة».\n- **رابط غريب**: النطاق ليس نطاق الجهة الحقيقية.\n- **طلب معلومات**: كلمة المرور، رمز التحقق، أو بيانات البطاقة — لا تطلبها الجهات الرسمية في رسالة.\n- **أخطاء ولغة ركيكة** أو تحية عامة «عزيزي العميل».\n- **مرفق غير متوقع** مثل فاتورة لم تطلبها.\n\n**القاعدة الذهبية**: لا تضغط على الرابط. افتح موقع الجهة بنفسك من المتصفح أو من تطبيقها الرسمي.',
          en: 'A phishing message tries to make you act fast or out of fear. Repeated signs:\n\n- **Urgency**: “your account closes in 24 hours”.\n- **A strange link**: the domain is not the real organisation’s.\n- **Asking for information**: a password, verification code, or card details — real organisations do not ask in a message.\n- **Errors and clumsy language**, or a generic “Dear customer”.\n- **An unexpected attachment**, such as an invoice you never asked for.\n\n**The golden rule**: do not click the link. Open the organisation’s site yourself from the browser or its official app.',
        },
      },
    ],
    steps: {
      ar: [
        'اختر حسابًا مهمًا واحدًا لديك.',
        'أنشئ له كلمة مرور جديدة من أربع كلمات غير مترابطة.',
        'فعّل التحقق بخطوتين إن كان متاحًا.',
        'راجع رسائلك القديمة وابحث عن رسالة تصيّد محتملة.',
        'احفظ كلماتك في مدير كلمات مرور أو في مكان آمن خارج الجهاز.',
      ],
      en: [
        'Pick one important account.',
        'Create a new password from four unrelated words.',
        'Turn on two-factor authentication if available.',
        'Look through old messages for a possible phishing attempt.',
        'Store passwords in a manager or somewhere safe off the device.',
      ],
    },
    example: {
      ar: 'رسالة: «عزيزي العميل، تم إيقاف حسابك. اضغط هنا للتحقق: bit.ly/xxxx». النطاق مختصر ومجهول، والرسالة تستعجل. الخطوة الصحيحة: افتح تطبيق البنك أو اكتب عنوانه بنفسك، واتصل بالجهة إن استمر القلق.',
      en: 'A message: “Dear customer, your account is suspended. Verify here: bit.ly/xxxx”. The domain is a shortener, the tone is urgent. The right move: open the bank’s app or type its address yourself, and call them if you are still worried.',
    },
    practice: {
      ar: 'راجع كلمات مرورك: هل تشترك كلمتان في حسابين مهمين؟ غيّر واحدة اليوم.',
      en: 'Review your passwords: do two important accounts share one? Change one today.',
      items: {
        ar: ['أنشأت كلمة مرور طويلة جديدة', 'فعّلت التحقق بخطوتين لحساب واحد', 'فحصت رسالة مشبوهة دون النقر على رابطها'],
        en: ['I created a new long password', 'I enabled 2FA on one account', 'I checked a suspicious message without clicking its link'],
      },
    },
    quiz: [
      {
        id: 'cb-10-q1',
        q: { ar: 'أي كلمة مرور أقوى؟', en: 'Which password is stronger?' },
        options: [
          { ar: 'Ahmed2010!', en: 'Ahmed2010!' },
          { ar: 'قهوة-شمس-باب-حجر', en: 'coffee-sun-door-stone' },
          { ar: '12345678', en: '12345678' },
          { ar: 'password1', en: 'password1' },
        ],
        answer: [1],
        explain: {
          ar: 'أربع كلمات غير مترابطة تعطي طولًا كبيرًا يصعب تخمينه. الأسماء والتواريخ والأرقام المتسلسلة تُخمَّن بسرعة.',
          en: 'Four unrelated words give a length that is hard to guess. Names, dates and sequences are guessed quickly.',
        },
      },
      {
        id: 'cb-10-q2',
        q: { ar: 'لماذا نستخدم كلمة مرور مختلفة لكل حساب؟', en: 'Why use a different password for each account?' },
        options: [
          { ar: 'لأن النظام يمنع التكرار', en: 'Because systems forbid repeats' },
          { ar: 'حتى لا يفتح تسريب موقع واحد بقية حساباتك', en: 'So one site’s leak does not open your other accounts' },
          { ar: 'لتذكّرها أسرع', en: 'To remember them faster' },
          { ar: 'لتوفير مساحة التخزين', en: 'To save storage space' },
        ],
        answer: [1],
        explain: {
          ar: 'التسريبات تحدث في مواقع صغيرة وضعيفة. إذا كانت كلمة المرور نفسها في البنك، يصبح التسريب الصغير مشكلة كبيرة.',
          en: 'Leaks happen at small, weak sites. If the same password protects your bank, a small leak becomes a big problem.',
        },
      },
      {
        id: 'cb-10-q3',
        q: { ar: 'رسالة تطلب رمز التحقق الذي وصلك للتو. ما التصرف الصحيح؟', en: 'A message asks for the verification code you just received. What is right?' },
        options: [
          { ar: 'أرسله، فقد يكون من الدعم', en: 'Send it; it might be support' },
          { ar: 'لا ترسله، هذه علامة تصيّد', en: 'Do not send it; this is a phishing sign' },
          { ar: 'أرسل نصفه فقط', en: 'Send half of it' },
          { ar: 'أرسله بعد ساعة', en: 'Send it an hour later' },
        ],
        answer: [1],
        explain: {
          ar: 'رمز التحقق مفتاح حسابك. لا جهة رسمية تطلبه منك في رسالة. من يطلبه يحاول الدخول بحسابك في تلك اللحظة.',
          en: 'A verification code is the key to your account. No legitimate organisation asks for it in a message. Whoever asks is trying to sign in as you right then.',
        },
      },
    ],
    summary: {
      ar: 'كلمة مرور طويلة ومختلفة لكل حساب، مع تحقق بخطوتين، تحمي معظم حساباتك. ولا تضغط رابطًا يطلب معلومات؛ افتح الموقع بنفسك.',
      en: 'Long, unique passwords plus two-factor authentication protect most of your accounts. And never click a link asking for information; open the site yourself.',
    },
    sources: [NCSC, GCF_CB],
    review: 'draft',
  },
  {
    id: 'cb-11',
    pathId: 'computer-basics',
    moduleId: 'cb-m7',
    order: 11,
    title: { ar: 'تثبيت التطبيقات وتحديثها بأمان', en: 'Installing, removing and updating apps safely' },
    description: {
      ar: 'من أين تحصل على البرامج؟ وكيف تحذف ما لا تحتاجه وتحدّث الباقي؟',
      en: 'Where do programs come from? How do you remove what you do not need and keep the rest updated?',
    },
    level: 'beginner',
    minutes: 7,
    objectives: {
      ar: ['تثبت برنامجًا من مصدر رسمي', 'تحذف برنامجًا بالطريقة الصحيحة', 'تفهم لماذا التحديثات مهمة'],
      en: ['Install a program from an official source', 'Remove a program properly', 'Understand why updates matter'],
    },
    sections: [
      {
        heading: { ar: 'من أين تأتي البرامج', en: 'Where programs come from' },
        body: {
          ar: 'أفضل المصادر بالترتيب:\n\n1. **متجر النظام**: متجر مايكروسوفت في ويندوز، أو متجر التطبيقات على الهاتف. يُفحص ويثبّت ويحدّث تلقائيًا.\n2. **الموقع الرسمي للشركة** التي تصنع البرنامج.\n3. **مدير حزم** إن كنت تعرف ما تفعله.\n\nتجنّب مواقع «تحميل مجاني» التي تعرض برامج مكركة أو أزرار تنزيل متعددة؛ هي أشهر طريق للبرمجيات الضارة.',
          en: 'Best sources, in order:\n\n1. **The system store**: Microsoft Store on Windows, or the app store on a phone. It is checked, installs, and updates automatically.\n2. **The official website** of the company that makes the program.\n3. **A package manager**, if you know what you are doing.\n\nAvoid “free download” sites offering cracked software or several download buttons; they are the most common route for malware.',
        },
      },
      {
        heading: { ar: 'الحذف الصحيح', en: 'Removing properly' },
        body: {
          ar: 'لا تحذف مجلد البرنامج يدويًا؛ فقد تبقى بقايا في النظام. الطريقة الصحيحة: **الإعدادات ← التطبيقات ← التطبيقات المثبتة ← اختيار البرنامج ← إلغاء التثبيت**.\n\nبعد الحذف، أعد تشغيل الجهاز مرة، ثم احذف اختصارات سطح المكتب إن بقيت.',
          en: 'Do not just delete the program’s folder; leftovers stay in the system. The right way: **Settings → Apps → Installed apps → choose the app → Uninstall**.\n\nAfter removing, restart once, then delete any leftover desktop shortcuts.',
        },
      },
      {
        heading: { ar: 'التحديثات ليست إزعاجًا', en: 'Updates are not a nuisance' },
        body: {
          ar: 'معظم تحديثات الأمان تسدّ ثغرات اكتُشفت. تأجيلها يترك بابًا مفتوحًا. فعّل التحديث التلقائي، وأعد التشغيل عندما يطلب النظام ذلك بدل تأجيله أسابيع.\n\nالتحديثات تشمل: نظام التشغيل، المتصفح، التطبيقات، ومضاد الفيروسات إن استخدمت واحدًا.',
          en: 'Most security updates close holes that have been discovered. Delaying them leaves a door open. Turn on automatic updates and restart when the system asks, instead of postponing for weeks.\n\nUpdates cover: the operating system, the browser, your apps, and antivirus if you use one.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح الإعدادات ثم التطبيقات وشاهد قائمة البرامج المثبتة.',
        'اختر برنامجًا لا تستخدمه وألغِ تثبيته.',
        'أعد تشغيل الجهاز.',
        'افتح إعدادات التحديث وتحقق من وجود تحديثات معلّقة.',
        'ثبّت تحديثًا واحدًا على الأقل ثم أعد التشغيل.',
      ],
      en: [
        'Open Settings, then Apps, and look at the installed list.',
        'Choose a program you do not use and uninstall it.',
        'Restart the machine.',
        'Open update settings and check for pending updates.',
        'Install at least one update and restart.',
      ],
    },
    example: {
      ar: 'جهازك بطيء والقرص ممتلئ. قبل شراء قرص جديد: احذف ثلاثة برامج لا تستخدمها، وامسح مجلد التنزيلات، وأفرّغ سلة المحذوفات. غالبًا ستحصل على مساحة كافية.',
      en: 'Your machine is slow and the disk is full. Before buying a new drive: remove three programs you do not use, clear Downloads, and empty the Recycle Bin. That is often enough space.',
    },
    practice: {
      ar: 'احذف برنامجًا واحدًا لا تحتاجه، وتحقق من التحديثات.',
      en: 'Remove one program you do not need, and check for updates.',
      items: {
        ar: ['ألغيت تثبيت برنامج من الإعدادات', 'فحصت التحديثات', 'أعدت تشغيل الجهاز'],
        en: ['I uninstalled a program from Settings', 'I checked for updates', 'I restarted the machine'],
      },
    },
    quiz: [
      {
        id: 'cb-11-q1',
        q: { ar: 'ما أفضل مكان لتنزيل برنامج؟', en: 'Best place to get a program?' },
        options: [
          { ar: 'موقع تحميل مجاني مشهور', en: 'A popular free-download site' },
          { ar: 'الموقع الرسمي للشركة أو متجر النظام', en: 'The company’s official site or the system store' },
          { ar: 'رابط في رسالة مجهولة', en: 'A link in an unknown message' },
          { ar: 'من ذاكرة USB من صديق', en: 'A USB stick from a friend' },
        ],
        answer: [1],
        explain: {
          ar: 'المصدر الرسمي أو المتجر يضمن أن الملف هو البرنامج نفسه لا نسخة معدّلة.',
          en: 'The official source or the store ensures the file is the real program, not a modified copy.',
        },
      },
      {
        id: 'cb-11-q2',
        q: { ar: 'كيف تحذف برنامجًا بشكل صحيح؟', en: 'How do you remove a program properly?' },
        options: [
          { ar: 'احذف مجلد البرنامج من القرص', en: 'Delete its folder from the drive' },
          { ar: 'من الإعدادات ← التطبيقات ← إلغاء التثبيت', en: 'Settings → Apps → Uninstall' },
          { ar: 'أعد تسمية مجلده', en: 'Rename its folder' },
          { ar: 'انقل مجلده إلى سلة المحذوفات', en: 'Move its folder to the Recycle Bin' },
        ],
        answer: [1],
        explain: {
          ar: 'الحذف من الإعدادات يزيل ملفات البرنامج وسجلاته في النظام. حذف المجلد يدويًا يترك بقايا.',
          en: 'Uninstalling from Settings removes the program files and its system entries. Deleting the folder by hand leaves leftovers.',
        },
      },
      {
        id: 'cb-11-q3',
        q: { ar: 'لماذا نثبّت تحديثات الأمان؟', en: 'Why install security updates?' },
        options: [
          { ar: 'لتغيير شكل النظام فقط', en: 'Only to change how the system looks' },
          { ar: 'لسدّ ثغرات معروفة يمكن استغلالها', en: 'To close known holes that can be exploited' },
          { ar: 'لتسريع الإنترنت', en: 'To speed up the internet' },
          { ar: 'لتوفير البطارية', en: 'To save battery' },
        ],
        answer: [1],
        explain: {
          ar: 'الثغرة المكتشفة تصبح معروفة للمهاجمين. التحديث يغلقها، والتأجيل يبقي الجهاز عرضة.',
          en: 'A discovered hole becomes known to attackers. The update closes it; delaying keeps the machine exposed.',
        },
      },
    ],
    summary: {
      ar: 'ثبّت من المتجر أو الموقع الرسمي، واحذف من الإعدادات لا من المجلدات، وحدّث بانتظام. معظم البطء يُحلّ بالتنظيف لا بجهاز جديد.',
      en: 'Install from the store or the official site, uninstall from Settings rather than folders, and update regularly. Most slowness is fixed by tidying, not by a new machine.',
    },
    sources: [MS_WIN, NCSC],
    review: 'draft',
  },
  {
    id: 'cb-12',
    pathId: 'computer-basics',
    moduleId: 'cb-m8',
    order: 12,
    title: { ar: 'تقييم مهارات الحاسوب', en: 'Computer skills assessment' },
    description: {
      ar: 'درس مراجعة عملي: مهام حقيقية تنفّذها لتتأكد أنك أتقنت أساسيات المسار.',
      en: 'A practical review lesson: real tasks you carry out to confirm you have mastered the basics of this path.',
    },
    level: 'beginner',
    minutes: 12,
    objectives: {
      ar: ['تنفّذ سلسلة مهام كاملة على جهازك', 'تتعامل مع مشكلة بسيطة بثقة', 'تعرف الخطوة التالية في رحلتك'],
      en: ['Carry out a full set of tasks on your machine', 'Handle a simple problem confidently', 'Know your next step in the journey'],
    },
    sections: [
      {
        heading: { ar: 'مهمة شاملة', en: 'The full task' },
        body: {
          ar: 'هذه ليست أسئلة نظرية. نفّذ المهام على جهازك بالترتيب، فهي تجمع كل ما تعلمته:\n\n1. أنشئ على سطح المكتب مجلدًا باسم «اختبار-المهارات».\n2. ابحث في الإنترنت عن «شرح مستكشف الملفات» واحفظ النتيجة في المفضلة داخل مجلد «أدوات».\n3. أنشئ ملفًا نصيًا داخل المجلد واكتب فيه ثلاث جمل عن نفسك، ثم احفظه باسم يبدأ بتاريخ اليوم.\n4. انسخ الملف إلى مجلد المستندات، ثم احذف النسخة من سطح المكتب واستعدها من سلة المحذوفات.\n5. افتح إدارة المهام ولاحظ البرامج التي تستهلك الذاكرة.\n6. أعد تشغيل الجهاز وتأكد أن كل شيء ما زال في مكانه.',
          en: 'These are not theory questions. Do the tasks on your machine in order; they bring together everything you learned:\n\n1. Create a folder on the desktop called “skills-test”.\n2. Search the web for “file explorer explained” and bookmark the result in a folder called “Tools”.\n3. Create a text file inside the folder, write three sentences about yourself, and save it with a name that starts with today’s date.\n4. Copy the file to Documents, then delete the desktop copy and restore it from the Recycle Bin.\n5. Open Task Manager and note which programs are using memory.\n6. Restart the machine and confirm everything is still where you left it.',
        },
      },
      {
        heading: { ar: 'عندما تتعطّل خطوة', en: 'When a step goes wrong' },
        body: {
          ar: 'لا شيء يعمل من أول مرة دائمًا. اطلب من نفسك ثلاثة أسئلة قبل أن تطلب المساعدة:\n\n- **ماذا توقعت أن يحدث؟ وماذا حدث فعلًا؟**\n- **هل جرّبت إغلاق البرنامج وفتحه، أو إعادة التشغيل؟**\n- **هل جرّبت البحث عن نص رسالة الخطأ كما هو؟**\n\nهذه الأسئلة الثلاثة تحلّ أغلب مشكلات المبتدئين، وتجعلك قادرًا على شرح المشكلة بوضوح لمن يساعدك.',
          en: 'Nothing works first time, every time. Ask yourself three questions before asking for help:\n\n- **What did I expect to happen? What actually happened?**\n- **Have I tried closing and reopening the app, or restarting?**\n- **Have I searched for the error message exactly as written?**\n\nThese three questions solve most beginner problems and let you describe the issue clearly to anyone helping you.',
        },
      },
      {
        heading: { ar: 'ما بعد هذا المسار', en: 'What comes next' },
        body: {
          ar: 'إذا أنجزت المهام أعلاه، فأنت تستخدم الحاسوب بثقة كافية للبدء في التخصص. الخطوة الطبيعية:\n\n- **مهارات ويندوز** لتعميق العمل داخل النظام.\n- **تطوير الويب** إن كنت تريد صناعة شيء تراه على الشاشة.\n- **بايثون** إن كنت تحب التفكير المنطقي خطوة بخطوة.\n\nولا تنسَ أن تجرّب **محاكي الكمبيوتر** في التطبيق: يمكنك التدرب على الملفات والمجلدات دون أي خطر.',
          en: 'If you finished the tasks above, you use a computer confidently enough to specialise. Natural next steps:\n\n- **Windows Skills** to go deeper inside the system.\n- **Web Development** if you want to make something you can see on screen.\n- **Python** if you enjoy step-by-step logical thinking.\n\nAnd do try the **computer simulator** in the app: you can practise files and folders with zero risk.',
        },
      },
    ],
    steps: {
      ar: ['نفّذ المهام الست بالترتيب', 'سجّل ما تعطّل وما حلّه', 'اكتب في نهاية التمرين جملة واحدة عن أصعب خطوة'],
      en: ['Do the six tasks in order', 'Note what went wrong and what fixed it', 'Write one sentence at the end about the hardest step'],
    },
    practice: {
      ar: 'نفّذ المهام الست كاملة، ثم عُد إلى هذا الدرس واضغط «أنهيت هذا الدرس».',
      en: 'Complete all six tasks, then come back to this lesson and tap “Mark lesson complete”.',
      items: {
        ar: ['أنشأت المجلد والملف', 'نسخت وحذفت واستعدت', 'أعدت تشغيل الجهاز وتأكدت من الملفات'],
        en: ['I created the folder and file', 'I copied, deleted and restored', 'I restarted and checked the files'],
      },
    },
    quiz: [
      {
        id: 'cb-12-q1',
        q: { ar: 'ملف اختفى من سطح المكتب بعد إعادة التشغيل. أين تبحث أولًا؟', en: 'A file vanished from the desktop after a restart. Where do you look first?' },
        options: [
          { ar: 'في سلة المحذوفات', en: 'The Recycle Bin' },
          { ar: 'في مجلد المستندات أو مجلد سطح المكتب داخل حسابك', en: 'Documents or the Desktop folder inside your user account' },
          { ar: 'أعيد تثبيت النظام', en: 'Reinstall the system' },
          { ar: 'أشتري قرصًا جديدًا', en: 'Buy a new drive' },
        ],
        answer: [1],
        explain: {
          ar: 'سطح المكتب مجلد داخل حسابك، ومسار الملف قد يكون هناك. البحث في المستكشف أسرع من أي إجراء كبير.',
          en: 'The desktop is a folder inside your account and the file may be there. Searching in Explorer beats any drastic step.',
        },
      },
      {
        id: 'cb-12-q2',
        q: { ar: 'برنامج لا يفتح ويعطي رسالة خطأ. ما أفضل خطوة أولى؟', en: 'An app will not open and shows an error. Best first step?' },
        options: [
          { ar: 'ابحث عن نص رسالة الخطأ نفسه', en: 'Search for the exact error text' },
          { ar: 'احذف كل ملفاتك', en: 'Delete all your files' },
          { ar: 'غيّر نظام التشغيل', en: 'Change the operating system' },
          { ar: 'اترك الجهاز أسبوعًا', en: 'Leave it for a week' },
        ],
        answer: [0],
        explain: {
          ar: 'نص الخطأ مفتاح الحل. البحث عنه حرفيًا يعرض حالات مشابهة وحلولًا مجرّبة.',
          en: 'The error text is the key. Searching it exactly shows similar cases and tried solutions.',
        },
      },
      {
        id: 'cb-12-q3',
        q: { ar: 'أي مسار يناسب من يحب صناعة شيء مرئي على الشاشة؟', en: 'Which path suits someone who likes building something visible on screen?' },
        options: [
          { ar: 'مهارات ويندوز', en: 'Windows Skills' },
          { ar: 'تطوير الويب', en: 'Web Development' },
          { ar: 'الإنتاجية الرقمية', en: 'Digital Productivity' },
          { ar: 'أساسيات علوم الحاسب', en: 'CS Fundamentals' },
        ],
        answer: [1],
        explain: {
          ar: 'تطوير الويب ينتج صفحات تراها فورًا في المتصفح، وهذا يجذب من يحب النتيجة المرئية السريعة.',
          en: 'Web development produces pages you see immediately in the browser, which appeals to people who like fast visual results.',
        },
      },
    ],
    summary: {
      ar: 'أنهيت أساسيات الحاسوب. أصبحت تعرف الملفات والمجلدات والإنترنت والأمان، وتعرف كيف تسأل سؤالًا يحلّ المشكلة.',
      en: 'You finished Computer Basics. You now know files, folders, the internet and safety, and how to ask a question that solves the problem.',
    },
    sources: [GCF_CB, GCF_WIN, NCSC],
    review: 'draft',
  },
]
