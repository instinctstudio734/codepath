import type { Lesson } from '../../lib/types'

const CS50 = { title: 'Harvard CS50x — Introduction to Computer Science', url: 'https://cs50.harvard.edu/x/' }
const MDN_ACCESS = { title: 'MDN — Accessibility', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility' }
const GCF_CB = { title: 'GCFGlobal LearnFree — Computer Basics', url: 'https://edu.gcfglobal.org/en/computerbasics/' }
const MDN_LEARN = { title: 'MDN — Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn' }

export const csLessons: Lesson[] = [
  {
    id: 'cs-01',
    pathId: 'cs-fundamentals',
    moduleId: 'cs-m1',
    order: 1,
    title: { ar: 'ما هو علم الحاسوب؟ والثنائية', en: 'What computer science is, and binary' },
    description: {
      ar: 'لماذا يفهم الحاسوب صفرًا وواحدًا فقط، وكيف يتحول ذلك إلى صور ونصوص وأصوات.',
      en: 'Why a computer understands only zero and one, and how that becomes text, images and sound.',
    },
    level: 'intermediate',
    minutes: 10,
    objectives: {
      ar: ['تشرح معنى علم الحاسوب', 'تعدّ بالثنائي', 'تفهم كيف يُمثَّل النص واللون'],
      en: ['Explain what computer science is', 'Count in binary', 'Understand how text and colour are represented'],
    },
    sections: [
      {
        heading: { ar: 'العلم وراء الآلة', en: 'The science behind the machine' },
        body: {
          ar: 'علم الحاسوب لا يدرس الأجهزة فقط، بل يدرس **المشكلات وطرق حلها**: كيف نخزّن معلومة، كيف نرتّب بيانات، كيف نجد أسرع طريق. البرمجة أداة تنفيذ، وعلم الحاسوب هو التفكير قبلها.\n\nلهذا يستطيع من يفهم الأساسيات أن يتعلم أي لغة جديدة بسرعة: المبادئ مشتركة، والصيغة تتغيّر.',
          en: 'Computer science is not only about machines; it studies **problems and how to solve them**: how to store information, how to order data, how to find the fastest route. Programming is the tool of execution; computer science is the thinking before it.\n\nThat is why someone who understands the fundamentals can learn any new language quickly: the principles are shared, the syntax changes.',
        },
      },
      {
        heading: { ar: 'الثنائية', en: 'Binary' },
        body: {
          ar: 'الدائرة الكهربائية حالتان: يعمل أو لا يعمل. لذلك يمثّل الحاسوب كل شيء بـ**بت** قيمته 0 أو 1. ثمانية بتات = **بايت**، وهو ما يكفي لتمثيل حرف واحد.\n\nالعدّ الثنائي مثل العدّ العشري لكن بالأساس 2:\n\n- 0 = 0\n- 1 = 1\n- 2 = 10\n- 3 = 11\n- 4 = 100\n- 5 = 101\n\nالقيمة تُحسب بجمع قوى 2: `101` = 4 + 0 + 1 = 5.',
          en: 'An electric circuit has two states: on or off. That is why a computer represents everything with a **bit** worth 0 or 1. Eight bits = a **byte**, enough for one character.\n\nCounting in binary works like decimal but with base 2:\n\n- 0 = 0\n- 1 = 1\n- 2 = 10\n- 3 = 11\n- 4 = 100\n- 5 = 101\n\nA value is the sum of powers of 2: `101` = 4 + 0 + 1 = 5.',
        },
      },
      {
        heading: { ar: 'من الأصفار إلى المعنى', en: 'From zeros to meaning' },
        body: {
          ar: 'الأصفار والآحاد لا معنى لها وحدها؛ **الاتفاق** هو ما يمنحها معنى:\n\n- **النص**: جدول ترميز مثل ASCII أو Unicode يربط رقمًا بحرف. `A` = 65، وحرف عربي يحتاج أكثر من بايت، ولهذا يستخدم UTF-8 بايتين أو أكثر.\n- **الصورة**: كل نقطة (بكسل) لها ثلاثة أرقام للون الأحمر والأخضر والأزرق، من 0 إلى 255.\n- **الصوت**: قياسات متتابعة لموجة الصوت.\n- **الفيديو**: صور متتابعة بسرعة 24-30 في الثانية مع صوت.',
          en: 'Zeros and ones mean nothing alone; **agreement** gives them meaning:\n\n- **Text**: an encoding table such as ASCII or Unicode maps a number to a character. `A` = 65, an Arabic letter needs more than one byte, which is why UTF-8 uses two or more.\n- **Images**: each pixel has three numbers for red, green and blue, from 0 to 255.\n- **Sound**: a sequence of measurements of a sound wave.\n- **Video**: images in sequence at 24-30 per second, with audio.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب الأرقام من 0 إلى 10 بالثنائي على ورقة.',
        'حوّل 1011 إلى عشري.',
        'حوّل 12 إلى ثنائي.',
        'افتح أداة الألوان في أي برنامج وابحث عن قيمة لون مثل #159A83.',
        'لاحظ أن كل زوجين من الأرقام يمثّل أحمر وأخضر وأزرق.',
      ],
      en: [
        'Write the numbers 0 to 10 in binary on paper.',
        'Convert 1011 to decimal.',
        'Convert 12 to binary.',
        'Open the colour picker in any app and look at a colour value such as #159A83.',
        'Note that each pair of digits is red, green and blue.',
      ],
    },
    example: {
      ar: 'اللون `#159A83`: 15 أحمر، 9A أخضر، 83 أزرق (بالست عشري). لو كانت كل قيمة بايت، فالصورة بحجم 1920×1080 تحتاج نحو 6 ميجابايت قبل أي ضغط، ولهذا تُضغط الصور بصيغ مثل JPG.',
      en: 'The colour `#159A83`: 15 red, 9A green, 83 blue (hexadecimal). If each value is a byte, a 1920×1080 image needs about 6 MB before compression, which is why images are compressed into formats such as JPG.',
    },
    practice: {
      ar: 'حوّل إلى ثنائي: 3، 7، 8، 15. ثم تحقق من إجاباتك بجمع قوى 2.',
      en: 'Convert to binary: 3, 7, 8, 15. Then check your answers by summing powers of 2.',
      items: {
        ar: ['حولت أربعة أرقام', 'تحققت بجمع القوى', 'فهمت معنى البايت'],
        en: ['I converted four numbers', 'I checked by summing powers', 'I understand what a byte is'],
      },
    },
    quiz: [
      {
        id: 'cs-01-q1',
        q: { ar: 'كم قيمة 101 بالثنائي؟', en: 'What is 101 in binary worth?' },
        options: [
          { ar: '3', en: '3' },
          { ar: '5', en: '5' },
          { ar: '7', en: '7' },
          { ar: '101', en: '101' },
        ],
        answer: [1],
        explain: {
          ar: '101 = 4 + 0 + 1 = 5. كل خانة تمثّل قوة للعدد 2 من اليمين لليسار.',
          en: '101 = 4 + 0 + 1 = 5. Each digit is a power of 2, right to left.',
        },
      },
      {
        id: 'cs-01-q2',
        q: { ar: 'كم بت في البايت؟', en: 'How many bits are in a byte?' },
        options: [
          { ar: '4', en: '4' },
          { ar: '8', en: '8' },
          { ar: '16', en: '16' },
          { ar: '2', en: '2' },
        ],
        answer: [1],
        explain: {
          ar: 'البايت 8 بتات، ويكفي لتمثيل حرف لاتيني واحد، أو جزء من حرف عربي في UTF-8.',
          en: 'A byte is 8 bits, enough for one Latin character or part of an Arabic character in UTF-8.',
        },
      },
      {
        id: 'cs-01-q3',
        q: { ar: 'لماذا يستخدم الحاسوب الثنائية؟', en: 'Why does a computer use binary?' },
        options: [
          { ar: 'لأن الأرقام الكبيرة صعبة', en: 'Because large numbers are hard' },
          { ar: 'لأن الدوائر الكهربائية لها حالتان واضحتان', en: 'Because electric circuits have two clear states' },
          { ar: 'لتوفير الكهرباء', en: 'To save electricity' },
          { ar: 'لأنها أسرع في الطباعة', en: 'Because it types faster' },
        ],
        answer: [1],
        explain: {
          ar: 'التمييز بين «تيار» و«لا تيار» موثوق جدًا. لو استخدمنا عشر حالات، لأصبح الخطأ في القراءة كثيرًا.',
          en: 'Telling “current” from “no current” is very reliable. With ten states, reading errors would be frequent.',
        },
      },
    ],
    summary: {
      ar: 'علم الحاسوب تفكير في حل المشكلات. الثنائية أساس التمثيل: نص وصورة وصوت كلها أرقام باتفاق على معناها.',
      en: 'Computer science is thinking about problem solving. Binary is the base of representation: text, images and sound are all numbers by agreement.',
    },
    sources: [CS50, GCF_CB],
    review: 'draft',
  },
  {
    id: 'cs-02',
    pathId: 'cs-fundamentals',
    moduleId: 'cs-m2',
    order: 2,
    title: { ar: 'الخوارزميات والمخططات الانسيابية', en: 'Algorithms and flowcharts' },
    description: {
      ar: 'كيف تحوّل مشكلة إلى خطوات دقيقة، وكيف ترسمها قبل أن تكتب سطر كود واحد.',
      en: 'How to turn a problem into precise steps, and how to draw them before writing a line of code.',
    },
    level: 'intermediate',
    minutes: 10,
    objectives: {
      ar: ['تكتب خوارزمية بخطوات محددة', 'ترسم مخططًا انسيابيًا', 'تتعرف على تعقيد الخوارزمية بشكل مبدئي'],
      en: ['Write an algorithm with precise steps', 'Draw a flowchart', 'Recognise algorithm complexity at a basic level'],
    },
    sections: [
      {
        heading: { ar: 'الخوارزمية', en: 'The algorithm' },
        body: {
          ar: 'الخوارزمية سلسلة خطوات محددة وغير غامضة تنتهي بنتيجة. مثال: إيجاد أكبر رقم في قائمة:\n\n1. اجعل الأكبر = أول عنصر.\n2. لكل عنصر في القائمة:\n3. إن كان العنصر أكبر من الأكبر، اجعل الأكبر = العنصر.\n4. أعد الأكبر.\n\n**الخصائص**: خطوات منتهية، كل خطوة واضحة، تعمل مع أي مدخل صحيح. لو كانت الخطوة «رتّب القائمة» فهي غير كافية لأنها تخفي خوارزمية أخرى.',
          en: 'An algorithm is a sequence of precise, unambiguous steps that ends in a result. Example: find the largest number in a list:\n\n1. Set largest = the first item.\n2. For each item in the list:\n3. If the item is larger than largest, set largest = item.\n4. Return largest.\n\n**Properties**: finite steps, each step clear, works for any valid input. If a step says “sort the list”, that is not enough because it hides another algorithm.',
        },
      },
      {
        heading: { ar: 'المخطط الانسيابي', en: 'The flowchart' },
        body: {
          ar: 'المخطط رسم للخوارزمية:\n\n- **بيضاوي**: بداية ونهاية.\n- **مستطيل**: عملية.\n- **معيّن**: قرار (نعم/لا).\n- **متوازي أضلاع**: إدخال أو إخراج.\n- **سهم**: اتجاه التنفيذ.\n\nالرسم يكشف الثقوب قبل البرمجة: مسار بلا نهاية، أو حالة لم تُعالج. دقيقتان بالورقة توفّران ساعة تصحيح.',
          en: 'A flowchart draws the algorithm:\n\n- **Oval**: start and end.\n- **Rectangle**: a process.\n- **Diamond**: a decision (yes/no).\n- **Parallelogram**: input or output.\n- **Arrow**: direction of flow.\n\nDrawing exposes holes before programming: a path with no exit, or a case you never handled. Two minutes on paper save an hour of debugging.',
        },
      },
      {
        heading: { ar: 'الكفاءة بإيجاز', en: 'Efficiency in brief' },
        body: {
          ar: 'خوارزميتان قد تعطيان نفس النتيجة بسرعات مختلفة جدًا. البحث الخطي يفحص عنصرًا عنصرًا (n خطوة)، والبحث الثنائي في قائمة مرتبة يقسم المسافة نصفين (log₂ n خطوة).\n\nمليون عنصر: البحث الخطي قد يحتاج مليون مقارنة، والثنائي نحو 20. لهذا يهم الترتيب والاختيار الصحيح للخوارزمية.',
          en: 'Two algorithms can give the same result at very different speeds. Linear search checks item by item (n steps), while binary search on a sorted list halves the range (log₂ n steps).\n\nA million items: linear search may need a million comparisons, binary about 20. That is why ordering and choosing the right algorithm matters.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب خوارزمية «تحضير كوب شاي» بخطوات غير غامضة.',
        'ارسمها مخططًا انسيابيًا على ورقة.',
        'اكتب خوارزمية إيجاد أصغر رقم في قائمة.',
        'ارسم مخططها مع قرار واحد على الأقل.',
        'جرّبها على قائمة من خمسة أرقام يدويًا.',
      ],
      en: [
        'Write an algorithm for “making a cup of tea” with unambiguous steps.',
        'Draw it as a flowchart on paper.',
        'Write an algorithm to find the smallest number in a list.',
        'Draw its flowchart with at least one decision.',
        'Trace it by hand on a list of five numbers.',
      ],
    },
    example: {
      ar: 'خوارزمية التحقق من كلمة المرور:\n\n1. اقرأ كلمة المرور.\n2. إن كان طولها أقل من 8 ← اطبع «قصيرة» وتوقف.\n3. إن لم تحتوِ رقمًا ← اطبع «أضف رقمًا» وتوقف.\n4. اطبع «مقبولة».\n\nكل خطوة قابلة للتنفيذ مباشرة، ولا يوجد مسار بلا نهاية.',
      en: 'A password check algorithm:\n\n1. Read the password.\n2. If its length is under 8 → print “too short” and stop.\n3. If it contains no digit → print “add a digit” and stop.\n4. Print “accepted”.\n\nEvery step is directly executable, and no path is left without an exit.',
    },
    practice: {
      ar: 'اكتب خوارزمية ومخططًا لبرنامج يحسب مجموع أرقام يدخلها المستخدم حتى يكتب صفرًا.',
      en: 'Write an algorithm and flowchart for a program that sums numbers entered until the user types zero.',
      items: {
        ar: ['كتبت خطوات محددة', 'رسمت مخططًا بقرار', 'تابعت التنفيذ يدويًا'],
        en: ['I wrote precise steps', 'I drew a flowchart with a decision', 'I traced the run by hand'],
      },
    },
    quiz: [
      {
        id: 'cs-02-q1',
        q: { ar: 'ما شكل القرار في المخطط الانسيابي؟', en: 'Which shape is a decision in a flowchart?' },
        options: [
          { ar: 'مستطيل', en: 'Rectangle' },
          { ar: 'معيّن', en: 'Diamond' },
          { ar: 'بيضاوي', en: 'Oval' },
          { ar: 'دائرة', en: 'Circle' },
        ],
        answer: [1],
        explain: {
          ar: 'المعيّن للقرارات ذات المسارين (نعم/لا). المستطيل للعمليات والبيضاوي للبداية والنهاية.',
          en: 'A diamond is for two-way decisions (yes/no). Rectangles are processes and ovals mark start and end.',
        },
      },
      {
        id: 'cs-02-q2',
        q: { ar: 'أي خطوة ليست خوارزمية جيدة؟', en: 'Which step is not a good algorithm step?' },
        options: [
          { ar: 'اجعل الأكبر = أول عنصر', en: 'Set largest = first item' },
          { ar: 'رتّب القائمة ترتيبًا صحيحًا', en: 'Sort the list properly' },
          { ar: 'أضف 1 إلى العدّاد', en: 'Add 1 to the counter' },
          { ar: 'اطبع النتيجة', en: 'Print the result' },
        ],
        answer: [1],
        explain: {
          ar: '«رتّب ترتيبًا صحيحًا» غامضة وتخفي خطوات. الخوارزمية تحتاج خطوات مباشرة قابلة للتنفيذ.',
          en: '“Sort properly” is vague and hides steps. An algorithm needs direct, executable steps.',
        },
      },
      {
        id: 'cs-02-q3',
        q: { ar: 'لماذا البحث الثنائي أسرع من الخطي؟', en: 'Why is binary search faster than linear search?' },
        options: [
          { ar: 'لأنه يستخدم جهازًا أسرع', en: 'Because it uses a faster machine' },
          { ar: 'لأنه يقسم نطاق البحث نصفين كل مرة', en: 'Because it halves the search range each time' },
          { ar: 'لأنه يبحث في كل عنصر مرتين', en: 'Because it checks each item twice' },
          { ar: 'لأنه لا يحتاج مقارنات', en: 'Because it needs no comparisons' },
        ],
        answer: [1],
        explain: {
          ar: 'التقسيم النصفي يقلّل عدد الخطوات من n إلى log₂ n، لكنه يشترط قائمة مرتبة.',
          en: 'Halving reduces the number of steps from n to log₂ n, but it requires a sorted list.',
        },
      },
    ],
    summary: {
      ar: 'الخوارزمية خطوات محددة تنتهي بنتيجة. المخطط يكشف الثقوب قبل الكود. واختيار الخوارزمية الصحيحة يغيّر السرعة جذريًا.',
      en: 'An algorithm is precise steps ending in a result. A flowchart exposes holes before code. Choosing the right algorithm changes speed dramatically.',
    },
    sources: [CS50, MDN_LEARN],
    review: 'draft',
  },
  {
    id: 'cs-03',
    pathId: 'cs-fundamentals',
    moduleId: 'cs-m3',
    order: 3,
    title: { ar: 'أنظمة التشغيل والشبكات وقواعد البيانات', en: 'Operating systems, networks and databases' },
    description: {
      ar: 'من يدير الجهاز؟ كيف تصل الرسالة إلى الطرف الآخر؟ وأين تُحفظ ملايين السجلات؟',
      en: 'Who manages the machine? How does a message reach the other side? And where are millions of records kept?',
    },
    level: 'intermediate',
    minutes: 10,
    objectives: {
      ar: ['تشرح دور نظام التشغيل', 'تفهم فكرة العناوين والشبكات', 'تعرف متى تحتاج قاعدة بيانات'],
      en: ['Explain the role of an operating system', 'Understand addresses and networks', 'Know when a database is needed'],
    },
    sections: [
      {
        heading: { ar: 'نظام التشغيل', en: 'The operating system' },
        body: {
          ar: 'نظام التشغيل (ويندوز، لينكس، ماك، أندرويد) طبقة بينك وبين العتاد. وظائفه:\n\n- **إدارة الملفات**: أين تُخزَّن وكيف تُقرأ.\n- **جدولة العمليات**: من يستخدم المعالج ومتى.\n- **إدارة الذاكرة**: توزيعها بين البرامج وحمايتها من بعضها.\n- **التعريفات**: تمكين النظام من التحدث مع الأجهزة.\n- **الأمان**: صلاحيات المستخدمين.\n\nالبرامج لا تلمس العتاد مباشرة، بل تطلب من النظام. لهذا يعمل نفس البرنامج على أجهزة مختلفة.',
          en: 'An operating system (Windows, Linux, macOS, Android) is a layer between you and the hardware. Its jobs:\n\n- **File management**: where things are stored and how they are read.\n- **Process scheduling**: who uses the CPU and when.\n- **Memory management**: sharing it between programs and keeping them apart.\n- **Drivers**: letting the system talk to devices.\n- **Security**: user permissions.\n\nPrograms do not touch hardware directly; they ask the system. That is why the same program runs on different machines.',
        },
      },
      {
        heading: { ar: 'الشبكات', en: 'Networks' },
        body: {
          ar: 'كل جهاز على الشبكة له **عنوان IP**. الرسائل تُقسَّم إلى **حزم** صغيرة، كل حزمة تحمل المصدر والوجهة، وتُعاد تجميعها عند الوصول.\n\n- **LAN**: شبكة محلية داخل بيت أو مكتب.\n- **WAN**: شبكة واسعة مثل الإنترنت.\n- **الموجّه (Router)**: يوجّه الحزم بين الشبكات.\n- **TCP/IP**: بروتوكولات تضمن الوصول والترتيب.\n\n**DNS** يترجم الأسماء إلى عناوين، و**HTTPS** يشفّر النقل بين المتصفح والخادم.',
          en: 'Every device on a network has an **IP address**. Messages are split into small **packets**, each carrying source and destination, then reassembled on arrival.\n\n- **LAN**: a local network in a home or office.\n- **WAN**: a wide network such as the internet.\n- **Router**: directs packets between networks.\n- **TCP/IP**: protocols that handle delivery and ordering.\n\n**DNS** translates names into addresses, and **HTTPS** encrypts traffic between browser and server.',
        },
      },
      {
        heading: { ar: 'قواعد البيانات', en: 'Databases' },
        body: {
          ar: 'عندما تصبح البيانات كثيرة ومعقدة، لا يكفي ملف جدول. قاعدة البيانات تنظّمها وتضمن:\n\n- **عدم التكرار** غير الضروري.\n- **السلامة**: لا يُسجَّل طلب لعميل غير موجود.\n- **الاستعلام السريع**: «أعطني كل طلبات نوفمبر» في أجزاء من الثانية.\n- **التزامن**: عدة مستخدمين في وقت واحد بلا تضارب.\n\nأشهر نوع: **قواعد العلاقات** (SQL) بجداول ومفاتيح. وهناك NoSQL لبيانات غير منتظمة مثل مستندات JSON. التطبيقات الصغيرة قد تكفيها بيانات محلية، وهذا التطبيق نفسه يحفظ تقدمك في متصفحك لا في قاعدة بيانات.',
          en: 'When data becomes large and complex, a spreadsheet file is not enough. A database organises it and guarantees:\n\n- **No unnecessary duplication**.\n- **Integrity**: no order recorded for a customer who does not exist.\n- **Fast queries**: “give me all November orders” in fractions of a second.\n- **Concurrency**: many users at once without conflict.\n\nBest known type: **relational** databases (SQL) with tables and keys. NoSQL suits irregular data such as JSON documents. Small apps may only need local data, and this very app stores your progress in your browser rather than a database.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح إدارة المهام ولاحظ عدد العمليات التي يديرها النظام.',
        'اعرف عنوان IP لجهازك (من إعدادات الشبكة).',
        'اعرف عنوان الراوتر (غالبًا 192.168.1.1).',
        'افتح موقعًا وابحث عن عنوان IP الخاص به بأداة ping في الطرفية.',
        'فكّر في تطبيق تستخدمه: ما البيانات التي يخزّنها في قاعدة بيانات؟',
      ],
      en: [
        'Open Task Manager and note how many processes the system manages.',
        'Find your device’s IP address in network settings.',
        'Find the router address (often 192.168.1.1).',
        'Open a site and look up its IP with ping in a terminal.',
        'Think of an app you use: what data does it store in a database?',
      ],
    },
    example: {
      ar: 'مكتبة: جدول الكتب، جدول الأعضاء، جدول الاستعارات. الاستعارة تربط كتابًا بعضو بتاريخ. لو حُذف عضو، تمنع قاعدة البيانات حذف استعاراته أو تحدد ما يحدث لها بقاعدة واضحة.',
      en: 'A library: a books table, a members table, a loans table. A loan links a book to a member with a date. If a member is deleted, the database prevents deleting their loans or defines exactly what happens.',
    },
    practice: {
      ar: 'ارسم ثلاثة جداول لتطبيق صغير (طلاب، مواد، تسجيل) وحدد المفتاح في كل جدول.',
      en: 'Sketch three tables for a small app (students, courses, enrolment) and mark the key in each.',
      items: {
        ar: ['عرفت عنوان IP لجهازي', 'رأيت عدد العمليات في النظام', 'رسمت ثلاثة جداول'],
        en: ['I found my device IP', 'I saw the process count', 'I sketched three tables'],
      },
    },
    quiz: [
      {
        id: 'cs-03-q1',
        q: { ar: 'ما وظيفة نظام التشغيل؟', en: 'What is the operating system’s job?' },
        options: [
          { ar: 'تشغيل الألعاب فقط', en: 'Running games only' },
          { ar: 'إدارة العتاد والملفات والذاكرة والعمليات', en: 'Managing hardware, files, memory and processes' },
          { ar: 'تجميل الشاشة', en: 'Decorating the screen' },
          { ar: 'توفير الإنترنت', en: 'Providing internet' },
        ],
        answer: [1],
        explain: {
          ar: 'النظام طبقة وسيطة تدير الموارد وتحمي البرامج من بعضها وتتيح لها استخدام الأجهزة.',
          en: 'The system is the middle layer that manages resources, isolates programs, and lets them use devices.',
        },
      },
      {
        id: 'cs-03-q2',
        q: { ar: 'ماذا يفعل DNS؟', en: 'What does DNS do?' },
        options: [
          { ar: 'يشفّر البيانات', en: 'Encrypts data' },
          { ar: 'يحوّل الأسماء إلى عناوين IP', en: 'Turns names into IP addresses' },
          { ar: 'يضغط الصور', en: 'Compresses images' },
          { ar: 'ينظّم الملفات', en: 'Organises files' },
        ],
        answer: [1],
        explain: {
          ar: 'DNS مترجم بين اسم الموقع وعنوانه الرقمي. التشفير وظيفة HTTPS لا DNS.',
          en: 'DNS translates between a site name and its numeric address. Encryption is HTTPS’s job, not DNS’s.',
        },
      },
      {
        id: 'cs-03-q3',
        q: { ar: 'متى تحتاج قاعدة بيانات بدل ملف جدول؟', en: 'When do you need a database instead of a spreadsheet?' },
        options: [
          { ar: 'عندما تصبح البيانات كبيرة ومتعددة المستخدمين وتحتاج سلامة', en: 'When data is large, multi-user and needs integrity' },
          { ar: 'عندما تريد تنسيق خلايا', en: 'When you want cell formatting' },
          { ar: 'عندما تحتاج رسمًا بيانيًا', en: 'When you need a chart' },
          { ar: 'أبدًا', en: 'Never' },
        ],
        answer: [0],
        explain: {
          ar: 'الجداول ممتازة للتحليل الصغير. القواعد تناسب الحجم والتزامن والعلاقات والقيود.',
          en: 'Spreadsheets are great for small analysis. Databases suit volume, concurrency, relationships and constraints.',
        },
      },
    ],
    summary: {
      ar: 'نظام التشغيل يدير الجهاز، والشبكة تنقل الحزم بين عناوين، وقاعدة البيانات تحفظ العلاقات بأمان. كلها طبقات تبني عليها البرمجة.',
      en: 'The operating system manages the machine, the network moves packets between addresses, and a database keeps relationships safe. All are layers that programming builds on.',
    },
    sources: [CS50, MDN_ACCESS],
    review: 'draft',
  },
]
