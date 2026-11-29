import type { Lesson } from '../../lib/types'

const GCF_WIN = { title: 'GCFGlobal LearnFree — Windows Basics', url: 'https://edu.gcfglobal.org/en/windowsbasics/' }
const MS_WIN = { title: 'Microsoft Learn — Windows documentation', url: 'https://learn.microsoft.com/en-us/windows/' }
const FE = { title: 'Microsoft Support — File Explorer in Windows', url: 'https://support.microsoft.com/en-us/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1' }
const KEYS = { title: 'Microsoft Support — Keyboard shortcuts in Windows', url: 'https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec' }
const NCSC = { title: 'NCSC — Top tips for staying secure online', url: 'https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online' }

export const windowsLessons: Lesson[] = [
  {
    id: 'win-01',
    pathId: 'windows-skills',
    moduleId: 'win-m1',
    order: 1,
    title: { ar: 'واجهة ويندوز: ابدأ وشريط المهام', en: 'The Windows interface: Start and the taskbar' },
    description: {
      ar: 'خريطة ويندوز في درس واحد: قائمة ابدأ، شريط المهام، الإشعارات، وأماكن الأشياء التي تحتاجها.',
      en: 'A map of Windows in one lesson: the Start menu, taskbar, notifications, and where the things you need live.',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تتنقل في قائمة ابدأ بكفاءة', 'تخصص شريط المهام', 'تصل إلى الإعدادات بسرعة'],
      en: ['Navigate the Start menu efficiently', 'Customise the taskbar', 'Reach Settings quickly'],
    },
    sections: [
      {
        heading: { ar: 'قائمة ابدأ', en: 'The Start menu' },
        body: {
          ar: 'اضغط زر Windows أو مفتاح **Win** في لوحة المفاتيح. ستجد:\n\n- **شريط البحث** في الأعلى: أسرع طريق لأي برنامج أو ملف أو إعداد.\n- **المثبّتة**: أيقونات لبرامجك المتكررة.\n- **كل التطبيقات**: القائمة الكاملة مرتبة أبجديًا.\n- **الحساب والطاقة** في الأسفل: تسجيل الخروج، إعادة التشغيل، إيقاف التشغيل.\n\nملاحظة: ويندوز 11 يضع هذه العناصر في المنتصف، وويندوز 10 على اليسار، لكن الأسماء والوظائف واحدة.',
          en: 'Press the Windows button or the **Win** key. You will find:\n\n- **Search bar** at the top: the fastest route to any program, file or setting.\n- **Pinned**: icons for the apps you use often.\n- **All apps**: the full alphabetical list.\n- **Account and power** at the bottom: sign out, restart, shut down.\n\nNote: Windows 11 centres these elements and Windows 10 places them on the left, but the names and functions are the same.',
        },
      },
      {
        heading: { ar: 'شريط المهام', en: 'The taskbar' },
        body: {
          ar: 'شريط المهام يعرض: زر ابدأ، البحث، **عرض المهام** (كل النوافذ في مشهد واحد)، أيقونات البرامج المفتوحة، ثم منطقة الإشعارات على الطرف: الشبكة، الصوت، البطارية، الساعة، ومركز الإشعارات.\n\nيمكنك:\n\n- **تثبيت** برنامج على الشريط: انقر بالزر الأيمن على أيقونته واختر «تثبيت في شريط المهام».\n- **إلغاء التثبيت** بنفس الطريقة.\n- **إعادة الترتيب** بالسحب.\n- **إخفاء** الشريط تلقائيًا من إعدادات شريط المهام لتوفير مساحة.',
          en: 'The taskbar shows: Start, Search, **Task view** (all windows in one view), icons of open apps, and the notification area at the end: network, sound, battery, clock, and notification centre.\n\nYou can:\n\n- **Pin** an app: right-click its icon and choose “Pin to taskbar”.\n- **Unpin** the same way.\n- **Reorder** by dragging.\n- **Auto-hide** the bar from taskbar settings to save space.',
        },
      },
      {
        heading: { ar: 'مركز الإشعارات ووضع التركيز', en: 'Notification centre and focus' },
        body: {
          ar: 'انقر على الساعة أو أيقونة الإشعارات لفتح مركز الإشعارات: التنبيهات الأخيرة، وأزرار سريعة مثل الواي فاي والبلوتوث ووضع الطيران والسطوع.\n\n**وضع التركيز (Focus assist)** يخفي الإشعارات أثناء العمل أو العرض. فعّله عند الحاجة، وأطفئه بعده، لأن الإشعارات المخفية قد تحمل شيئًا مهمًا.',
          en: 'Click the clock or the notification icon to open the notification centre: recent alerts and quick toggles such as Wi-Fi, Bluetooth, airplane mode and brightness.\n\n**Focus assist** hides notifications while you work or present. Turn it on when needed and off afterwards, because hidden notifications may contain something important.',
        },
      },
    ],
    steps: {
      ar: [
        'اضغط Win واكتب «الإعدادات» ثم Enter.',
        'ارجع إلى قائمة ابدأ وثبّت برنامجًا على شريط المهام.',
        'افتح ثلاث نوافذ واستخدم عرض المهام لرؤيتها معًا.',
        'افتح مركز الإشعارات وجرّب زرّين سريعين.',
        'أعد ترتيب أيقونات شريط المهام بالسحب.',
      ],
      en: [
        'Press Win, type “settings”, press Enter.',
        'Return to Start and pin one app to the taskbar.',
        'Open three windows and use Task view to see them together.',
        'Open the notification centre and try two quick toggles.',
        'Reorder taskbar icons by dragging.',
      ],
    },
    example: {
      ar: 'تحتاج فتح برنامج لا تعرف مكانه: اضغط Win واكتب أول حرفين من اسمه، ثم Enter. أسرع من البحث في قائمة «كل التطبيقات».',
      en: 'You need an app and cannot find it: press Win, type the first two letters of its name, press Enter. Faster than digging through All apps.',
    },
    practice: {
      ar: 'ثبّت ثلاثة برامج تستخدمها يوميًا على شريط المهام، وأزل برنامجًا لا تحتاجه.',
      en: 'Pin three apps you use daily to the taskbar and unpin one you do not need.',
      items: {
        ar: ['ثبّتت ثلاثة برامج', 'أزلت واحدًا', 'استخدمت البحث لفتح برنامج'],
        en: ['I pinned three apps', 'I unpinned one', 'I opened an app using search'],
      },
    },
    quiz: [
      {
        id: 'win-01-q1',
        q: { ar: 'أسرع طريقة لفتح برنامج في ويندوز؟', en: 'Fastest way to open an app in Windows?' },
        options: [
          { ar: 'البحث من قائمة ابدأ', en: 'Search from Start' },
          { ar: 'فتح كل المجلدات', en: 'Open every folder' },
          { ar: 'إعادة التشغيل', en: 'Restart' },
          { ar: 'تصفح سطح المكتب فقط', en: 'Only browse the desktop' },
        ],
        answer: [0],
        explain: {
          ar: 'البحث يجد التطبيقات والملفات والإعدادات فورًا، ويعمل بكتابة جزئية للاسم.',
          en: 'Search finds apps, files and settings instantly and works with partial names.',
        },
      },
      {
        id: 'win-01-q2',
        q: { ar: 'أين تجد أزرار الواي فاي والبلوتوث سريعًا؟', en: 'Where do you quickly find Wi-Fi and Bluetooth toggles?' },
        options: [
          { ar: 'مركز الإشعارات', en: 'The notification centre' },
          { ar: 'سلة المحذوفات', en: 'The Recycle Bin' },
          { ar: 'مستكشف الملفات', en: 'File Explorer' },
          { ar: 'قائمة المفضلة', en: 'The bookmarks list' },
        ],
        answer: [0],
        explain: {
          ar: 'مركز الإشعارات يحوي أزرارًا سريعة للشبكة والصوت والسطوع ووضع الطيران.',
          en: 'The notification centre holds quick toggles for network, sound, brightness and airplane mode.',
        },
      },
      {
        id: 'win-01-q3',
        q: { ar: 'اختلف مكان زر ابدأ بين جهازين. لماذا؟', en: 'The Start button sits in a different place on two machines. Why?' },
        options: [
          { ar: 'أحدهما معطوب', en: 'One is broken' },
          { ar: 'إصدار ويندوز مختلف', en: 'Different Windows versions' },
          { ar: 'اللغة تغيّر المكان', en: 'Language moves it' },
          { ar: 'نوع الفأرة', en: 'The mouse type' },
        ],
        answer: [1],
        explain: {
          ar: 'ويندوز 11 يوسّط العناصر، وويندوز 10 يضعها على اليسار. الوظائف واحدة.',
          en: 'Windows 11 centres the elements; Windows 10 puts them on the left. The functions are the same.',
        },
      },
    ],
    summary: {
      ar: 'قائمة ابدأ للبحث والفتح، وشريط المهام للوصول السريع، ومركز الإشعارات للأزرار السريعة. التخصيص يجعل جهازك أسرع في يدك.',
      en: 'Start is for search and opening, the taskbar for quick access, and the notification centre for quick toggles. Customising makes your machine faster in your hands.',
    },
    sources: [GCF_WIN, MS_WIN],
    review: 'draft',
  },
  {
    id: 'win-02',
    pathId: 'windows-skills',
    moduleId: 'win-m2',
    order: 2,
    title: { ar: 'مستكشف الملفات بعمق', en: 'File Explorer in depth' },
    description: {
      ar: 'كل ما يمكن فعله في مستكشف الملفات: العروض، البحث، المشاركة، والمسارات.',
      en: 'Everything File Explorer can do: views, search, sharing and paths.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تتنقل بين الأقراص والمجلدات', 'تغيّر طريقة العرض والترتيب', 'تبحث عن ملف وتشاركه'],
      en: ['Move between drives and folders', 'Change the view and sort order', 'Find a file and share it'],
    },
    sections: [
      {
        heading: { ar: 'الواجهة', en: 'The interface' },
        body: {
          ar: 'افتح المستكشف بـ**Win+E**. ترى:\n\n- **الجزء الأيسر**: شريط تنقل فيه سطح المكتب، التنزيلات، المستندات، الصور، «هذا الكمبيوتر» (الأقراص)، والشبكة.\n- **الشريط العلوي**: زر جديد، قص، نسخ، لصق، إعادة تسمية، مشاركة، حذف.\n- **شريط العنوان**: المسار الحالي، ويمكنك الكتابة فيه للانتقال مباشرة.\n- **المنطقة الوسطى**: الملفات والمجلدات.',
          en: 'Open Explorer with **Win+E**. You see:\n\n- **Left pane**: navigation with Desktop, Downloads, Documents, Pictures, “This PC” (drives), and Network.\n- **Top ribbon**: New, Cut, Copy, Paste, Rename, Share, Delete.\n- **Address bar**: the current path, and you can type in it to jump anywhere.\n- **Middle area**: files and folders.',
        },
      },
      {
        heading: { ar: 'العرض والترتيب والبحث', en: 'View, sort and search' },
        body: {
          ar: '- **العرض**: تفاصيل، قائمة، أيقونات كبيرة، أو متوسط. «تفاصيل» يعرض الحجم والتاريخ والنوع، وهو الأفضل للتنظيم.\n- **الترتيب**: بالاسم، التاريخ، النوع، أو الحجم.\n- **إظهار الامتدادات**: من عرض ← إظهار ← امتدادات أسماء الملفات.\n- **البحث**: اكتب في مربع البحث أعلى النافذة. للبحث داخل مجلد واحد فقط، افتح المجلد وابحث فيه.\n- **Ctrl+Shift+N** ينشئ مجلدًا جديدًا، **F2** لإعادة التسمية، **Alt+Up** للصعود مجلدًا.',
          en: '- **View**: Details, List, Large icons, or Medium. “Details” shows size, date and type, which is best for organising.\n- **Sort by**: name, date, type, or size.\n- **Show extensions**: View → Show → File name extensions.\n- **Search**: type in the search box at the top. To search inside one folder only, open that folder and search there.\n- **Ctrl+Shift+N** creates a new folder, **F2** renames, **Alt+Up** goes up one folder.',
        },
      },
      {
        heading: { ar: 'مسارات مهمة تحفظها', en: 'Paths worth remembering' },
        body: {
          ar: '- `%userprofile%` مجلد حسابك: اكتبه في شريط العنوان ثم Enter.\n- `C:\\Users\\اسمك\\Downloads` ملفات التنزيل.\n- `C:\\Users\\اسمك\\AppData` إعدادات البرامج (مخفي، لا تعدّل فيه بلا سبب).\n- **المشاركة**: اختر ملفًا واضغط «مشاركة» لإرساله بالبريد أو نسخ رابط إن كان على OneDrive.',
          en: '- `%userprofile%` your user folder: type it in the address bar and press Enter.\n- `C:\\Users\\yourname\\Downloads` downloaded files.\n- `C:\\Users\\yourname\\AppData` app settings (hidden; do not edit without a reason).\n- **Share**: select a file and press “Share” to send by email or copy a link if it is on OneDrive.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح المستكشف بـWin+E.',
        'انتقل إلى مجلد التنزيلات وغيّر العرض إلى «تفاصيل».',
        'رتّب الملفات حسب التاريخ.',
        'ابحث عن ملف تعرفه بالاسم.',
        'أنشئ مجلدًا جديدًا بـCtrl+Shift+N وأعد تسميته بـF2.',
      ],
      en: [
        'Open Explorer with Win+E.',
        'Go to Downloads and switch the view to Details.',
        'Sort files by date.',
        'Search for a file you know by name.',
        'Create a folder with Ctrl+Shift+N and rename it with F2.',
      ],
    },
    example: {
      ar: 'تبحث عن ملف نزّلته الأسبوع الماضي ولا تتذكر اسمه: افتح التنزيلات، رتّب حسب التاريخ، وستجده في الأعلى. أسرع من بحث عام في كل القرص.',
      en: 'You need a file you downloaded last week and cannot recall its name: open Downloads, sort by date, and it will be near the top. Faster than a general search of the whole drive.',
    },
    practice: {
      ar: 'أنشئ مجلدًا باسم «تدريب-المستكشف» وداخله ثلاثة مجلدات فرعية، ثم رتّبها بالاسم.',
      en: 'Create a folder called “explorer-practice” with three subfolders inside, then sort them by name.',
      items: {
        ar: ['استخدمت Win+E', 'غيّرت العرض إلى تفاصيل', 'أنشأت مجلدات ورتبتها'],
        en: ['I used Win+E', 'I switched to Details view', 'I created folders and sorted them'],
      },
    },
    quiz: [
      {
        id: 'win-02-q1',
        q: { ar: 'أي اختصار يفتح مستكشف الملفات؟', en: 'Which shortcut opens File Explorer?' },
        options: [
          { ar: 'Win+E', en: 'Win+E' },
          { ar: 'Ctrl+P', en: 'Ctrl+P' },
          { ar: 'Alt+F4', en: 'Alt+F4' },
          { ar: 'Win+L', en: 'Win+L' },
        ],
        answer: [0],
        explain: {
          ar: 'Win+E يفتح المستكشف. Win+L يقفل الجهاز، وCtrl+P يطبع، وAlt+F4 يغلق النافذة.',
          en: 'Win+E opens Explorer. Win+L locks the machine, Ctrl+P prints, Alt+F4 closes the window.',
        },
      },
      {
        id: 'win-02-q2',
        q: { ar: 'كيف تعرف حجم ملفاتك وتاريخها بسرعة؟', en: 'How do you quickly see file sizes and dates?' },
        options: [
          { ar: 'عرض «تفاصيل»', en: 'Details view' },
          { ar: 'عرض أيقونات كبيرة', en: 'Large icons view' },
          { ar: 'حذف الملفات', en: 'Delete the files' },
          { ar: 'إعادة التشغيل', en: 'Restart' },
        ],
        answer: [0],
        explain: {
          ar: 'عرض التفاصيل يعرض أعمدة الحجم والتاريخ والنوع، ويمكن الترتيب بالنقر على رأس العمود.',
          en: 'Details view shows size, date and type columns, and you can sort by clicking a column header.',
        },
      },
      {
        id: 'win-02-q3',
        q: { ar: 'أي مفتاح لإعادة تسمية ملف محدد؟', en: 'Which key renames a selected file?' },
        options: [
          { ar: 'F2', en: 'F2' },
          { ar: 'F5', en: 'F5' },
          { ar: 'Esc', en: 'Esc' },
          { ar: 'Tab', en: 'Tab' },
        ],
        answer: [0],
        explain: {
          ar: 'F2 يبدأ إعادة التسمية مباشرة. F5 يحدّث العرض، وEsc يلغي.',
          en: 'F2 starts renaming. F5 refreshes the view and Esc cancels.',
        },
      },
    ],
    summary: {
      ar: 'المستكشف هو مركز ملفاتك: تنقّل من اليسار، وغيّر العرض من الأعلى، وابحث في المربع، واستخدم الاختصارات للنشاط المتكرر.',
      en: 'Explorer is the centre of your files: navigate on the left, change the view at the top, search in the box, and use shortcuts for repeated work.',
    },
    sources: [FE, KEYS],
    review: 'draft',
  },
  {
    id: 'win-03',
    pathId: 'windows-skills',
    moduleId: 'win-m3',
    order: 3,
    title: { ar: 'إعدادات ويندوز: الشاشة والصوت والشبكة والتخزين', en: 'Windows Settings: display, sound, network and storage' },
    description: {
      ar: 'أربعة إعدادات تحلّ أكثر المشكلات اليومية: وضوح الشاشة، الصوت، الواي فاي، والمساحة.',
      en: 'Four settings that solve most everyday problems: screen clarity, sound, Wi-Fi, and space.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تضبط السطوع وحجم النص', 'تصل إلى الصوت والميكروفون', 'تتعامل مع مشكلة واي فاي', 'تفحص المساحة وتفرّغها'],
      en: ['Adjust brightness and text size', 'Reach sound and microphone settings', 'Deal with a Wi-Fi problem', 'Check and free up storage'],
    },
    sections: [
      {
        heading: { ar: 'الشاشة والنص', en: 'Display and text' },
        body: {
          ar: 'من **الإعدادات ← النظام ← الشاشة**: السطوع، حجم النص والتطبيقات (Scale)، دقة العرض، والوضع الليلي.\n\n**حجم النص 125%** يريح العين على الشاشات الصغيرة والكبيرة. و**المقياس** مختلف عن **الدقة**: الدقة عدد النقاط، والمقياس يكبير العناصر لتبدو أوضح.\n\nفي **إمكانية الوصول** تجد تكبير المؤشر، والمؤشر النصي، والفلاتر اللونية، والترجمة النصية.',
          en: 'In **Settings → System → Display**: brightness, text and app size (scale), resolution, and night light.\n\n**125% scale** is easier on the eyes on both small and large screens. **Scale** is not **resolution**: resolution is the number of pixels; scale enlarges elements so they read clearly.\n\nUnder **Accessibility** you find a bigger pointer, text cursor, colour filters, and captions.',
        },
      },
      {
        heading: { ar: 'الصوت والميكروفون', en: 'Sound and microphone' },
        body: {
          ar: '**الإعدادات ← النظام ← الصوت**: مستوى الصوت، جهاز الإخراج (سماعات أم شاشة)، وجهاز الإدخال (الميكروفون).\n\nإن لم يسمعك أحد في مكالمة: تحقق من اختيار الميكروفون الصحيح، ومن إذن التطبيق لاستخدامه في **الخصوصية ← الميكروفون**.',
          en: '**Settings → System → Sound**: volume, output device (speakers or monitor), and input device (microphone).\n\nIf nobody hears you on a call: check that the right microphone is selected, and that the app has permission under **Privacy → Microphone**.',
        },
      },
      {
        heading: { ar: 'الشبكة والتخزين', en: 'Network and storage' },
        body: {
          ar: '**الواي فاي**: من الإعدادات ← الشبكة والإنترنت. إذا لم يتصل: تأكد أن الطيران مغلق، ثم انسَ الشبكة وأعد الاتصال بكلمة المرور، ثم أعد تشغيل الراوتر.\n\n**التخزين**: الإعدادات ← النظام ← التخزين يعرض ما يستهلك المساحة: التطبيقات، الصور، التنزيلات، الملفات المؤقتة. **Storage Sense** يحذف الملفات المؤقتة تلقائيًا. أبقِ 10% على الأقل من القرص فارغًا.',
          en: '**Wi-Fi**: Settings → Network & internet. If it will not connect: make sure airplane mode is off, then forget the network and reconnect with the password, then restart the router.\n\n**Storage**: Settings → System → Storage shows what is using space: apps, photos, downloads, temporary files. **Storage Sense** clears temp files automatically. Keep at least 10% of the drive free.',
        },
      },
    ],
    steps: {
      ar: [
        'غيّر السطوع من الإعدادات السريعة.',
        'ارفع حجم النص إلى 110% أو 125% وجرّبه.',
        'افتح إعدادات الصوت واختر جهاز الإخراج الصحيح.',
        'افتح إعدادات الشبكة وتحقق من الشبكة المتصلة.',
        'افتح التخزين ولاحظ أكبر ثلاثة عناصر تستهلك المساحة.',
      ],
      en: [
        'Change brightness from the quick settings.',
        'Raise text scale to 110% or 125% and try it.',
        'Open sound settings and select the right output device.',
        'Open network settings and check the connected network.',
        'Open Storage and note the three biggest space users.',
      ],
    },
    example: {
      ar: 'القرص ممتلئ والجهاز بطيء. من إعدادات التخزين: احذف ملفات التنزيلات القديمة، وأفرّغ سلة المحذوفات، وشغّل Storage Sense. غالبًا تكسب عدة جيجابايت في دقيقتين.',
      en: 'The disk is full and the machine is slow. From Storage settings: delete old downloads, empty the Recycle Bin, and run Storage Sense. That often frees several gigabytes in two minutes.',
    },
    practice: {
      ar: 'اضبط السطوع وحجم النص بما يريح عينك، ثم افحص المساحة الحرة.',
      en: 'Set brightness and text size to something comfortable, then check your free space.',
      items: {
        ar: ['ضبطت السطوع', 'غيّرت حجم النص', 'فحصت التخزين'],
        en: ['I adjusted brightness', 'I changed text size', 'I checked storage'],
      },
    },
    quiz: [
      {
        id: 'win-03-q1',
        q: { ar: 'ما الفرق بين الدقة والمقياس (Scale)؟', en: 'What is the difference between resolution and scale?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: 'الدقة عدد النقاط، والمقياس حجم العناصر', en: 'Resolution is the pixel count; scale is the size of elements' },
          { ar: 'المقياس يغيّر اللغة', en: 'Scale changes the language' },
          { ar: 'الدقة تخص الصوت', en: 'Resolution is about sound' },
        ],
        answer: [1],
        explain: {
          ar: 'زيادة الدقة تعطي تفاصيل أكثر في مساحة أصغر. المقياس يكبّر النص والعناصر لتبقى مقروءة.',
          en: 'Higher resolution gives more detail in a smaller space. Scale enlarges text and elements so they stay readable.',
        },
      },
      {
        id: 'win-03-q2',
        q: { ar: 'لا يسمعك أحد في مكالمة. ما أول فحص؟', en: 'Nobody hears you on a call. First check?' },
        options: [
          { ar: 'الميكروفون المختار وإذن التطبيق', en: 'The selected microphone and app permission' },
          { ar: 'سطوع الشاشة', en: 'Screen brightness' },
          { ar: 'سلة المحذوفات', en: 'The Recycle Bin' },
          { ar: 'حجم النص', en: 'Text size' },
        ],
        answer: [0],
        explain: {
          ar: 'أغلب الحالات ميكروفون خاطئ أو تطبيق بلا إذن. تحقق من الجهاز المختار ثم من الخصوصية.',
          en: 'Most cases are the wrong microphone or an app without permission. Check the selected device, then privacy.',
        },
      },
      {
        id: 'win-03-q3',
        q: { ar: 'لماذا نُبقي مساحة فارغة على القرص؟', en: 'Why keep free space on the drive?' },
        options: [
          { ar: 'لأن النظام يحتاج مساحة للعمل بسلاسة', en: 'Because the system needs space to work smoothly' },
          { ar: 'لتسريع الإنترنت', en: 'To speed up the internet' },
          { ar: 'لتحسين الصوت', en: 'To improve sound' },
          { ar: 'لتقليل استهلاك البطارية', en: 'To reduce battery use' },
        ],
        answer: [0],
        explain: {
          ar: 'الملفات المؤقتة والتحديثات تحتاج مساحة. القرص الممتلئ تمامًا يبطئ النظام ويسبب أخطاء.',
          en: 'Temporary files and updates need space. A completely full drive slows the system and causes errors.',
        },
      },
    ],
    summary: {
      ar: 'أربعة إعدادات تكفي لأغلب المشكلات: الشاشة، الصوت، الشبكة، والتخزين. اعرف أماكنها مرة واحدة تستفد منها دائمًا.',
      en: 'Four settings cover most problems: display, sound, network, storage. Learn where they are once and you benefit always.',
    },
    sources: [MS_WIN, GCF_WIN],
    review: 'draft',
  },
  {
    id: 'win-04',
    pathId: 'windows-skills',
    moduleId: 'win-m4',
    order: 4,
    title: { ar: 'إدارة المهام والتحديثات وحل المشكلات', en: 'Task Manager, updates and troubleshooting' },
    description: {
      ar: 'كيف تعرف أي برنامج يستهلك جهازك، وكيف تغلق برنامجًا معلّقًا، وكيف تحل مشكلة بخطوات مرتبة.',
      en: 'How to see which program is eating your machine, close a stuck app, and solve a problem in ordered steps.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تقرأ إدارة المهام', 'تغلق برنامجًا معلّقًا بأمان', 'تتبع خطوات حل مشكلة'],
      en: ['Read Task Manager', 'Close a stuck app safely', 'Follow an ordered troubleshooting process'],
    },
    sections: [
      {
        heading: { ar: 'إدارة المهام', en: 'Task Manager' },
        body: {
          ar: 'افتحها بـ**Ctrl+Shift+Esc**. تبويب **العمليات** يعرض كل برنامج ونسبة استخدامه للمعالج والذاكرة والقرص والشبكة.\n\n- **برنامج يستهلك 90% من المعالج** = سبب البطء غالبًا.\n- **ذاكرة ممتلئة** = أغلق ما لا تحتاجه.\n- **قرص 100%** = تحديث أو نسخ احتياطي يعمل في الخلفية؛ انتظر قليلًا.\n\nلإغلاق برنامج معلّق: حدّده ثم **إنهاء المهمة**. تحذير: سيُغلق دون حفظ، فلا تفعله إلا عند الضرورة.',
          en: 'Open it with **Ctrl+Shift+Esc**. The **Processes** tab shows every program and its CPU, memory, disk and network use.\n\n- **A program using 90% CPU** is usually why things are slow.\n- **Memory full** means close what you do not need.\n- **Disk at 100%** often means an update or backup is running; wait a little.\n\nTo close a stuck app: select it and choose **End task**. Warning: it closes without saving, so only do this when necessary.',
        },
      },
      {
        heading: { ar: 'التحديثات', en: 'Updates' },
        body: {
          ar: '**الإعدادات ← Windows Update**: افحص التحديثات، وثبّتها، وأعد التشغيل. يمكنك تحديد ساعات النشاط حتى لا يعيد التشغيل أثناء عملك.\n\nالتحديثات لا تتعلق بويندوز فقط: المتصفح والتطبيقات تحتاج تحديثًا أيضًا. المتصفح المحدّث يحمي من ثغرات صفحات الويب.',
          en: '**Settings → Windows Update**: check for updates, install, restart. You can set active hours so it does not restart while you work.\n\nUpdates are not only Windows: the browser and your apps need updating too. An updated browser protects you from web page exploits.',
        },
      },
      {
        heading: { ar: 'خطوات حل أي مشكلة', en: 'A process for any problem' },
        body: {
          ar: '1. **اكتب ما حدث بالضبط**: نص الخطأ، وماذا كنت تفعل قبله.\n2. **أعد التشغيل**: يحل نسبة كبيرة من المشكلات.\n3. **أغلق البرنامج وافتحه**: يمسح الحالة المؤقتة.\n4. **ابحث عن نص الخطأ حرفيًا**.\n5. **تحقق من التحديثات**.\n6. **اسأل** مع ذكر الخطوات التي جرّبتها.\n\nبهذا الترتيب تتجنّب الحلول العشوائية التي تُربك الجهاز أكثر.',
          en: '1. **Write down exactly what happened**: the error text and what you were doing before it.\n2. **Restart**: it fixes a large share of problems.\n3. **Close and reopen the app**: clears temporary state.\n4. **Search the error text exactly**.\n5. **Check for updates**.\n6. **Ask**, mentioning the steps you tried.\n\nIn this order you avoid random fixes that confuse the machine further.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح إدارة المهام ورتّب العمليات حسب استهلاك المعالج.',
        'لاحظ أعلى ثلاثة برامج.',
        'أغلق برنامجًا لا تستخدمه بالطريقة العادية.',
        'افحص التحديثات وثبّت ما هو متاح.',
        'اضبط ساعات النشاط.',
      ],
      en: [
        'Open Task Manager and sort processes by CPU.',
        'Note the top three programs.',
        'Close a program you are not using, the normal way.',
        'Check for updates and install what is available.',
        'Set your active hours.',
      ],
    },
    example: {
      ar: 'الجهاز بطيء جدًا والقرص 100%. من إدارة المهام ترى أن خدمة تحديث تعمل. القرار الصحيح: انتظر انتهاءها بدل إنهاء مهمتها، لأن إنهاءها قد يترك النظام في حالة ناقصة.',
      en: 'The machine is very slow and the disk is at 100%. Task Manager shows an update service running. The right call: let it finish instead of ending it, because ending it can leave the system half-updated.',
    },
    practice: {
      ar: 'افتح إدارة المهام، وسجّل أعلى برنامجين استهلاكًا للذاكرة عندك.',
      en: 'Open Task Manager and note your top two memory users.',
      items: {
        ar: ['فتحت إدارة المهام بالاختصار', 'قرأت نسب الاستخدام', 'فحصت التحديثات'],
        en: ['I opened Task Manager with the shortcut', 'I read the usage numbers', 'I checked for updates'],
      },
    },
    quiz: [
      {
        id: 'win-04-q1',
        q: { ar: 'ما اختصار إدارة المهام؟', en: 'The Task Manager shortcut?' },
        options: [
          { ar: 'Ctrl+Shift+Esc', en: 'Ctrl+Shift+Esc' },
          { ar: 'Ctrl+S', en: 'Ctrl+S' },
          { ar: 'Win+E', en: 'Win+E' },
          { ar: 'Alt+F4', en: 'Alt+F4' },
        ],
        answer: [0],
        explain: {
          ar: 'Ctrl+Shift+Esc يفتحها مباشرة. يمكن أيضًا بالنقر الأيمن على شريط المهام.',
          en: 'Ctrl+Shift+Esc opens it directly. Right-clicking the taskbar also works.',
        },
      },
      {
        id: 'win-04-q2',
        q: { ar: 'متى تستخدم «إنهاء المهمة»؟', en: 'When do you use “End task”?' },
        options: [
          { ar: 'دائمًا لإغلاق أي برنامج', en: 'Always, to close any program' },
          { ar: 'عندما يكون برنامج معلّقًا ولا يستجيب', en: 'When a program is stuck and unresponsive' },
          { ar: 'لحفظ الملفات', en: 'To save files' },
          { ar: 'لتحديث النظام', en: 'To update the system' },
        ],
        answer: [1],
        explain: {
          ar: 'إنهاء المهمة يغلق بلا حفظ. استخدمه كحل أخير للبرامج المعلّقة فقط.',
          en: 'End task closes without saving. Use it as a last resort for stuck programs only.',
        },
      },
      {
        id: 'win-04-q3',
        q: { ar: 'ما أول خطوة منطقية عند أي مشكلة؟', en: 'First sensible step for any problem?' },
        options: [
          { ar: 'إعادة تشغيل الجهاز', en: 'Restart the machine' },
          { ar: 'حذف ملفات النظام', en: 'Delete system files' },
          { ar: 'تغيير اللغة', en: 'Change the language' },
          { ar: 'شراء جهاز جديد', en: 'Buy a new machine' },
        ],
        answer: [0],
        explain: {
          ar: 'إعادة التشغيل تمسح الحالة المؤقتة وتعيد تحميل الخدمات، وتحل نسبة كبيرة من المشكلات دون أي خطر.',
          en: 'A restart clears temporary state and reloads services, fixing a large share of problems with no risk.',
        },
      },
    ],
    summary: {
      ar: 'إدارة المهام تخبرك من يستهلك جهازك، والتحديثات تسدّ الثغرات، وخطوات مرتبة تحل المشكلة بلا عشوائية.',
      en: 'Task Manager shows what is using your machine, updates close holes, and an ordered process solves problems without guesswork.',
    },
    sources: [MS_WIN, NCSC],
    review: 'draft',
  },
]
