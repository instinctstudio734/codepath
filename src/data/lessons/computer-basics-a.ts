import type { Lesson } from '../../lib/types'

const GCF_CB = { title: 'GCFGlobal LearnFree — Computer Basics', url: 'https://edu.gcfglobal.org/en/computerbasics/' }
const MS_WIN = { title: 'Microsoft Learn — Windows documentation', url: 'https://learn.microsoft.com/en-us/windows/' }
const GCF_WIN = { title: 'GCFGlobal LearnFree — Windows Basics', url: 'https://edu.gcfglobal.org/en/windowsbasics/' }
const FE = { title: 'Microsoft Support — File Explorer in Windows', url: 'https://support.microsoft.com/en-us/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1' }
const GCF_NET = { title: 'GCFGlobal LearnFree — Internet Basics', url: 'https://edu.gcfglobal.org/en/internetbasics/' }
const NCSC = { title: 'NCSC — Top tips for staying secure online', url: 'https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online' }
const MDN_ACCESS = { title: 'MDN — Accessibility', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility' }

export const computerBasicsA: Lesson[] = [
  {
    id: 'cb-01',
    pathId: 'computer-basics',
    moduleId: 'cb-m1',
    order: 1,
    title: { ar: 'ما هو الحاسوب؟', en: 'What is a computer?' },
    description: {
      ar: 'أول درس في المسار: ما الذي يفعله الحاسوب فعلًا، وأين يوجد حولك، ولماذا لا يخيف أحدًا.',
      en: 'The first lesson: what a computer actually does, where you already meet one, and why it is not something to be afraid of.',
    },
    level: 'beginner',
    minutes: 6,
    objectives: {
      ar: ['تعرّف الحاسوب بجملة بسيطة', 'تسمّي ثلاث صور مختلفة للحاسوب', 'تفهم أن الحاسوب ينفّذ تعليمات ولا يفكّر'],
      en: ['Define a computer in one simple sentence', 'Name three different forms of computers', 'Understand that a computer follows instructions; it does not think'],
    },
    sections: [
      {
        heading: { ar: 'الحاسوب جهاز ينفّذ تعليمات', en: 'A computer follows instructions' },
        body: {
          ar: 'الحاسوب جهاز إلكتروني ينفّذ قائمة من التعليمات التي نسميها **برنامجًا**. يأخذ معلومة منك (نسميها **مدخلًا**)، مثل ضغطة مفتاح أو صورة من الكاميرا، ويعالجها، ثم يعطيك نتيجة (**مخرجًا**) على الشاشة أو السماعة أو الطابعة. لا يفهم نيتك ولا يخمّن: إن لم تعطه الخطوة، فلن يفعلها.\n\nهذه الفكرة هي أساس كل شيء في هذا المسار: أنت تعطي خطوات واضحة، والحاسوب ينفّذها بسرعة وبلا ملل.',
          en: 'A computer is an electronic device that follows a list of instructions we call a **program**. It takes something from you (an **input**), such as a key press or a photo from the camera, works on it, and gives you a result (an **output**) on the screen, speaker, or printer. It does not read your mind and it does not guess: if you do not give it a step, it will not do it.\n\nThat idea is the base of everything in this path: you give clear steps, and the computer carries them out quickly and without getting bored.',
        },
      },
      {
        heading: { ar: 'الحواسيب حولك', en: 'Computers are all around you' },
        body: {
          ar: 'الحاسوب ليس الصندوق الكبير على المكتب فقط:\n\n- **الحاسوب المكتبي**: صندوق وشاشة ولوحة مفاتيح، قوي وسهل الترقية.\n- **الحاسوب المحمول (لابتوب)**: كل شيء في قطعة واحدة تُحمل معك.\n- **الهاتف الذكي**: حاسوب كامل في جيبك.\n- **التابلت**: شاشة لمس بلا لوحة مفاتيح.\n\nكلها تفعل نفس الشيء الأساسي: تأخذ مدخلًا، تنفّذ خطوات، وتعطي مخرجًا.',
          en: 'A computer is not only the big box on a desk:\n\n- **Desktop computer**: a case, screen, and keyboard. Powerful and easy to upgrade.\n- **Laptop**: everything in one piece you can carry.\n- **Smartphone**: a full computer in your pocket.\n- **Tablet**: a touch screen without a physical keyboard.\n\nAll of them do the same basic thing: take input, follow steps, give output.',
        },
      },
      {
        heading: { ar: 'البرنامج يشبه الوصفة', en: 'A program is like a recipe' },
        body: {
          ar: 'وصفة الطعام قائمة خطوات: أحضر المكوّنات، اغسل، قطّع، اطبخ عشر دقائق، قدّم. لو حذفت خطوة «اغسل» ستأكل شيئًا غير نظيف. البرنامج كذلك: ترتيب الخطوات هو ما يجعله يعمل.\n\nولهذا لا يوجد شيء «سيخرب» من مجرد التجربة. أسوأ ما يحدث عند الضغط على زر خطأ أن يفتح شيء غير مقصود، ويمكنك الرجوع أو الإغلاق.',
          en: 'A recipe is a list of steps: gather the ingredients, wash, chop, cook for ten minutes, serve. Skip “wash” and you eat something dirty. A program works the same way: the order of the steps is what makes it work.\n\nThat is why nothing breaks just because you try something. The worst that usually happens when you press the wrong button is that something unexpected opens, and you can go back or close it.',
        },
      },
    ],
    steps: {
      ar: [
        'شغّل الحاسوب وانتظر حتى تظهر الشاشة الرئيسية.',
        'حرّك الفأرة قليلًا ولاحظ كيف يتحرك المؤشر.',
        'ابحث عن تطبيق مثل الآلة الحاسبة أو محرر النصوص وافتحه.',
        'اكتب شيئًا صغيرًا، مثل «تجربتي الأولى».',
        'احفظ الملف في مجلد المستندات.',
        'أغلق التطبيق من زر الإغلاق في أعلى النافذة.',
      ],
      en: [
        'Turn the computer on and wait for the main screen.',
        'Move the mouse a little and watch the pointer follow.',
        'Find an app such as Calculator or a text editor and open it.',
        'Type something small, like “my first try”.',
        'Save the file in your Documents folder.',
        'Close the app with the close button at the top of the window.',
      ],
    },
    example: {
      ar: 'تخيّل أنك تشرح لطفل كيف يصنع شطيرة. أنت لا تقول «اصنع شطيرة»، بل تقول: أحضر الخبز، ادهن الزبدة، ضع الجبن، أغلق الخبز. هذه هي البرمجة: تقسيم المهمة إلى خطوات صغيرة واضحة.',
      en: 'Imagine explaining a sandwich to a child. You do not say “make a sandwich”; you say: take the bread, spread the butter, add the cheese, close the bread. That is programming: splitting a task into small, clear steps.',
    },
    practice: {
      ar: 'افتح تطبيقين مختلفين على حاسوبك، ولاحظ في كل واحد: ماذا ترى عند الفتح؟ وأين زر الإغلاق؟',
      en: 'Open two different apps on your computer, and note for each: what do you see when it opens, and where is the close button?',
      items: {
        ar: ['فتحت تطبيقين مختلفين', 'وجدت زر الإغلاق في كل منهما', 'أغلقت التطبيقين دون حفظ شيء مهم'],
        en: ['I opened two different apps', 'I found the close button in each', 'I closed both without losing anything important'],
      },
    },
    quiz: [
      {
        id: 'cb-01-q1',
        q: { ar: 'أي جملة تصف الحاسوب بدقة؟', en: 'Which sentence describes a computer accurately?' },
        options: [
          { ar: 'جهاز يفهم ما تريده تلقائيًا', en: 'A device that understands what you want automatically' },
          { ar: 'جهاز ينفّذ تعليمات ويعطي نتائج', en: 'A device that follows instructions and produces results' },
          { ar: 'جهاز يخزّن الصور فقط', en: 'A device that only stores photos' },
          { ar: 'جهاز يعمل بلا كهرباء', en: 'A device that runs without electricity' },
        ],
        answer: [1],
        explain: {
          ar: 'الحاسوب ينفّذ خطوات مكتوبة في برنامج. لا يفهم النية، ولا يعمل بلا كهرباء، ووظيفته أوسع من تخزين الصور.',
          en: 'A computer follows steps written in a program. It does not read intent, it needs power, and it does far more than store photos.',
        },
      },
      {
        id: 'cb-01-q2',
        q: { ar: 'ضغطك على مفتاح في لوحة المفاتيح يُسمّى:', en: 'Pressing a key on the keyboard is an example of:' },
        options: [
          { ar: 'مخرجًا', en: 'an output' },
          { ar: 'مدخلًا', en: 'an input' },
          { ar: 'برنامجًا', en: 'a program' },
          { ar: 'تخزينًا', en: 'storage' },
        ],
        answer: [1],
        explain: {
          ar: 'المدخل هو ما يدخل إلى الحاسوب منك: ضغطة مفتاح، حركة فأرة، صوت، صورة. المخرج هو ما يخرج إليك: شاشة، صوت، ورقة مطبوعة.',
          en: 'An input is what goes into the computer from you: a key press, a mouse movement, sound, a photo. An output comes back to you: screen, sound, printed page.',
        },
      },
      {
        id: 'cb-01-q3',
        q: { ar: 'لماذا نقول إن البرنامج يشبه الوصفة؟', en: 'Why do we say a program is like a recipe?' },
        options: [
          { ar: 'لأنه يُطبخ على النار', en: 'Because it is cooked on a stove' },
          { ar: 'لأنه قائمة خطوات مرتبة تؤدي إلى نتيجة', en: 'Because it is an ordered list of steps that leads to a result' },
          { ar: 'لأنه يحتاج مكوّنات غذائية', en: 'Because it needs food ingredients' },
          { ar: 'لأنه لا يعمل إلا مرة واحدة', en: 'Because it only runs once' },
        ],
        answer: [1],
        explain: {
          ar: 'المقارنة في الترتيب والخطوات، لا في الطعام. أي مهمة تُقسَّم إلى خطوات صغيرة تصبح قابلة للتنفيذ، وهذا جوهر البرمجة.',
          en: 'The comparison is about order and steps, not food. Any task split into small steps becomes something that can be carried out, and that is the heart of programming.',
        },
      },
    ],
    summary: {
      ar: 'الحاسوب جهاز ينفّذ تعليمات: يأخذ مدخلًا، يعالجه، ويعطي مخرجًا. يوجد بأشكال كثيرة، والبرنامج هو قائمة الخطوات التي تجعله مفيدًا.',
      en: 'A computer follows instructions: it takes input, processes it, and gives output. It comes in many shapes, and a program is the list of steps that makes it useful.',
    },
    sources: [GCF_CB, MS_WIN],
    review: 'draft',
  },
  {
    id: 'cb-02',
    pathId: 'computer-basics',
    moduleId: 'cb-m1',
    order: 2,
    title: { ar: 'كيف يعمل الحاسوب: العتاد والبرمجيات', en: 'How computers work: hardware and software' },
    description: {
      ar: 'ما داخل الصندوق: المعالج، الذاكرة، التخزين، وباقي القطع، وما الفرق بينها وبين البرامج التي تعمل عليها.',
      en: 'What is inside the box: the processor, memory, storage and other parts, and how they differ from the programs that run on them.',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تفرّق بين العتاد والبرمجيات', 'تعرف وظيفة المعالج والذاكرة والتخزين', 'تفهم لماذا يبطؤ الحاسوب أحيانًا'],
      en: ['Tell hardware from software', 'Know what the CPU, RAM and storage each do', 'Understand why a computer sometimes slows down'],
    },
    sections: [
      {
        heading: { ar: 'عتاد وبرمجيات', en: 'Hardware and software' },
        body: {
          ar: '**العتاد** هو كل ما تستطيع لمسه: الشاشة، لوحة المفاتيح، القطع داخل الصندوق. **البرمجيات** هي البرامج والتعليمات: نظام التشغيل، المتصفح، تطبيق الملاحظات.\n\nالحاسوب بلا برمجيات قطعة معدنية صامتة، والبرمجيات بلا عتاد مجرد أفكار. لهذا تحتاج الاثنين.',
          en: '**Hardware** is everything you can touch: the screen, the keyboard, the parts inside the case. **Software** is the programs and instructions: the operating system, the browser, the notes app.\n\nA computer without software is silent metal, and software without hardware is only ideas. You need both.',
        },
      },
      {
        heading: { ar: 'القطع الأساسية بوظائفها', en: 'The core parts and what they do' },
        body: {
          ar: '- **المعالج (CPU)**: ينفّذ التعليمات. يشبه العقل الذي يقرأ الخطوات وينفّذها.\n- **الذاكرة (RAM)**: مساحة عمل مؤقتة وسريعة. تُمسح عند إطفاء الجهاز. كلما زادت، أمكن فتح برامج أكثر في وقت واحد.\n- **التخزين (SSD أو HDD)**: المكان الذي تبقى فيه الملفات بعد الإطفاء. الأكبر يحمل ملفات أكثر.\n- **اللوحة الأم**: تربط القطع ببعضها.\n- **كرت الرسوميات (GPU)**: متخصص في الصور والفيديو والألعاب وبعض أعمال الذكاء الاصطناعي.\n- **الأطراف**: الفأرة ولوحة المفاتيح والشاشة والطابعة والكاميرا.',
          en: '- **CPU (processor)**: carries out instructions. Think of it as the part that reads the steps and does them.\n- **RAM (memory)**: fast temporary workspace. It is cleared when the machine turns off. More RAM means more programs open at once.\n- **Storage (SSD or HDD)**: where files stay after shutdown. Bigger storage holds more files.\n- **Motherboard**: connects the parts together.\n- **GPU (graphics card)**: specialised in images, video, games, and some AI work.\n- **Peripherals**: mouse, keyboard, screen, printer, camera.',
        },
      },
      {
        heading: { ar: 'لماذا يبطؤ الحاسوب؟', en: 'Why does a computer slow down?' },
        body: {
          ar: 'غالبًا لأن الذاكرة (RAM) ممتلئة ببرامج كثيرة مفتوحة، أو لأن التخزين شبه ممتلئ، أو لأن المعالج مشغول بعمل ثقيل. الحل الأول ليس شراء جهاز جديد، بل إغلاق ما لا تحتاجه، وتفريغ مساحة، وإعادة التشغيل من وقت لآخر.\n\n**التخزين الممتلئ** يؤثر أكثر مما يتوقع الناس: نظام التشغيل يحتاج مساحة فارغة ليعمل بسلاسة.',
          en: 'Usually because RAM is full of open programs, storage is nearly full, or the CPU is busy with heavy work. The first fix is not a new machine: close what you are not using, free up space, and restart now and then.\n\n**Full storage** matters more than people expect: the operating system needs free space to keep working smoothly.',
        },
      },
    ],
    steps: {
      ar: [
        'في ويندوز، افتح الإعدادات ثم النظام ثم «حول» لترى نوع المعالج والذاكرة.',
        'افتح «إدارة المهام» (Ctrl+Shift+Esc) وشاهد نسبة استخدام المعالج والذاكرة.',
        'افتح تطبيقًا ثقيلًا وراقب كيف ترتفع النسبة.',
        'أغلقه ولاحظ كيف تنخفض.',
        'افتح «هذا الكمبيوتر» لتشاهد المساحة الحرة في القرص.',
      ],
      en: [
        'In Windows, open Settings, then System, then About to see the processor and RAM.',
        'Open Task Manager (Ctrl+Shift+Esc) and watch CPU and memory usage.',
        'Open a heavy app and watch the numbers rise.',
        'Close it and watch them drop.',
        'Open “This PC” to see free space on your drive.',
      ],
    },
    example: {
      ar: 'تخيّل مطبخًا: المعالج هو الطبّاخ، والذاكرة هي سطح العمل الذي يضع عليه المكوّنات الآن، والتخزين هو الثلاجة والخزانة. إذا كان سطح العمل صغيرًا لن يستطيع الطبّاخ فتح كل المكوّنات معًا، وإذا امتلأت الخزانة لن يجد مكانًا يضع فيه شيئًا.',
      en: 'Think of a kitchen: the CPU is the cook, RAM is the counter where ingredients sit right now, storage is the fridge and cupboard. A small counter means the cook cannot lay everything out at once, and a full cupboard leaves nowhere to put anything.',
    },
    practice: {
      ar: 'اعرف مواصفات جهازك واكتبها: نوع المعالج، حجم الذاكرة، والمساحة الحرة في القرص.',
      en: 'Find your machine’s specs and note them: processor, RAM size, and free disk space.',
      items: {
        ar: ['وجدت نوع المعالج', 'وجدت حجم الذاكرة', 'وجدت المساحة الحرة'],
        en: ['I found the processor', 'I found the RAM size', 'I found the free space'],
      },
    },
    quiz: [
      {
        id: 'cb-02-q1',
        q: { ar: 'أي مما يلي عتاد؟', en: 'Which of these is hardware?' },
        options: [
          { ar: 'متصفح الإنترنت', en: 'A web browser' },
          { ar: 'الذاكرة RAM', en: 'The RAM' },
          { ar: 'نظام التشغيل', en: 'An operating system' },
          { ar: 'ملف نصي', en: 'A text file' },
        ],
        answer: [1],
        explain: {
          ar: 'الذاكرة قطعة مادية تلمسها داخل الجهاز. المتصفح ونظام التشغيل برمجيات، والملف بيانات مخزّنة.',
          en: 'RAM is a physical part inside the machine. The browser and operating system are software, and a file is stored data.',
        },
      },
      {
        id: 'cb-02-q2',
        q: { ar: 'أي نوع من الذاكرة يحتفظ بالملفات بعد إطفاء الحاسوب؟', en: 'Which type of memory keeps files after the computer is switched off?' },
        options: [
          { ar: 'الذاكرة RAM', en: 'RAM' },
          { ar: 'التخزين (SSD/HDD)', en: 'Storage (SSD/HDD)' },
          { ar: 'المعالج', en: 'The CPU' },
          { ar: 'الشاشة', en: 'The screen' },
        ],
        answer: [1],
        explain: {
          ar: 'الذاكرة RAM مؤقتة وتُمسح عند الإطفاء. التخزين هو المكان الدائم للملفات.',
          en: 'RAM is temporary and clears at shutdown. Storage is where files live permanently.',
        },
      },
      {
        id: 'cb-02-q3',
        q: { ar: 'جهازك أصبح بطيئًا مع ١٥ نافذة مفتوحة. ما أول حل منطقي؟', en: 'Your machine got slow with 15 windows open. What is the most sensible first step?' },
        options: [
          { ar: 'شراء حاسوب جديد فورًا', en: 'Buy a new computer right away' },
          { ar: 'إغلاق النوافذ التي لا تحتاجها', en: 'Close the windows you do not need' },
          { ar: 'حذف نظام التشغيل', en: 'Delete the operating system' },
          { ar: 'إطفاء الشاشة', en: 'Turn off the screen' },
        ],
        answer: [1],
        explain: {
          ar: 'كل نافذة تستهلك ذاكرة. إغلاق ما لا تحتاجه يعيد السرعة في معظم الحالات، وإعادة التشغيل تنظّف الذاكرة تمامًا.',
          en: 'Every window uses memory. Closing unused ones restores speed in most cases, and a restart clears memory completely.',
        },
      },
    ],
    summary: {
      ar: 'العتاد هو ما تلمسه، والبرمجيات هي ما يوجّهه. المعالج ينفّذ، والذاكرة مساحة عمل مؤقتة، والتخزين يحفظ. البطء غالبًا مسألة ذاكرة أو مساحة.',
      en: 'Hardware is what you touch; software directs it. The CPU executes, RAM is temporary workspace, storage keeps files. Slowness is usually memory or disk space.',
    },
    sources: [GCF_CB, MS_WIN],
    review: 'draft',
  },
  {
    id: 'cb-03',
    pathId: 'computer-basics',
    moduleId: 'cb-m2',
    order: 3,
    title: { ar: 'استخدام الفأرة بثقة', en: 'Using the mouse with confidence' },
    description: {
      ar: 'النقر والنقر المزدوج والنقر الأيمن والسحب والتمرير: كل حركة ومعناها، مع تمارين عملية.',
      en: 'Click, double-click, right-click, drag and scroll: every movement and what it means, with hands-on practice.',
    },
    level: 'beginner',
    minutes: 7,
    objectives: {
      ar: ['تفرّق بين أنواع النقر', 'تستخدم النقر الأيمن للوصول للخيارات', 'تسحب وتفلت لنقل ملف'],
      en: ['Tell the click types apart', 'Use right-click to reach options', 'Drag and drop to move a file'],
    },
    sections: [
      {
        heading: { ar: 'الزران ووظيفتهما', en: 'The buttons and what they do' },
        body: {
          ar: 'الفأرة فيها زر أيسر وزر أيمن وعجلة في الوسط.\n\n- **الزر الأيسر**: الاختيار والفتح.\n- **الزر الأيمن**: قائمة خيارات تخصّ ما نقرت عليه.\n- **العجلة**: التمرير لأعلى وأسفل، والضغط عليها أحيانًا يفتح رابطًا في تبويب جديد.\n\nعلى اللابتوب يوجد **لوحة لمس** تحت لوحة المفاتيح: النقر عليها = الزر الأيسر، والنقر بإصبعين = الزر الأيمن، والتمرير بإصبعين = العجلة.',
          en: 'A mouse has a left button, a right button, and a wheel in the middle.\n\n- **Left button**: select and open.\n- **Right button**: a menu of options for the thing you clicked.\n- **Wheel**: scroll up and down; pressing it sometimes opens a link in a new tab.\n\nOn a laptop there is a **touchpad** below the keyboard: tap = left click, two-finger tap = right click, two-finger slide = scrolling.',
        },
      },
      {
        heading: { ar: 'أنواع النقر', en: 'The kinds of click' },
        body: {
          ar: '- **نقرة واحدة**: تختار شيئًا (يصبح مظلّلًا).\n- **نقرتان سريعتان**: تفتح الملف أو البرنامج.\n- **نقر أيمن**: تظهر قائمة مثل نسخ، إعادة تسمية، خصائص.\n- **السحب والإفلات**: تضغط وتستمر بالضغط وتحريك المؤشر ثم تترك. تُستخدم لنقل ملف إلى مجلد.\n\n**مؤشر الفأرة يتغيّر**: سهم عادي، يد عند رابط، خط رأسي عند النص، دائرة دوّارة عند الانتظار.',
          en: '- **Single click**: select something (it becomes highlighted).\n- **Double click**: open a file or program.\n- **Right click**: show a menu such as Copy, Rename, Properties.\n- **Drag and drop**: press and hold, move the pointer, then release. Used to move a file into a folder.\n\n**The pointer changes shape**: normal arrow, a hand over a link, a text bar over text, a spinning circle while waiting.',
        },
      },
    ],
    steps: {
      ar: [
        'ضع المؤشر على أيقونة وانقر نقرة واحدة: هل تغيّر لونها؟',
        'انقر نقرة مزدوجة لتفتحها.',
        'انقر بزر الفأرة الأيمن على سطح المكتب: ما الخيارات التي ظهرت؟',
        'اسحب أيقونة من مكانها إلى مكان آخر وأفلتها.',
        'استخدم العجلة للتمرير داخل نافذة طويلة.',
        'أغلق النافذة بزر الإغلاق العلوي.',
      ],
      en: [
        'Put the pointer on an icon and single-click: did it change colour?',
        'Double-click to open it.',
        'Right-click on the desktop: which options appeared?',
        'Drag an icon from one place to another and release.',
        'Use the wheel to scroll inside a long window.',
        'Close the window with the top close button.',
      ],
    },
    example: {
      ar: 'لنسخ ملف: انقر عليه بالزر الأيمن، اختر «نسخ»، اذهب إلى المجلد الهدف، انقر بالزر الأيمن في مكان فارغ، اختر «لصق». أو ببساطة: اسحب الملف مع الضغط على Ctrl لإنتاج نسخة أثناء السحب.',
      en: 'To copy a file: right-click it, choose “Copy”, go to the target folder, right-click an empty area, choose “Paste”. Or simply: hold Ctrl while dragging the file to leave a copy behind.',
    },
    practice: {
      ar: 'تمرين الفأرة: افتح مجلدًا، انسخ ملفًا، ثم احذفه، ثم استعده من سلة المحذوفات.',
      en: 'Mouse drill: open a folder, copy a file, delete it, then restore it from the Recycle Bin.',
      items: {
        ar: ['نسخت ملفًا بالنقر الأيمن', 'حذفت الملف', 'استعدت الملف من سلة المحذوفات'],
        en: ['I copied a file with right-click', 'I deleted the file', 'I restored it from the Recycle Bin'],
      },
    },
    quiz: [
      {
        id: 'cb-03-q1',
        q: { ar: 'ما وظيفة النقر بزر الفأرة الأيمن؟', en: 'What does right-clicking do?' },
        options: [
          { ar: 'يفتح الملف دائمًا', en: 'Always opens the file' },
          { ar: 'يعرض قائمة خيارات للعنصر', en: 'Shows a menu of options for the item' },
          { ar: 'يحذف العنصر فورًا', en: 'Deletes the item immediately' },
          { ar: 'يغلق الحاسوب', en: 'Shuts down the computer' },
        ],
        answer: [1],
        explain: {
          ar: 'النقر الأيمن يعرض قائمة السياق: نسخ، لصق، إعادة تسمية، خصائص. لا ينفّذ حذفًا ولا فتحًا من تلقاء نفسه.',
          en: 'Right-click opens the context menu: Copy, Paste, Rename, Properties. It does not delete or open anything by itself.',
        },
      },
      {
        id: 'cb-03-q2',
        q: { ar: 'لنقل ملف إلى مجلد بالفأرة، نستخدم:', en: 'To move a file into a folder with the mouse, you use:' },
        options: [
          { ar: 'نقرة واحدة', en: 'a single click' },
          { ar: 'نقرتين سريعتين', en: 'a double click' },
          { ar: 'السحب والإفلات', en: 'drag and drop' },
          { ar: 'التمرير', en: 'scrolling' },
        ],
        answer: [2],
        explain: {
          ar: 'السحب والإفلات يعني الضغط المستمر والتحريك ثم الإفلات فوق الهدف. النقر المزدوج يفتح فقط.',
          en: 'Drag and drop means holding the button, moving, then releasing over the target. A double click only opens.',
        },
      },
      {
        id: 'cb-03-q3',
        q: { ar: 'عندما يتحول المؤشر إلى يد صغيرة، فأنت غالبًا فوق:', en: 'When the pointer becomes a small hand, you are most likely over:' },
        options: [
          { ar: 'نص قابل للكتابة', en: 'editable text' },
          { ar: 'رابط قابل للنقر', en: 'a clickable link' },
          { ar: 'برنامج معطّل', en: 'a disabled program' },
          { ar: 'قرص صلب', en: 'a hard disk' },
        ],
        answer: [1],
        explain: {
          ar: 'اليد تعني أن العنصر قابل للنقر، وأشهرها الروابط في المتصفح. المؤشر النصي يظهر عند النص القابل للتحرير.',
          en: 'The hand means the element is clickable, most often a link in a browser. The text cursor appears over editable text.',
        },
      },
    ],
    summary: {
      ar: 'الزر الأيسر للاختيار والفتح، والأيمن للخيارات، والعجلة للتمرير، والسحب للنقل. المؤشر يخبرك بما يمكن فعله في المكان الذي تقف عليه.',
      en: 'Left button selects and opens, right button shows options, wheel scrolls, dragging moves. The pointer tells you what is possible where you are.',
    },
    sources: [GCF_CB, GCF_WIN],
    review: 'draft',
  },
  {
    id: 'cb-04',
    pathId: 'computer-basics',
    moduleId: 'cb-m2',
    order: 4,
    title: { ar: 'لوحة المفاتيح والاختصارات', en: 'The keyboard and shortcuts' },
    description: {
      ar: 'المفاتيح التي تحتاجها فعلًا، والاختصارات التي توفّر عليك دقائق كل يوم.',
      en: 'The keys you actually need, and the shortcuts that save you minutes every day.',
    },
    level: 'beginner',
    minutes: 8,
    objectives: {
      ar: ['تعرف وظيفة المفاتيح الأساسية', 'تستخدم عشرة اختصارات مفيدة', 'تكتب بالعربية والإنجليزية وتنتقل بينهما'],
      en: ['Know what the essential keys do', 'Use ten useful shortcuts', 'Type in Arabic and English and switch between them'],
    },
    sections: [
      {
        heading: { ar: 'المفاتيح التي تستخدمها كل يوم', en: 'The keys you use every day' },
        body: {
          ar: '- **Enter**: تنفيذ أو سطر جديد.\n- **Space**: مسافة.\n- **Backspace**: حذف الحرف الذي قبل المؤشر.\n- **Delete**: حذف ما بعد المؤشر، أو حذف الملف المحدد.\n- **Shift**: حرف كبير، أو الرمز الثاني على المفتاح.\n- **Caps Lock**: كتابة كل الحروف كبيرة (أطفئه إذا كتبت بالخطأ بحروف كبيرة).\n- **Tab**: الانتقال إلى الحقل التالي.\n- **Esc**: إلغاء أو خروج.\n- **Ctrl وAlt وWindows**: مفاتيح مساعدة تُستخدم مع غيرها.',
          en: '- **Enter**: confirm or new line.\n- **Space**: a space.\n- **Backspace**: delete the character before the cursor.\n- **Delete**: delete after the cursor, or delete the selected file.\n- **Shift**: capital letter, or the second symbol on a key.\n- **Caps Lock**: all capitals (turn it off if you typed in capitals by accident).\n- **Tab**: move to the next field.\n- **Esc**: cancel or exit.\n- **Ctrl, Alt, Windows**: helper keys used together with others.',
        },
      },
      {
        heading: { ar: 'اختصارات توفّر وقتك', en: 'Shortcuts that save time' },
        body: {
          ar: '- **Ctrl+C** نسخ، **Ctrl+X** قص، **Ctrl+V** لصق.\n- **Ctrl+Z** تراجع عن آخر خطوة (أهم اختصار للمبتدئ).\n- **Ctrl+S** حفظ، **Ctrl+F** بحث داخل الصفحة.\n- **Ctrl+A** تحديد الكل.\n- **Alt+Tab** التبديل بين النوافذ المفتوحة.\n- **Windows+D** إظهار سطح المكتب.\n- **Windows+L** قفل الجهاز عند مغادرة المكان.\n- **Ctrl+Shift+Esc** فتح إدارة المهام.\n\nاختصار تبديل اللغة العربية/الإنجليزية في ويندوز عادة **Alt+Shift** أو **Windows+Space** حسب الإعداد.',
          en: '- **Ctrl+C** copy, **Ctrl+X** cut, **Ctrl+V** paste.\n- **Ctrl+Z** undo the last step (the beginner’s most important shortcut).\n- **Ctrl+S** save, **Ctrl+F** find on the page.\n- **Ctrl+A** select all.\n- **Alt+Tab** switch between open windows.\n- **Windows+D** show the desktop.\n- **Windows+L** lock the machine when you leave.\n- **Ctrl+Shift+Esc** open Task Manager.\n\nSwitching Arabic/English in Windows is usually **Alt+Shift** or **Windows+Space**, depending on your settings.',
        },
      },
      {
        heading: { ar: 'الكتابة بسرعة ودقة', en: 'Typing faster and more accurately' },
        body: {
          ar: 'لا تنظر إلى يديك: انظر إلى الشاشة واستخدم الإصبعين السبّابتين للعثور على المفتاحين F وJ (فيهما نتوء صغير). هذا يسمى الصف الأوسط، ومنه تصل إلى بقية المفاتيح.\n\nابدأ ببطء ودقة، فالسرعة تأتي وحدها. عشر دقائق يوميًا لأسابيع قليلة تصنع فرقًا كبيرًا.',
          en: 'Do not look at your hands: look at the screen and use your index fingers to find the F and J keys (they have a small ridge). That is the home row, and the rest of the keys are reached from there.\n\nStart slow and accurate; speed comes by itself. Ten minutes a day for a few weeks makes a real difference.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب جملة عربية في محرر نصوص.',
        'بدّل اللغة إلى الإنجليزية واكتب جملة أخرى.',
        'استخدم Ctrl+A لتحديد الكل ثم Ctrl+C للنسخ.',
        'افتح مستندًا جديدًا والصق بـCtrl+V.',
        'جرّب Ctrl+Z للتراجع عن اللصق.',
        'احفظ الملف بـCtrl+S.',
      ],
      en: [
        'Type an English sentence in a text editor.',
        'Switch the language to Arabic and type another sentence.',
        'Use Ctrl+A to select all, then Ctrl+C to copy.',
        'Open a new document and paste with Ctrl+V.',
        'Try Ctrl+Z to undo the paste.',
        'Save the file with Ctrl+S.',
      ],
    },
    example: {
      ar: 'كتبت فقرة طويلة ثم لاحظت أنك حذفت جملة مهمة بالخطأ. لا تعِد كتابة كل شيء: اضغط Ctrl+Z مرة أو مرتين حتى تعود الجملة.',
      en: 'You wrote a long paragraph and noticed you accidentally deleted an important sentence. Do not retype it: press Ctrl+Z once or twice until it comes back.',
    },
    practice: {
      ar: 'اكتب ثلاث جمل عن يومك، ثم استخدم الاختصارات لتحديدها ونسخها ولصقها في مستند آخر.',
      en: 'Write three sentences about your day, then use shortcuts to select, copy and paste them into another document.',
      items: {
        ar: ['كتبت ثلاث جمل', 'استخدمت Ctrl+A وCtrl+C', 'لصقت في مستند آخر وحفظت'],
        en: ['I wrote three sentences', 'I used Ctrl+A and Ctrl+C', 'I pasted into another document and saved'],
      },
    },
    quiz: [
      {
        id: 'cb-04-q1',
        q: { ar: 'أي اختصار يتراجع عن آخر خطوة؟', en: 'Which shortcut undoes your last step?' },
        options: [
          { ar: 'Ctrl+S', en: 'Ctrl+S' },
          { ar: 'Ctrl+Z', en: 'Ctrl+Z' },
          { ar: 'Ctrl+P', en: 'Ctrl+P' },
          { ar: 'Alt+F4', en: 'Alt+F4' },
        ],
        answer: [1],
        explain: {
          ar: 'Ctrl+Z هو التراجع، وCtrl+S حفظ، وCtrl+P طباعة، وAlt+F4 إغلاق النافذة.',
          en: 'Ctrl+Z undoes, Ctrl+S saves, Ctrl+P prints, and Alt+F4 closes the window.',
        },
      },
      {
        id: 'cb-04-q2',
        q: { ar: 'ما الفرق بين Backspace وDelete؟', en: 'What is the difference between Backspace and Delete?' },
        options: [
          { ar: 'لا فرق بينهما', en: 'There is no difference' },
          { ar: 'Backspace يحذف قبل المؤشر وDelete بعده', en: 'Backspace deletes before the cursor, Delete after it' },
          { ar: 'Backspace يحفظ الملف', en: 'Backspace saves the file' },
          { ar: 'Delete يفتح قائمة', en: 'Delete opens a menu' },
        ],
        answer: [1],
        explain: {
          ar: 'اتجاه الحذف هو الفرق. عند حذف ملف محدد، كلاهما قد ينقله إلى سلة المحذوفات.',
          en: 'The direction of deletion is the difference. With a selected file, either key may send it to the Recycle Bin.',
        },
      },
      {
        id: 'cb-04-q3',
        q: { ar: 'لماذا نضع الإصبعين على F وJ؟', en: 'Why rest your fingers on F and J?' },
        options: [
          { ar: 'لأنهما أكبر مفتاحين', en: 'Because they are the biggest keys' },
          { ar: 'لأنهما يمثلان الصف الأوسط للكتابة بلا نظر', en: 'Because they mark the home row for touch typing' },
          { ar: 'لأنهما يفتحان البرامج', en: 'Because they open programs' },
          { ar: 'لأنهما يغيّران اللغة', en: 'Because they switch language' },
        ],
        answer: [1],
        explain: {
          ar: 'النتوء الصغير على المفتاحين يساعد أصابعك على إيجاد مكانها دون النظر، وهذا أساس الكتابة السريعة.',
          en: 'The small ridge on both keys lets your fingers find home without looking, which is the base of fast typing.',
        },
      },
    ],
    summary: {
      ar: 'معرفة عشرة مفاتيح وعشرة اختصارات تكفي للعمل بثقة. أهمها Ctrl+Z وCtrl+C وCtrl+V وCtrl+S وAlt+Tab.',
      en: 'Ten keys and ten shortcuts are enough to work confidently. The most important are Ctrl+Z, Ctrl+C, Ctrl+V, Ctrl+S and Alt+Tab.',
    },
    sources: [GCF_CB, MS_WIN],
    review: 'draft',
  },
  {
    id: 'cb-05',
    pathId: 'computer-basics',
    moduleId: 'cb-m3',
    order: 5,
    title: { ar: 'سطح المكتب والنوافذ', en: 'The desktop and windows' },
    description: {
      ar: 'أين تذهب عندما تفتح الحاسوب: الأيقونات، شريط المهام، قائمة ابدأ، وكيف تدير النوافذ.',
      en: 'Where you land when you turn the computer on: icons, the taskbar, the Start menu, and how to manage windows.',
    },
    level: 'beginner',
    minutes: 7,
    objectives: {
      ar: ['تتعرف على عناصر سطح المكتب', 'تفتح برنامجًا من قائمة ابدأ', 'تصغّر وتكبّر وتغلق النوافذ وتنتقل بينها'],
      en: ['Recognise the desktop elements', 'Open a program from the Start menu', 'Minimise, maximise, close and switch windows'],
    },
    sections: [
      {
        heading: { ar: 'سطح المكتب', en: 'The desktop' },
        body: {
          ar: 'سطح المكتب هو الشاشة التي تراها بعد تسجيل الدخول. عليه:\n\n- **الأيقونات**: رموز تفتح ملفًا أو برنامجًا.\n- **شريط المهام**: الشريط في الأسفل، فيه زر ابدأ، وأيقونات البرامج المفتوحة، والساعة، والشبكة، والصوت.\n- **الخلفية**: صورة فقط، لا وظيفة لها سوى الشكل.\n\nفي ويندوز 11 زر ابدأ والأيقونات في **منتصف** الشريط، بينما في ويندوز 10 كانا على اليسار. هذا مثال على أن الواجهة تختلف بين الإصدارات، فابحث عن الشكل لا عن المكان.',
          en: 'The desktop is the screen you see after signing in. It holds:\n\n- **Icons**: symbols that open a file or program.\n- **Taskbar**: the bar at the bottom with the Start button, icons of open programs, the clock, network, and sound.\n- **Wallpaper**: just a picture; it has no other function.\n\nIn Windows 11 the Start button and icons sit in the **middle** of the bar, while in Windows 10 they were on the left. That is an example of the interface differing between versions, so look for the shape rather than the position.',
        },
      },
      {
        heading: { ar: 'النوافذ: تصغير وتكبير وإغلاق', en: 'Windows: minimise, maximise, close' },
        body: {
          ar: 'كل برنامج يفتح في **نافذة** لها شريط عنوان في الأعلى، وعلى يمينه (أو يساره في العربية) ثلاثة أزرار:\n\n- **تصغير (−)**: تخفي النافذة إلى شريط المهام مع بقاء البرنامج يعمل.\n- **تكبير/استعادة (□)**: تجعل النافذة تملأ الشاشة، أو تعيدها لحجمها.\n- **إغلاق (×)**: تغلق البرنامج، وقد تسألك عن حفظ العمل.\n\nللانتقال بين النوافذ: انقر على أيقونتها في شريط المهام، أو استخدم **Alt+Tab**.',
          en: 'Every program opens in a **window** with a title bar at the top and three buttons on one side:\n\n- **Minimise (−)**: hides the window to the taskbar while the program keeps running.\n- **Maximise/restore (□)**: fills the screen, or returns to the previous size.\n- **Close (×)**: closes the program, sometimes asking you to save first.\n\nTo move between windows: click its taskbar icon, or press **Alt+Tab**.',
        },
      },
      {
        heading: { ar: 'قائمة ابدأ', en: 'The Start menu' },
        body: {
          ar: 'قائمة ابدأ هي فهرس جهازك: بحث عن أي برنامج أو ملف، قائمة البرامج المثبتة، الإعدادات، وإيقاف التشغيل. أسرع طريقة لفتح أي شيء: اضغط زر Windows واكتب اسم البرنامج ثم Enter.',
          en: 'The Start menu is the index of your machine: search for any program or file, the list of installed apps, settings, and shutdown. The fastest way to open anything: press the Windows key, type the program name, press Enter.',
        },
      },
    ],
    steps: {
      ar: [
        'اضغط زر Windows واكتب «حاسبة» ثم Enter.',
        'صغّر النافذة وافتحها من شريط المهام مرة أخرى.',
        'كبّر النافذة ثم استعد حجمها.',
        'افتح برنامجًا ثانيًا وبدّل بينهما بـAlt+Tab.',
        'أغلق النافذتين.',
        'اسحب أيقونة على سطح المكتب لترتيبها.',
      ],
      en: [
        'Press the Windows key, type “calculator”, press Enter.',
        'Minimise the window and reopen it from the taskbar.',
        'Maximise it, then restore it.',
        'Open a second program and switch with Alt+Tab.',
        'Close both windows.',
        'Drag an icon on the desktop to arrange it.',
      ],
    },
    example: {
      ar: 'كتبت نصًا في محرر ولم تحفظه، ثم ضغطت × وأُغلقت النافذة. الحل: افتح البرنامج مرة أخرى وابحث عن «استعادة» أو «استرداد»، وفي المستقبل اعتد Ctrl+S كل دقيقة.',
      en: 'You typed in an editor without saving and pressed ×; the window closed. Fix: reopen the program and look for “restore” or “recover”, and in future press Ctrl+S every minute.',
    },
    practice: {
      ar: 'رتّب سطح مكتبك: اجعل الأيقونات التي تستخدمها في الأعلى، واحذف ما لا تحتاجه.',
      en: 'Tidy your desktop: put the icons you use at the top and remove what you do not need.',
      items: {
        ar: ['فتحت برنامجًا من قائمة ابدأ', 'بدّلت بين نافذتين', 'رتّبت أيقونات سطح المكتب'],
        en: ['I opened a program from Start', 'I switched between two windows', 'I arranged the desktop icons'],
      },
    },
    quiz: [
      {
        id: 'cb-05-q1',
        q: { ar: 'ما الفرق بين التصغير والإغلاق؟', en: 'What is the difference between minimising and closing?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: 'التصغير يخفي النافذة والبرنامج يعمل، والإغلاق ينهي البرنامج', en: 'Minimising hides the window while the program runs; closing ends the program' },
          { ar: 'التصغير يحذف الملف', en: 'Minimising deletes the file' },
          { ar: 'الإغلاق يوقف الإنترنت', en: 'Closing stops the internet' },
        ],
        answer: [1],
        explain: {
          ar: 'التصغير يضع النافذة في شريط المهام فقط. الإغلاق ينهي تشغيل البرنامج، ولهذا يسألك عن الحفظ.',
          en: 'Minimising only sends the window to the taskbar. Closing ends the program, which is why it asks about saving.',
        },
      },
      {
        id: 'cb-05-q2',
        q: { ar: 'أسرع طريقة لفتح برنامج لا ترى أيقونته؟', en: 'The fastest way to open a program whose icon you cannot see?' },
        options: [
          { ar: 'إعادة تشغيل الحاسوب', en: 'Restart the computer' },
          { ar: 'زر Windows ثم كتابة اسم البرنامج', en: 'Windows key, then type its name' },
          { ar: 'حذف ملفات سطح المكتب', en: 'Delete desktop files' },
          { ar: 'الضغط على Esc', en: 'Press Esc' },
        ],
        answer: [1],
        explain: {
          ar: 'البحث من قائمة ابدأ يجد البرامج والملفات والإعدادات مباشرة.',
          en: 'Searching from Start finds programs, files and settings directly.',
        },
      },
      {
        id: 'cb-05-q3',
        q: { ar: 'لماذا قد يختلف مكان زر ابدأ بين جهازين؟', en: 'Why can the Start button be in a different place on two machines?' },
        options: [
          { ar: 'لأن أحدهما معطّل', en: 'Because one is broken' },
          { ar: 'لأن إصدار ويندوز مختلف', en: 'Because the Windows version differs' },
          { ar: 'لأن اللغة تغيّر مكانه', en: 'Because language moves it' },
          { ar: 'لأن الفأرة مختلفة', en: 'Because the mouse differs' },
        ],
        answer: [1],
        explain: {
          ar: 'ويندوز 11 يضع زر ابدأ في المنتصف، وويندوز 10 على اليسار. ابحث عن الشكل والوظيفة لا عن المكان الثابت.',
          en: 'Windows 11 centres the Start button; Windows 10 placed it on the left. Look for the shape and function, not a fixed position.',
        },
      },
    ],
    summary: {
      ar: 'سطح المكتب نقطة البداية: أيقونات، شريط مهام، وقائمة ابدأ للبحث والفتح. النوافذ تُصغَّر وتُكبَّر وتُغلق، وAlt+Tab ينقلك بينها.',
      en: 'The desktop is your starting point: icons, a taskbar, and Start for search and opening. Windows minimise, maximise and close, and Alt+Tab moves between them.',
    },
    sources: [GCF_WIN, MS_WIN],
    review: 'draft',
  },
  {
    id: 'cb-06',
    pathId: 'computer-basics',
    moduleId: 'cb-m4',
    order: 6,
    title: { ar: 'الملفات والمجلدات وسلة المحذوفات', en: 'Files, folders and the Recycle Bin' },
    description: {
      ar: 'كيف تُنظّم معلوماتك: إنشاء مجلد، نسخ، نقل، حذف، واستعادة ما حُذف بالخطأ.',
      en: 'How to organise your information: create a folder, copy, move, delete, and restore what was deleted by mistake.',
    },
    level: 'beginner',
    minutes: 9,
    objectives: {
      ar: ['تفرّق بين الملف والمجلد', 'تنشئ مجلدات وتعيد تسميتها', 'تنسخ وتنقل وتحذف وتستعيد'],
      en: ['Tell a file from a folder', 'Create and rename folders', 'Copy, move, delete and restore'],
    },
    sections: [
      {
        heading: { ar: 'الملف والمجلد', en: 'File and folder' },
        body: {
          ar: '**الملف** هو أي شيء تحفظه: صورة، مستند، أغنية، فيديو. **المجلد** حاوية تحمل ملفات ومجلدات أخرى، مثل درج في خزانة.\n\nكل ملف له **مسار**: سلسلة المجلدات التي تؤدي إليه، مثل `C:\\Users\\Sara\\Documents\\School`. آخر جزء هو اسم الملف وامتداده.',
          en: 'A **file** is anything you save: a photo, a document, a song, a video. A **folder** is a container that holds files and other folders, like a drawer in a cabinet.\n\nEvery file has a **path**: the chain of folders that leads to it, such as `C:\\Users\\Sara\\Documents\\School`. The last part is the file name and extension.',
        },
      },
      {
        heading: { ar: 'العمليات الخمس', en: 'The five operations' },
        body: {
          ar: '- **إنشاء**: مجلد جديد (Ctrl+Shift+N في ويندوز).\n- **إعادة تسمية**: F2 بعد التحديد، أو من النقر الأيمن.\n- **نسخ**: Ctrl+C ثم Ctrl+V — يبقى الأصل وتظهر نسخة.\n- **نقل**: Ctrl+X ثم Ctrl+V — يختفي من مكانه ويظهر في الجديد.\n- **حذف**: Delete ينقل إلى **سلة المحذوفات**، وShift+Delete يحذف نهائيًا بلا سلة.',
          en: '- **Create**: new folder (Ctrl+Shift+N in Windows).\n- **Rename**: F2 after selecting, or from the right-click menu.\n- **Copy**: Ctrl+C then Ctrl+V — the original stays and a copy appears.\n- **Move**: Ctrl+X then Ctrl+V — it leaves the old place and appears in the new one.\n- **Delete**: Delete sends it to the **Recycle Bin**; Shift+Delete deletes permanently with no bin.',
        },
      },
      {
        heading: { ar: 'سلة المحذوفات', en: 'The Recycle Bin' },
        body: {
          ar: 'سلة المحذوفات شبكة أمان. أي ملف تحذفه بالطريقة العادية يبقى فيها حتى تفرّغها. لاستعادة ملف: افتح السلة، حدّد الملف، اختر **استعادة**، فيعود إلى مكانه السابق.\n\nتحذير مهم: تفريغ السلة أو الحذف بـShift+Delete لا يمكن التراجع عنه. قبل تفريغها، راجع ما فيها.',
          en: 'The Recycle Bin is a safety net. Anything you delete normally stays there until you empty it. To restore: open the bin, select the file, choose **Restore**, and it returns to where it was.\n\nImportant warning: emptying the bin or using Shift+Delete cannot be undone. Look through it before emptying.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح مستكشف الملفات (Win+E).',
        'اذهب إلى مجلد المستندات وأنشئ مجلدًا باسم «تدريب».',
        'أنشئ ملفًا نصيًا داخله واكتب سطرًا واحدًا.',
        'أعد تسمية الملف إلى «ملاحظات».',
        'انسخه ثم الصقه في مجلد آخر.',
        'احذف النسخة، ثم استعدها من سلة المحذوفات.',
      ],
      en: [
        'Open File Explorer (Win+E).',
        'Go to Documents and create a folder named “practice”.',
        'Create a text file inside it and type one line.',
        'Rename the file to “notes”.',
        'Copy it and paste it into another folder.',
        'Delete the copy, then restore it from the Recycle Bin.',
      ],
    },
    example: {
      ar: 'أنشئ هذا التنظيم البسيط: مجلد رئيسي باسم «حياتي»، وداخله «عمل» و«دراسة» و«شخصي» و«صور». كل ملف جديد يذهب إلى أحد هذه المجلدات فورًا. تنظيم بعشر ثوانٍ يوفّر ساعات بحث لاحقًا.',
      en: 'Create this simple structure: a main folder called “Life”, with “Work”, “Study”, “Personal” and “Photos” inside. Every new file goes into one of them straight away. Ten seconds of filing saves hours of searching later.',
    },
    practice: {
      ar: 'أنشئ مجلدًا رئيسيًا باسمك، وداخله ثلاثة مجلدات، وضع في كل واحد ملفًا واحدًا على الأقل.',
      en: 'Create a main folder named after you, three folders inside it, and put at least one file in each.',
      items: {
        ar: ['أنشأت مجلدًا رئيسيًا', 'أنشأت ثلاثة مجلدات فرعية', 'وضعت ملفًا في كل مجلد'],
        en: ['I created a main folder', 'I created three subfolders', 'I put a file in each'],
      },
    },
    quiz: [
      {
        id: 'cb-06-q1',
        q: { ar: 'ما الفرق بين النسخ والنقل؟', en: 'What is the difference between copy and move?' },
        options: [
          { ar: 'النسخ يحذف الأصل', en: 'Copy deletes the original' },
          { ar: 'النقل يبقي الأصل في مكانه', en: 'Move keeps the original in place' },
          { ar: 'النسخ يبقي الأصل وينشئ نسخة، والنقل ينقل العنصر', en: 'Copy keeps the original and makes a copy; move relocates the item' },
          { ar: 'لا فرق', en: 'No difference' },
        ],
        answer: [2],
        explain: {
          ar: 'Ctrl+C ثم Ctrl+V ينسخ. Ctrl+X ثم Ctrl+V ينقل. الأول يترك نسختين، والثاني نسخة واحدة في مكان جديد.',
          en: 'Ctrl+C then Ctrl+V copies. Ctrl+X then Ctrl+V moves. The first leaves two copies; the second leaves one in a new place.',
        },
      },
      {
        id: 'cb-06-q2',
        q: { ar: 'حذفت ملفًا مهمًا بالخطأ. ما أفضل خطوة؟', en: 'You deleted an important file by mistake. Best next step?' },
        options: [
          { ar: 'أعد تشغيل الحاسوب', en: 'Restart the computer' },
          { ar: 'افتح سلة المحذوفات واستعد الملف', en: 'Open the Recycle Bin and restore the file' },
          { ar: 'افرّغ سلة المحذوفات', en: 'Empty the Recycle Bin' },
          { ar: 'احذف مجلد المستندات', en: 'Delete the Documents folder' },
        ],
        answer: [1],
        explain: {
          ar: 'الحذف العادي ينقل الملف إلى السلة. الاستعادة تعيده لمكانه. تفريغ السلة هو آخر ما تفعله، لا أوله.',
          en: 'A normal delete sends the file to the bin. Restore puts it back. Emptying the bin is the last thing to do, never the first.',
        },
      },
      {
        id: 'cb-06-q3',
        q: { ar: 'أي مما يلي حذف لا يمكن التراجع عنه؟', en: 'Which of these cannot be undone?' },
        options: [
          { ar: 'Delete', en: 'Delete' },
          { ar: 'Shift+Delete', en: 'Shift+Delete' },
          { ar: 'سحب الملف لمجلد آخر', en: 'Dragging a file into another folder' },
          { ar: 'إعادة التسمية', en: 'Renaming' },
        ],
        answer: [1],
        explain: {
          ar: 'Shift+Delete يتجاوز سلة المحذوفات. أما Delete فيضع الملف في السلة حيث يمكن استعادته.',
          en: 'Shift+Delete bypasses the Recycle Bin. Delete puts the file in the bin where it can be restored.',
        },
      },
    ],
    summary: {
      ar: 'الملف بيانات، والمجلد حاوية، والمسار يدلّ عليهما. انسخ بالنسخ واللصق، وانقل بالقص واللصق، واحذر التفريغ والحذف النهائي.',
      en: 'A file is data, a folder holds it, and the path points to it. Copy with copy-paste, move with cut-paste, and be careful with emptying and permanent deletes.',
    },
    sources: [FE, GCF_WIN],
    review: 'draft',
  },
]
