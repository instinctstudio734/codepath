import type { Lesson } from '../../lib/types'

const MDN_LEARN = { title: 'MDN — Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn' }
const MDN_HTML = { title: 'MDN — HTML: HyperText Markup Language', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' }
const MDN_CSS = { title: 'MDN — CSS: Cascading Style Sheets', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' }
const MDN_JS = { title: 'MDN — JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' }
const MDN_BOX = { title: 'MDN — The box model', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model' }
const MDN_FLEX = { title: 'MDN — Flexbox', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox' }
const MDN_GRID = { title: 'MDN — CSS grid layout', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids' }
const MDN_FORMS = { title: 'MDN — Web forms', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms' }
const MDN_SERVER = { title: 'MDN — What is a web server?', url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_web_server' }
const MDN_SCRIPT = { title: 'MDN — Dynamic scripting with JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting' }

export const webLessons: Lesson[] = [
  {
    id: 'web-01',
    pathId: 'web-development',
    moduleId: 'web-m1',
    order: 1,
    title: { ar: 'كيف يعمل الويب؟', en: 'How the web works' },
    description: {
      ar: 'رحلة الصفحة من خادم بعيد إلى شاشتك، وما دور HTML وCSS وجافاسكربت فيها.',
      en: 'A page’s journey from a distant server to your screen, and the roles of HTML, CSS and JavaScript.',
    },
    level: 'easy',
    minutes: 8,
    objectives: {
      ar: ['تشرح ما يحدث عند فتح موقع', 'تفرّق بين دور HTML وCSS وجافاسكربت', 'تفتح أدوات المطور وتقرأ صفحة'],
      en: ['Explain what happens when you open a site', 'Separate the roles of HTML, CSS and JavaScript', 'Open developer tools and read a page'],
    },
    sections: [
      {
        heading: { ar: 'الطلب والاستجابة', en: 'Request and response' },
        body: {
          ar: 'عندما تكتب عنوانًا في المتصفح:\n\n1. يحوّل المتصفح الاسم إلى عنوان رقمي (IP) عبر **DNS**، وهو دفتر هاتف الإنترنت.\n2. يرسل المتصفح **طلب HTTP** إلى الخادم: «أعطني هذه الصفحة».\n3. يردّ الخادم بـ**استجابة**: ملف HTML، وأحيانًا معه CSS وصور وسكربتات.\n4. يقرأ المتصفح HTML ويبني منه شجرة الصفحة، ثم يطبّق CSS، ثم ينفّذ جافاسكربت.\n\nكل هذا يحدث في أقل من ثانية عادة.',
          en: 'When you type an address in the browser:\n\n1. The browser turns the name into a numeric address (IP) using **DNS**, the internet’s phone book.\n2. The browser sends an **HTTP request** to the server: “give me this page”.\n3. The server replies with a **response**: an HTML file, often with CSS, images and scripts.\n4. The browser reads the HTML and builds the page tree, applies CSS, then runs JavaScript.\n\nAll of that usually takes under a second.',
        },
      },
      {
        heading: { ar: 'الثلاثة التي تصنع الصفحة', en: 'The three that make a page' },
        body: {
          ar: '- **HTML**: الهيكل والمحتوى. العناوين، الفقرات، الصور، الروابط. يشبه هيكل البيت.\n- **CSS**: الشكل. الألوان، الخطوط، المسافات، الترتيب. يشبه الطلاء والأثاث.\n- **جافاسكربت**: السلوك والتفاعل. الضغط على زر، إظهار قائمة، التحقق من نموذج. يشبه الكهرباء والمفاتيح.\n\nصفحة بـHTML وحده تعمل وتُقرأ، لكنها تبدو بسيطة. صفحة بلا HTML لا وجود لها.',
          en: '- **HTML**: structure and content. Headings, paragraphs, images, links. It is the frame of the house.\n- **CSS**: appearance. Colours, fonts, spacing, layout. It is the paint and furniture.\n- **JavaScript**: behaviour and interaction. Button clicks, showing a menu, validating a form. It is the wiring and switches.\n\nAn HTML-only page works and can be read, though it looks plain. A page without HTML does not exist.',
        },
      },
      {
        heading: { ar: 'أدوات المطور', en: 'Developer tools' },
        body: {
          ar: 'اضغط **F12** أو Ctrl+Shift+I في أي متصفح. ستجد:\n\n- **Elements**: شجرة HTML الحالية، ويمكنك تعديلها مؤقتًا لترى الأثر.\n- **Console**: رسائل الأخطاء وتشغيل جافاسكربت مباشرة.\n- **Network**: كل ملف تم تنزيله وحجمه وزمنه.\n- **Device toolbar** (Ctrl+Shift+M): معاينة الصفحة بمقاس هاتف.\n\nهذه الأدوات مجانية في كل متصفح، وهي أفضل معلم لك.',
          en: 'Press **F12** or Ctrl+Shift+I in any browser. You will find:\n\n- **Elements**: the live HTML tree, which you can edit temporarily to see the effect.\n- **Console**: error messages and running JavaScript directly.\n- **Network**: every file downloaded, its size and timing.\n- **Device toolbar** (Ctrl+Shift+M): preview the page at phone size.\n\nThese tools are free in every browser and are the best teacher you have.',
        },
      },
    ],
    steps: {
      ar: [
        'افتح أي موقع واضغط F12.',
        'ابحث في Elements عن عنوان الصفحة الرئيسي.',
        'غيّر نص العنوان مؤقتًا وشاهد التغيير.',
        'افتح Console واكتب: document.title',
        'افتح Device toolbar وجرّب مقاس 390 بكسل.',
      ],
      en: [
        'Open any site and press F12.',
        'Find the main heading in Elements.',
        'Change its text temporarily and watch the change.',
        'Open Console and type: document.title',
        'Open the Device toolbar and try 390px width.',
      ],
    },
    example: {
      ar: 'صفحة بسيطة كاملة في ملف واحد:\n\n```html\n<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head><title>تجربة</title></head>\n  <body><h1>مرحبًا</h1></body>\n</html>\n```\n\nاحفظها باسم index.html وافتحها بالمتصفح. هذه صفحة حقيقية تعمل دون إنترنت.',
      en: 'A complete simple page in one file:\n\n```html\n<!DOCTYPE html>\n<html lang="en">\n  <head><title>Test</title></head>\n  <body><h1>Hello</h1></body>\n</html>\n```\n\nSave it as index.html and open it in the browser. That is a real page that works offline.',
    },
    practice: {
      ar: 'افتح أدوات المطور في موقع تحبه، واكتب في Console اسم الصفحة الظاهر في التبويب.',
      en: 'Open developer tools on a site you like and print its title in the Console.',
      items: {
        ar: ['فتحت أدوات المطور', 'وجدت عنصر h1 في Elements', 'شغّلت أمرًا في Console'],
        en: ['I opened developer tools', 'I found an h1 in Elements', 'I ran a command in the Console'],
      },
    },
    quiz: [
      {
        id: 'web-01-q1',
        q: { ar: 'أي لغة تصنع هيكل الصفحة؟', en: 'Which language builds the page structure?' },
        options: [
          { ar: 'HTML', en: 'HTML' },
          { ar: 'CSS', en: 'CSS' },
          { ar: 'JavaScript', en: 'JavaScript' },
          { ar: 'Python', en: 'Python' },
        ],
        answer: [0],
        explain: {
          ar: 'HTML هو الهيكل والمحتوى. CSS للشكل، وجافاسكربت للسلوك.',
          en: 'HTML is structure and content. CSS is appearance, and JavaScript is behaviour.',
        },
      },
      {
        id: 'web-01-q2',
        q: { ar: 'ما وظيفة DNS؟', en: 'What does DNS do?' },
        options: [
          { ar: 'يحوّل اسم الموقع إلى عنوان رقمي', en: 'Turns a site name into a numeric address' },
          { ar: 'يجمّل الصفحة', en: 'Styles the page' },
          { ar: 'يخزّن الصور', en: 'Stores images' },
          { ar: 'يحمي كلمات المرور', en: 'Protects passwords' },
        ],
        answer: [0],
        explain: {
          ar: 'DNS يشبه دفتر الهاتف: يترجم example.com إلى عنوان IP يفهمه الحاسوب.',
          en: 'DNS is like a phone book: it translates example.com into an IP address the computer understands.',
        },
      },
      {
        id: 'web-01-q3',
        q: { ar: 'أين ترى أخطاء جافاسكربت في المتصفح؟', en: 'Where do you see JavaScript errors in the browser?' },
        options: [
          { ar: 'Console', en: 'The Console' },
          { ar: 'Network', en: 'Network' },
          { ar: 'Elements', en: 'Elements' },
          { ar: 'قائمة المفضلة', en: 'The bookmarks list' },
        ],
        answer: [0],
        explain: {
          ar: 'Console يعرض الأخطاء والرسائل، وهو أول ما تفتحه عند تعطّل سكربت.',
          en: 'The Console shows errors and messages, and it is the first thing to open when a script misbehaves.',
        },
      },
    ],
    summary: {
      ar: 'المتصفح يطلب، والخادم يستجيب، ثم يبني المتصفح الصفحة من HTML وCSS وجافاسكربت. أدوات المطور تريك كل هذا مباشرة.',
      en: 'The browser requests, the server responds, and the browser builds the page from HTML, CSS and JavaScript. Developer tools show you all of it live.',
    },
    sources: [MDN_LEARN, MDN_SERVER],
    review: 'draft',
  },
  {
    id: 'web-02',
    pathId: 'web-development',
    moduleId: 'web-m2',
    order: 2,
    title: { ar: 'هيكل HTML', en: 'HTML structure' },
    description: {
      ar: 'الوسوم والعناصر والسمات، وأول صفحة تكتبها بيدك من الصفر.',
      en: 'Tags, elements and attributes, and the first page you write yourself from scratch.',
    },
    level: 'easy',
    minutes: 10,
    objectives: {
      ar: ['تكتب صفحة HTML كاملة', 'تستخدم العناوين والفقرات والقوائم', 'تفهم السمات والوسوم المتداخلة'],
      en: ['Write a complete HTML page', 'Use headings, paragraphs and lists', 'Understand attributes and nesting'],
    },
    sections: [
      {
        heading: { ar: 'العنصر والوسم', en: 'Element and tag' },
        body: {
          ar: 'العنصر يتكوّن من **وسم فتح** و**محتوى** و**وسم إغلاق**:\n\n```html\n<p>هذه فقرة.</p>\n```\n\nبعض العناصر لا تحتوي محتوى وتُغلق نفسها، مثل `<img>` و`<br>`. و**السمة** معلومة إضافية داخل وسم الفتح:\n\n```html\n<a href="https://example.com">رابط</a>\n```\n\nهنا `href` سمة تحدد وجهة الرابط.',
          en: 'An element is an **opening tag**, **content**, and a **closing tag**:\n\n```html\n<p>This is a paragraph.</p>\n```\n\nSome elements have no content and close themselves, like `<img>` and `<br>`. An **attribute** is extra information inside the opening tag:\n\n```html\n<a href="https://example.com">a link</a>\n```\n\nHere `href` is the attribute that sets the destination.',
        },
      },
      {
        heading: { ar: 'البنية الأساسية', en: 'The basic skeleton' },
        body: {
          ar: 'كل صفحة تبدأ بهذا الهيكل:\n\n```html\n<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>اسم الصفحة</title>\n</head>\n<body>\n  <h1>عنوان رئيسي</h1>\n  <p>فقرة نصية.</p>\n</body>\n</html>\n```\n\n- `<!DOCTYPE html>` يقول للمتصفح: هذه صفحة HTML حديثة.\n- `lang` و`dir` يحددان اللغة واتجاه الكتابة (rtl للعربية).\n- `head` معلومات لا تظهر في الصفحة.\n- `body` كل ما يراه الزائر.\n- `meta viewport` ضروري لعرض صحيح على الهاتف.',
          en: 'Every page starts with this skeleton:\n\n```html\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Page name</title>\n</head>\n<body>\n  <h1>Main heading</h1>\n  <p>A paragraph.</p>\n</body>\n</html>\n```\n\n- `<!DOCTYPE html>` tells the browser this is modern HTML.\n- `lang` and `dir` set the language and writing direction.\n- `head` holds information that is not displayed.\n- `body` holds everything the visitor sees.\n- `meta viewport` is required for correct display on phones.',
        },
      },
      {
        heading: { ar: 'العناوين والفقرات والقوائم', en: 'Headings, paragraphs and lists' },
        body: {
          ar: '- `<h1>` إلى `<h6>` عناوين بترتيب أهميتها. استخدم `h1` مرة واحدة في الصفحة.\n- `<p>` فقرة.\n- `<ul>` قائمة غير مرتبة، و`<ol>` قائمة مرقمة، وكل عنصر داخلها `<li>`.\n- `<strong>` لتأكيد أهمية كلمة، و`<em>` للتشديد.\n\n**مهم**: لا تستخدم العناوين لتكبير الخط. للتكبير يوجد CSS. العنوان معناه بنية، ومحركات البحث وقارئات الشاشة تعتمد عليه.',
          en: '- `<h1>` to `<h6>` are headings by importance. Use one `h1` per page.\n- `<p>` is a paragraph.\n- `<ul>` is a bullet list, `<ol>` a numbered list, and each item is `<li>`.\n- `<strong>` marks importance, `<em>` marks emphasis.\n\n**Important**: do not use headings to make text bigger. CSS does that. A heading carries structure, and search engines and screen readers rely on it.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ ملفًا باسم index.html.',
        'اكتب الهيكل الأساسي كاملًا.',
        'أضف h1 وعنوانًا فرعيًا h2 وفقرة.',
        'أضف قائمة بثلاثة أشياء تحبها.',
        'افتح الملف بالمتصفح وتأكد أن كل شيء ظاهر.',
        'افحص الصفحة بأدوات المطور.',
      ],
      en: [
        'Create a file named index.html.',
        'Write the full basic skeleton.',
        'Add an h1, an h2 and a paragraph.',
        'Add a list of three things you like.',
        'Open the file in the browser and confirm it renders.',
        'Inspect the page with developer tools.',
      ],
    },
    example: {
      ar: '```html\n<h1>موقعي الأول</h1>\n<p>اسمي <strong>سارة</strong> وأتعلم تطوير الويب.</p>\n<h2>أهدافي</h2>\n<ul>\n  <li>أن أكتب صفحة بنفسي</li>\n  <li>أن أفهم CSS</li>\n  <li>أن أبني مشروعًا كاملًا</li>\n</ul>\n```',
      en: '```html\n<h1>My first site</h1>\n<p>My name is <strong>Sara</strong> and I am learning web development.</p>\n<h2>My goals</h2>\n<ul>\n  <li>Write a page myself</li>\n  <li>Understand CSS</li>\n  <li>Build a complete project</li>\n</ul>\n```',
    },
    practice: {
      ar: 'اكتب صفحة تعريف بنفسك: عنوان، فقرة، قائمة مهاراتك، وعنوان فرعي للتواصل.',
      en: 'Write a page about yourself: a heading, a paragraph, a list of skills, and a contact subheading.',
      items: {
        ar: ['كتبت الهيكل كاملًا', 'استخدمت h1 وh2', 'أضفت قائمة ul بثلاثة عناصر'],
        en: ['I wrote the full skeleton', 'I used h1 and h2', 'I added a ul with three items'],
      },
    },
    quiz: [
      {
        id: 'web-02-q1',
        q: { ar: 'ما العنصر الذي يحمل ما يراه الزائر؟', en: 'Which element holds what the visitor sees?' },
        options: [
          { ar: 'head', en: 'head' },
          { ar: 'body', en: 'body' },
          { ar: 'title', en: 'title' },
          { ar: 'meta', en: 'meta' },
        ],
        answer: [1],
        explain: {
          ar: 'body يحتوي المحتوى الظاهر. head وtitle وmeta معلومات للصفحة لا تُعرض في المساحة المرئية.',
          en: 'body holds visible content. head, title and meta are page information not shown in the viewport.',
        },
      },
      {
        id: 'web-02-q2',
        q: { ar: 'في <a href="x.html">اضغط</a>، ما href؟', en: 'In <a href="x.html">Press</a>, what is href?' },
        options: [
          { ar: 'عنصر', en: 'An element' },
          { ar: 'سمة تحدد وجهة الرابط', en: 'An attribute that sets the link destination' },
          { ar: 'نص ظاهر', en: 'Visible text' },
          { ar: 'وسم إغلاق', en: 'A closing tag' },
        ],
        answer: [1],
        explain: {
          ar: 'href سمة داخل وسم الفتح تحدد أين يذهب الرابط. النص «اضغط» هو ما يراه المستخدم.',
          en: 'href is an attribute inside the opening tag that sets where the link goes. “Press” is the visible text.',
        },
      },
      {
        id: 'web-02-q3',
        q: { ar: 'كم مرة يُفضّل استخدام h1 في الصفحة؟', en: 'How many h1 elements should a page have?' },
        options: [
          { ar: 'مرة واحدة', en: 'One' },
          { ar: 'خمس مرات', en: 'Five' },
          { ar: 'بعدد الفقرات', en: 'As many as paragraphs' },
          { ar: 'لا يُستخدم أبدًا', en: 'Never' },
        ],
        answer: [0],
        explain: {
          ar: 'h1 عنوان الصفحة الرئيسي، وواحد يكفي. بقية العناوين h2 وh3 لتفريعات المحتوى.',
          en: 'h1 is the page’s main heading, and one is enough. h2 and h3 handle the sections underneath.',
        },
      },
    ],
    summary: {
      ar: 'HTML عناصر: وسم فتح ومحتوى ووسم إغلاق، وسمات داخل وسم الفتح. الهيكل الصحيح: doctype، html، head، body. العناوين تعني بنية لا حجم خط.',
      en: 'HTML is elements: opening tag, content, closing tag, with attributes in the opening tag. The correct skeleton: doctype, html, head, body. Headings mean structure, not font size.',
    },
    sources: [MDN_HTML, MDN_LEARN],
    review: 'draft',
  },
  {
    id: 'web-03',
    pathId: 'web-development',
    moduleId: 'web-m2',
    order: 3,
    title: { ar: 'الروابط والصور والقوائم والنماذج', en: 'Links, images, lists and forms' },
    description: {
      ar: 'كيف تربط الصفحات ببعضها، وتعرض صورة، وتبني نموذجًا يستطيع المستخدم الكتابة فيه.',
      en: 'How to connect pages, show an image, and build a form the user can type into.',
    },
    level: 'easy',
    minutes: 10,
    objectives: {
      ar: ['تربط صفحتين برابط نسبي', 'تعرض صورة بنص بديل', 'تبني نموذجًا بسيطًا بحقول صحيحة'],
      en: ['Link two pages with a relative path', 'Show an image with alt text', 'Build a simple form with correct fields'],
    },
    sections: [
      {
        heading: { ar: 'الروابط: مطلق ونسبي', en: 'Links: absolute and relative' },
        body: {
          ar: '- **مطلق**: عنوان كامل `https://example.com/about.html`. يُستخدم للخارج.\n- **نسبي**: `about.html` أو `pages/about.html`. يُستخدم داخل موقعك، ويعمل حتى لو غيّرت النطاق.\n\n```html\n<a href="about.html">من أنا</a>\n<a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>\n```\n\n`target="_blank"` يفتح في تبويب جديد، و`rel="noopener"` إجراء أمان مطلوب معه.',
          en: '- **Absolute**: a full address `https://example.com/about.html`. Use it for external sites.\n- **Relative**: `about.html` or `pages/about.html`. Use it inside your own site; it keeps working if the domain changes.\n\n```html\n<a href="about.html">About me</a>\n<a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>\n```\n\n`target="_blank"` opens a new tab, and `rel="noopener"` is the security practice that goes with it.',
        },
      },
      {
        heading: { ar: 'الصور والنص البديل', en: 'Images and alt text' },
        body: {
          ar: '```html\n<img src="photo.jpg" alt="قطة تجلس على كرسي" width="320">\n```\n\n- `src` مسار الصورة.\n- `alt` وصف مختصر يظهر إن لم تُحمَّل الصورة، ويقرأه قارئ الشاشة للمكفوفين. **ليس اختياريًا** إن كانت الصورة تحمل معنى.\n- `width` و`height` يمنعان اهتزاز التخطيط أثناء التحميل.\n\nاستخدم صيغة مناسبة: JPG للصور الفوتوغرافية، PNG للشفافية، SVG للأيقونات والرسوم، WebP لحجم أصغر.',
          en: '```html\n<img src="photo.jpg" alt="A cat sitting on a chair" width="320">\n```\n\n- `src` is the image path.\n- `alt` is a short description shown if the image fails and read by screen readers. It is **not optional** when the image carries meaning.\n- `width` and `height` stop the layout jumping while loading.\n\nPick a sensible format: JPG for photos, PNG for transparency, SVG for icons and diagrams, WebP for smaller files.',
        },
      },
      {
        heading: { ar: 'النماذج', en: 'Forms' },
        body: {
          ar: '```html\n<form>\n  <label for="name">الاسم</label>\n  <input id="name" name="name" type="text" required>\n\n  <label for="mail">البريد</label>\n  <input id="mail" name="mail" type="email">\n\n  <label for="msg">رسالتك</label>\n  <textarea id="msg" name="msg" rows="4"></textarea>\n\n  <button type="submit">إرسال</button>\n</form>\n```\n\n- `label` مع `for` يربط النص بالحقل، فيستطيع المستخدم الضغط على النص للكتابة.\n- `type` يحدد نوع الحقل: text، email، password، number، date.\n- `required` يمنع الإرسال إن كان الحقل فارغًا.\n\nنموذج بلا `action` و`method` لا يرسل بيانات إلى خادم؛ هذه الصفحة تعرض فقط.',
          en: '```html\n<form>\n  <label for="name">Name</label>\n  <input id="name" name="name" type="text" required>\n\n  <label for="mail">Email</label>\n  <input id="mail" name="mail" type="email">\n\n  <label for="msg">Message</label>\n  <textarea id="msg" name="msg" rows="4"></textarea>\n\n  <button type="submit">Send</button>\n</form>\n```\n\n- `label` with `for` ties the text to the field, so clicking the label focuses the input.\n- `type` sets the field kind: text, email, password, number, date.\n- `required` blocks submission while the field is empty.\n\nA form without `action` and `method` does not send data to a server; it only displays.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ صفحتين: index.html وabout.html.',
        'أضف في الأولى رابطًا نسبيًا إلى الثانية، وفي الثانية رابطًا للرجوع.',
        'أضف صورة بنص بديل مناسب.',
        'أضف نموذجًا بحقلين وزر إرسال.',
        'افحص النموذج بلوحة المفاتيح: هل يمكن الوصول لكل حقل بـTab؟',
      ],
      en: [
        'Create two pages: index.html and about.html.',
        'Add a relative link from the first to the second, and a link back.',
        'Add an image with a meaningful alt text.',
        'Add a form with two fields and a submit button.',
        'Check the form with the keyboard: can you reach every field with Tab?',
      ],
    },
    example: {
      ar: '```html\n<ul>\n  <li><a href="index.html">الرئيسية</a></li>\n  <li><a href="about.html">من أنا</a></li>\n</ul>\n```\n\nقائمة روابط كهذه هي أساس أي شريط تنقل في أي موقع.',
      en: '```html\n<ul>\n  <li><a href="index.html">Home</a></li>\n  <li><a href="about.html">About</a></li>\n</ul>\n```\n\nA list of links like this is the base of every site navigation bar.',
    },
    practice: {
      ar: 'ابنِ صفحتين مرتبطتين، فيهما صورة ونموذج اتصال بسيط.',
      en: 'Build two linked pages containing an image and a simple contact form.',
      items: {
        ar: ['ربطت صفحتين', 'أضفت صورة مع alt', 'بنيت نموذجًا بحقلين'],
        en: ['I linked two pages', 'I added an image with alt', 'I built a form with two fields'],
      },
    },
    quiz: [
      {
        id: 'web-03-q1',
        q: { ar: 'ما وظيفة alt في الصور؟', en: 'What does alt do on images?' },
        options: [
          { ar: 'يغيّر حجم الصورة', en: 'Changes the image size' },
          { ar: 'يصف الصورة لقارئ الشاشة وعند فشل التحميل', en: 'Describes the image for screen readers and when loading fails' },
          { ar: 'يضيف إطارًا', en: 'Adds a border' },
          { ar: 'يضغط الصورة', en: 'Compresses the image' },
        ],
        answer: [1],
        explain: {
          ar: 'alt نص بديل ضروري للوصول وللسياق. الصورة بلا alt تُترك للمستخدم الأعمى بلا معنى.',
          en: 'alt is essential for accessibility and context. An image without alt leaves a blind user with nothing.',
        },
      },
      {
        id: 'web-03-q2',
        q: { ar: 'أي رابط نسبي صحيح داخل موقعك؟', en: 'Which is a relative link inside your own site?' },
        options: [
          { ar: 'https://example.com/about.html', en: 'https://example.com/about.html' },
          { ar: 'about.html', en: 'about.html' },
          { ar: 'C:\\site\\about.html', en: 'C:\\site\\about.html' },
          { ar: 'www.about.com', en: 'www.about.com' },
        ],
        answer: [1],
        explain: {
          ar: 'الرابط النسبي يشير إلى ملف داخل نفس الموقع، فيعمل محليًا وعلى الخادم دون تعديل.',
          en: 'A relative link points to a file inside the same site, so it works locally and on the server unchanged.',
        },
      },
      {
        id: 'web-03-q3',
        q: { ar: 'لماذا نربط label بالحقل عبر for وid؟', en: 'Why connect a label to a field with for and id?' },
        options: [
          { ar: 'لتغيير لون الحقل', en: 'To change the field colour' },
          { ar: 'ليتمكن المستخدم من الضغط على النص وصولًا للحقل، ولقارئ الشاشة', en: 'So clicking the text focuses the field, and screen readers can announce it' },
          { ar: 'لإخفاء الحقل', en: 'To hide the field' },
          { ar: 'لإرسال النموذج تلقائيًا', en: 'To submit automatically' },
        ],
        answer: [1],
        explain: {
          ar: 'الربط يجعل الهدف أكبر للضغط ويوفّر اسمًا مقروءًا للحقل. هذا أساس النماذج القابلة للاستخدام.',
          en: 'The link enlarges the tap target and gives the field an accessible name. That is the base of usable forms.',
        },
      },
    ],
    summary: {
      ar: 'الروابط النسبية داخل موقعك، والمطلقة للخارج. الصور تحتاج alt. النماذج تحتاج label مرتبطًا وtype مناسبًا لكل حقل.',
      en: 'Relative links inside your site, absolute for outside. Images need alt. Forms need a linked label and a suitable type per field.',
    },
    sources: [MDN_HTML, MDN_FORMS],
    review: 'draft',
  },
  {
    id: 'web-04',
    pathId: 'web-development',
    moduleId: 'web-m3',
    order: 4,
    title: { ar: 'CSS: المحددات وصندوق العنصر', en: 'CSS: selectors and the box model' },
    description: {
      ar: 'كيف تصل إلى عنصر بعينه وتغيّر شكله، وكيف يفهم صندوق العنصر: المحتوى والحشو والحدود والهامش.',
      en: 'How to target a specific element and restyle it, and how to read the element box: content, padding, border, margin.',
    },
    level: 'easy',
    minutes: 10,
    objectives: {
      ar: ['تربط ملف CSS بصفحة', 'تستخدم المحددات والفئات', 'تفهم box model وتحسب العرض'],
      en: ['Link a CSS file to a page', 'Use selectors and classes', 'Understand the box model and compute width'],
    },
    sections: [
      {
        heading: { ar: 'ربط CSS', en: 'Linking CSS' },
        body: {
          ar: 'الطريقة الموصى بها: ملف خارجي.\n\n```html\n<link rel="stylesheet" href="style.css">\n```\n\nوداخل `style.css`:\n\n```css\nh1 { color: #159A83; }\n.card { background: #fff; padding: 16px; border-radius: 12px; }\n```\n\nالقاعدة تتكوّن من **محدد** ثم **خصائص وقيم**. `h1` محدد عنصر، و`.card` محدد فئة (class).',
          en: 'The recommended way is an external file:\n\n```html\n<link rel="stylesheet" href="style.css">\n```\n\nAnd inside `style.css`:\n\n```css\nh1 { color: #159A83; }\n.card { background: #fff; padding: 16px; border-radius: 12px; }\n```\n\nA rule is a **selector** followed by **properties and values**. `h1` is an element selector, and `.card` is a class selector.',
        },
      },
      {
        heading: { ar: 'المحددات المفيدة', en: 'Useful selectors' },
        body: {
          ar: '- `p` كل الفقرات.\n- `.note` كل عنصر له `class="note"`.\n- `#header` العنصر الذي `id="header"` (مرة واحدة في الصفحة).\n- `.card p` فقرة داخل بطاقة.\n- `a:hover` الرابط عند مرور المؤشر.\n- `.list > li` العناصر المباشرة فقط.\n\n**قاعدة عملية**: استخدم الفئات للتنسيق، واترك `id` للربط والجافاسكربت. الفئات قابلة لإعادة الاستخدام.',
          en: '- `p` every paragraph.\n- `.note` every element with `class="note"`.\n- `#header` the element with `id="header"` (once per page).\n- `.card p` a paragraph inside a card.\n- `a:hover` a link while the pointer is over it.\n- `.list > li` only the direct children.\n\n**Practical rule**: use classes for styling and leave `id` for linking and JavaScript. Classes are reusable.',
        },
      },
      {
        heading: { ar: 'صندوق العنصر', en: 'The box model' },
        body: {
          ar: 'كل عنصر صندوق من أربع طبقات، من الداخل للخارج:\n\n1. **المحتوى** (content).\n2. **الحشو** (padding): مساحة داخلية بين المحتوى والحد.\n3. **الحد** (border).\n4. **الهامش** (margin): مساحة خارجية تفصل بين العناصر.\n\nبشكل افتراضي `width` يحسب المحتوى فقط، فيصبح العرض الكلي = العرض + الحشو + الحدود. الحل:\n\n```css\n* { box-sizing: border-box; }\n```\n\nبهذا يصبح `width: 300px` عرضًا كليًا يشمل الحشو والحدود، وهو ما يسهّل التخطيط.',
          en: 'Every element is a box with four layers, inside out:\n\n1. **Content**.\n2. **Padding**: space inside, between content and border.\n3. **Border**.\n4. **Margin**: space outside, separating elements.\n\nBy default `width` counts only the content, so total width = width + padding + borders. The fix:\n\n```css\n* { box-sizing: border-box; }\n```\n\nNow `width: 300px` is the total including padding and borders, which makes layout far easier.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ style.css واربطه بصفحتك.',
        'غيّر لون h1 وحجم خط الفقرة.',
        'أضف class="card" لعنصر div ونسّقه.',
        'أضف padding ثم border ثم margin ولاحظ الفرق.',
        'أضف box-sizing: border-box وراقب تغيّر العرض.',
      ],
      en: [
        'Create style.css and link it to your page.',
        'Change the h1 colour and the paragraph font size.',
        'Add class="card" to a div and style it.',
        'Add padding, then border, then margin, and note the difference.',
        'Add box-sizing: border-box and watch the width change.',
      ],
    },
    example: {
      ar: '```css\n:root { --brand: #159A83; }\nbody { font-family: system-ui, sans-serif; line-height: 1.6; }\n.card {\n  background: #fff;\n  border: 1px solid #E5EAF1;\n  border-radius: 16px;\n  padding: 20px;\n  margin-bottom: 16px;\n}\n.card h2 { color: var(--brand); margin-top: 0; }\n```',
      en: '```css\n:root { --brand: #159A83; }\nbody { font-family: system-ui, sans-serif; line-height: 1.6; }\n.card {\n  background: #fff;\n  border: 1px solid #E5EAF1;\n  border-radius: 16px;\n  padding: 20px;\n  margin-bottom: 16px;\n}\n.card h2 { color: var(--brand); margin-top: 0; }\n```',
    },
    practice: {
      ar: 'نسّق بطاقة واحدة: خلفية بيضاء، حد رقيق، زوايا دائرية، وحشو داخلي 20 بكسل.',
      en: 'Style one card: white background, thin border, rounded corners, and 20px padding.',
      items: {
        ar: ['ربطت ملف CSS', 'استخدمت محدد فئة', 'ضبطت الحشو والحدود والهامش'],
        en: ['I linked a CSS file', 'I used a class selector', 'I set padding, border and margin'],
      },
    },
    quiz: [
      {
        id: 'web-04-q1',
        q: { ar: 'ما الفرق بين padding وmargin؟', en: 'What is the difference between padding and margin?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: 'الحشو مساحة داخلية والهامش خارجية', en: 'Padding is inside space, margin is outside space' },
          { ar: 'الحشو يغيّر اللون', en: 'Padding changes colour' },
          { ar: 'الهامش يضيف حدودًا', en: 'Margin adds borders' },
        ],
        answer: [1],
        explain: {
          ar: 'الحشو يفصل المحتوى عن الحد، والهامش يفصل العنصر عن العناصر المجاورة.',
          en: 'Padding separates content from the border; margin separates the element from its neighbours.',
        },
      },
      {
        id: 'web-04-q2',
        q: { ar: 'ما الذي يفعله box-sizing: border-box؟', en: 'What does box-sizing: border-box do?' },
        options: [
          { ar: 'يجعل العرض شاملًا للحشو والحدود', en: 'Makes width include padding and borders' },
          { ar: 'يحذف الحدود', en: 'Removes borders' },
          { ar: 'يضاعف الهامش', en: 'Doubles the margin' },
          { ar: 'يخفي العنصر', en: 'Hides the element' },
        ],
        answer: [0],
        explain: {
          ar: 'بدونه العرض يحسب المحتوى فقط، فتصبح العناصر أعرض من المتوقع وتتكسّر الأسطر.',
          en: 'Without it, width counts content only, so elements end up wider than expected and layouts break.',
        },
      },
      {
        id: 'web-04-q3',
        q: { ar: 'أي محدد يستهدف كل عنصر له class="card"؟', en: 'Which selector targets every element with class="card"?' },
        options: [
          { ar: '#card', en: '#card' },
          { ar: '.card', en: '.card' },
          { ar: 'card', en: 'card' },
          { ar: '*card', en: '*card' },
        ],
        answer: [1],
        explain: {
          ar: 'النقطة تسبق الفئات. `#` للـid، والاسم المجرد يستهدف وسم عنصر من نوع card.',
          en: 'A dot prefixes classes. `#` is for ids, and a bare word targets an element type named card.',
        },
      },
    ],
    summary: {
      ar: 'CSS قواعد: محدد ثم خصائص. الفئات للتنسيق. كل عنصر صندوق بمحتوى وحشو وحد وهامش، وbox-sizing: border-box يجعل الحساب منطقيًا.',
      en: 'CSS is rules: a selector then properties. Classes are for styling. Every element is a box of content, padding, border and margin, and box-sizing: border-box makes the maths sensible.',
    },
    sources: [MDN_CSS, MDN_BOX],
    review: 'draft',
  },
  {
    id: 'web-05',
    pathId: 'web-development',
    moduleId: 'web-m3',
    order: 5,
    title: { ar: 'التخطيط: فليكس وجريد والتصميم المتجاوب', en: 'Layout: flexbox, grid and responsive design' },
    description: {
      ar: 'كيف ترتّب العناصر في صف أو شبكة، وكيف تجعل الصفحة تعمل على الهاتف والحاسوب معًا.',
      en: 'How to arrange elements in a row or a grid, and how to make a page work on phone and desktop together.',
    },
    level: 'easy',
    minutes: 11,
    objectives: {
      ar: ['ترتّب عناصر بـflexbox', 'تبني شبكة بـgrid', 'تستخدم media queries للهاتف'],
      en: ['Arrange items with flexbox', 'Build a grid layout', 'Use media queries for phones'],
    },
    sections: [
      {
        heading: { ar: 'فليكس: صف أو عمود', en: 'Flex: a row or a column' },
        body: {
          ar: '```css\n.bar {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n}\n```\n\n- `display: flex` يحوّل الأبناء إلى صف.\n- `gap` مسافة بين العناصر (أفضل من margins متكررة).\n- `align-items` محاذاة رأسية، و`justify-content` أفقية.\n- `flex-wrap: wrap` يسمح بالانتقال لسطر جديد عند ضيق المساحة.\n- `flex-direction: column` يجعله عمودًا.\n\nفليكس ممتاز لشريط تنقل، أو صف أزرار، أو بطاقة بمحتوى وزر في الطرفين.',
          en: '```css\n.bar {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n}\n```\n\n- `display: flex` turns the children into a row.\n- `gap` spaces the items (better than repeated margins).\n- `align-items` aligns vertically, `justify-content` horizontally.\n- `flex-wrap: wrap` allows a new line when space is tight.\n- `flex-direction: column` makes it a column.\n\nFlex is excellent for a nav bar, a row of buttons, or a card with content and a button at opposite ends.',
        },
      },
      {
        heading: { ar: 'جريد: شبكة منظمة', en: 'Grid: an ordered mesh' },
        body: {
          ar: '```css\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}\n```\n\nهذا السطر يجعل البطاقات تتوزع تلقائيًا: عمود واحد على الهاتف، وعمودان أو ثلاثة على الحاسوب، دون أي media query.\n\n- `repeat(3, 1fr)` ثلاثة أعمدة متساوية.\n- `grid-template-rows` للصفوف.\n- `place-items: center` يوسّط المحتوى.',
          en: '```css\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}\n```\n\nThis line lays cards out automatically: one column on a phone, two or three on a desktop, with no media query.\n\n- `repeat(3, 1fr)` gives three equal columns.\n- `grid-template-rows` handles rows.\n- `place-items: center` centres content.',
        },
      },
      {
        heading: { ar: 'التصميم المتجاوب', en: 'Responsive design' },
        body: {
          ar: 'ابدأ من الهاتف (mobile first)، ثم أضف قواعد للشاشات الأكبر:\n\n```css\n@media (min-width: 768px) {\n  .layout { grid-template-columns: 260px 1fr; }\n}\n```\n\nأضف دائمًا `<meta name="viewport" content="width=device-width, initial-scale=1">`، واستخدم وحدات نسبية: `rem` للنص، `%` و`fr` و`minmax` للعرض، وتجنّب عرضًا ثابتًا بالبكسل لكل شيء.\n\nاختبر بـCtrl+Shift+M في المتصفح على مقاسات 360 و390 و768 و1280.',
          en: 'Start from the phone (mobile first), then add rules for larger screens:\n\n```css\n@media (min-width: 768px) {\n  .layout { grid-template-columns: 260px 1fr; }\n}\n```\n\nAlways add `<meta name="viewport" content="width=device-width, initial-scale=1">`, use relative units: `rem` for text, `%`, `fr` and `minmax` for width, and avoid fixed pixel widths for everything.\n\nTest with Ctrl+Shift+M in the browser at 360, 390, 768 and 1280.',
        },
      },
    ],
    steps: {
      ar: [
        'ابنِ شريط تنقل بـflex فيه شعار وثلاثة روابط.',
        'اجعل الروابط تلتف لسطر جديد على العرض الضيق.',
        'ابنِ شبكة بطاقات بـgrid وauto-fit.',
        'أضف media query يغيّر التخطيط عند 768 بكسل.',
        'اختبر بمقاس الهاتف في أدوات المطور.',
      ],
      en: [
        'Build a flex nav bar with a logo and three links.',
        'Make the links wrap to a new line at narrow widths.',
        'Build a card grid with grid and auto-fit.',
        'Add a media query that changes the layout at 768px.',
        'Test at phone size in developer tools.',
      ],
    },
    example: {
      ar: '```css\n.layout { display: grid; gap: 20px; }\n@media (min-width: 900px) {\n  .layout { grid-template-columns: 280px 1fr; }\n}\n```\n\nعلى الهاتف: عمود واحد (الشريط فوق المحتوى). على الحاسوب: شريط جانبي ومحتوى بجانبه. هذا هو التخطيط المتجاوب في سطرين.',
      en: '```css\n.layout { display: grid; gap: 20px; }\n@media (min-width: 900px) {\n  .layout { grid-template-columns: 280px 1fr; }\n}\n```\n\nOn a phone: one column (bar above content). On a desktop: a sidebar next to the content. That is responsive layout in two rules.',
    },
    practice: {
      ar: 'ابنِ شبكة من ست بطاقات تتكيّف من عمود على الهاتف إلى ثلاثة أعمدة على الحاسوب.',
      en: 'Build a grid of six cards that goes from one column on a phone to three on a desktop.',
      items: {
        ar: ['استخدمت display: flex', 'استخدمت display: grid', 'أضفت media query وجرّبتها'],
        en: ['I used display: flex', 'I used display: grid', 'I added a media query and tested it'],
      },
    },
    quiz: [
      {
        id: 'web-05-q1',
        q: { ar: 'أي خاصية تضيف مسافة بين عناصر flex؟', en: 'Which property adds space between flex items?' },
        options: [
          { ar: 'gap', en: 'gap' },
          { ar: 'padding', en: 'padding' },
          { ar: 'border', en: 'border' },
          { ar: 'float', en: 'float' },
        ],
        answer: [0],
        explain: {
          ar: 'gap تضيف مسافة موحّدة بين العناصر، وهي أنظف من إضافة margin لكل عنصر.',
          en: 'gap adds even spacing between items and is cleaner than adding margin to each one.',
        },
      },
      {
        id: 'web-05-q2',
        q: { ar: 'ماذا تعني minmax(220px, 1fr) في grid؟', en: 'What does minmax(220px, 1fr) mean in grid?' },
        options: [
          { ar: 'عرض ثابت 220 بكسل', en: 'A fixed 220px width' },
          { ar: 'الحد الأدنى 220 بكسل والحد الأقصى يملأ المساحة المتبقية', en: 'At least 220px, at most the remaining space' },
          { ar: 'ارتفاع 220 بكسل', en: 'A 220px height' },
          { ar: 'مسافة 220 بكسل', en: '220px of spacing' },
        ],
        answer: [1],
        explain: {
          ar: 'مع auto-fit، يحدد هذا الحد الأدنى للعمود والمرونة القصوى، فتتغيّر الأعمدة تلقائيًا مع عرض الشاشة.',
          en: 'With auto-fit, this sets the column minimum and maximum flexibility, so the number of columns adapts to screen width.',
        },
      },
      {
        id: 'web-05-q3',
        q: { ar: 'لماذا نضيف meta viewport؟', en: 'Why add the viewport meta tag?' },
        options: [
          { ar: 'ليعرض الهاتف الصفحة بعرضه الحقيقي بدل تصغيرها', en: 'So the phone shows the page at its real width instead of shrinking it' },
          { ar: 'لتسريع التحميل', en: 'To speed up loading' },
          { ar: 'لتغيير اللغة', en: 'To change the language' },
          { ar: 'لتحسين الصور', en: 'To improve images' },
        ],
        answer: [0],
        explain: {
          ar: 'بدونه يفترض الهاتف عرضًا وهميًا 980 بكسل ويصغّر الصفحة، فتصبح النصوص صغيرة وغير قابلة للقراءة.',
          en: 'Without it a phone assumes a 980px virtual width and shrinks the page, making text tiny and unreadable.',
        },
      },
    ],
    summary: {
      ar: 'فليكس للصفوف والأعمدة، وجريد للشبكات، وmedia queries للتكيّف. ابدأ من الهاتف ووسّع للشاشات الكبيرة.',
      en: 'Flex for rows and columns, grid for meshes, media queries for adapting. Start from the phone and expand to larger screens.',
    },
    sources: [MDN_FLEX, MDN_GRID],
    review: 'draft',
  },
  {
    id: 'web-06',
    pathId: 'web-development',
    moduleId: 'web-m4',
    order: 6,
    title: { ar: 'جافاسكربت: المتغيرات والدوال والأحداث', en: 'JavaScript: variables, functions and events' },
    description: {
      ar: 'أول تفاعل حقيقي: تخزين قيمة، كتابة دالة، والاستجابة لضغطة زر.',
      en: 'Your first real interaction: store a value, write a function, and respond to a button click.',
    },
    level: 'intermediate',
    minutes: 12,
    objectives: {
      ar: ['تعرف let وconst', 'تكتب دالة وتستدعيها', 'تستجيب لحدث نقر وتعدّل الصفحة'],
      en: ['Know let and const', 'Write and call a function', 'Respond to a click and update the page'],
    },
    sections: [
      {
        heading: { ar: 'المتغيرات والأنواع', en: 'Variables and types' },
        body: {
          ar: '```js\nlet count = 0;          // متغير يتغيّر\nconst name = "Sara";    // ثابت لا يُعاد إسناده\nlet price = 19.5;       // رقم\nlet isOpen = true;      // منطقي\nlet items = ["a","b"];  // مصفوفة\nlet user = { id: 1 };   // كائن\n```\n\nاستخدم `const` افتراضيًا، و`let` فقط عندما تحتاج تغيير القيمة. تجنّب `var` في الكود الجديد.\n\n**الأسماء** تبدأ بحرف أو `_`، وتُكتب camelCase: `totalPrice`، وتكون واضحة: `userName` أفضل من `x`.',
          en: '```js\nlet count = 0;          // changes\nconst name = \'Sara\';    // cannot be reassigned\nlet price = 19.5;       // number\nlet isOpen = true;      // boolean\nlet items = [\'a\',\'b\'];  // array\nlet user = { id: 1 };   // object\n```\n\nUse `const` by default, and `let` only when the value must change. Avoid `var` in new code.\n\n**Names** start with a letter or `_`, use camelCase: `totalPrice`, and be clear: `userName` beats `x`.',
        },
      },
      {
        heading: { ar: 'الدوال والشروط', en: 'Functions and conditions' },
        body: {
          ar: '```js\nfunction greet(name) {\n  return `مرحبًا ${name}`;\n}\n\nconst total = (a, b) => a + b;\n\nif (total(2, 3) > 4) {\n  console.log("أكبر من أربعة");\n} else {\n  console.log("أربعة أو أقل");\n}\n```\n\n- `function` تعرّف دالة، و`return` تعيد ناتجًا.\n- السهم `=>` صيغة أقصر للدوال الصغيرة.\n- `if / else if / else` لاتخاذ القرار.\n- `===` للمقارنة (ثلاث علامات)؛ `==` تقارن بتحويل نوعي وقد تخدعك.\n- `console.log` يطبع في Console.',
          en: '```js\nfunction greet(name) {\n  return `Hello ${name}`;\n}\n\nconst total = (a, b) => a + b;\n\nif (total(2, 3) > 4) {\n  console.log(\'more than four\');\n} else {\n  console.log(\'four or less\');\n}\n```\n\n- `function` defines a function and `return` gives back a result.\n- The arrow `=>` is shorter syntax for small functions.\n- `if / else if / else` makes decisions.\n- `===` compares (three signs); `==` converts types and can surprise you.\n- `console.log` prints to the Console.',
        },
      },
      {
        heading: { ar: 'الأحداث والـDOM', en: 'Events and the DOM' },
        body: {
          ar: '```html\n<button id="btn">اضغط</button>\n<p id="out">لم تضغط بعد</p>\n\n<script>\n  const btn = document.querySelector("#btn");\n  const out = document.querySelector("#out");\n  let n = 0;\n\n  btn.addEventListener("click", () => {\n    n++;\n    out.textContent = `ضغطت ${n} مرة`;\n  });\n</script>\n```\n\n- `document.querySelector` يجد عنصرًا بـCSS selector.\n- `addEventListener("click", fn)` يربط دالة بحدث.\n- `textContent` يغيّر النص بأمان.\n\nتجنّب `innerHTML` مع نص يأتي من المستخدم، لأنه يسمح بحقن أكواد.',
          en: '```html\n<button id="btn">Press</button>\n<p id="out">Not pressed yet</p>\n\n<script>\n  const btn = document.querySelector(\'#btn\');\n  const out = document.querySelector(\'#out\');\n  let n = 0;\n\n  btn.addEventListener(\'click\', () => {\n    n++;\n    out.textContent = `pressed ${n} times`;\n  });\n</script>\n```\n\n- `document.querySelector` finds an element by CSS selector.\n- `addEventListener(\'click\', fn)` binds a function to an event.\n- `textContent` changes text safely.\n\nAvoid `innerHTML` with user-supplied text, because it allows code injection.',
        },
      },
    ],
    steps: {
      ar: [
        'أضف زرًا وفقرة إلى صفحتك.',
        'اربط ملف script.js قبل نهاية body.',
        'اختر العنصرين بـquerySelector.',
        'أضف عدّادًا يزيد عند كل ضغطة.',
        'اعرض النتيجة في الفقرة.',
        'تحقق من Console: لا أخطاء.',
      ],
      en: [
        'Add a button and a paragraph to your page.',
        'Link a script.js before the end of body.',
        'Select both elements with querySelector.',
        'Add a counter that increases on each click.',
        'Show the result in the paragraph.',
        'Check the Console: no errors.',
      ],
    },
    example: {
      ar: '```js\nconst form = document.querySelector("form");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();           // امنع الإرسال الحقيقي\n  const name = form.name.value.trim();\n  if (!name) {\n    alert("اكتب اسمك أولًا");\n    return;\n  }\n  console.log("أهلًا", name);\n});\n```',
      en: '```js\nconst form = document.querySelector("form");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();           // stop the real submit\n  const name = form.name.value.trim();\n  if (!name) {\n    alert("Type your name first");\n    return;\n  }\n  console.log("Hello", name);\n});\n```',
    },
    practice: {
      ar: 'اصنع زرًا يغيّر لون خلفية الصفحة عند كل ضغطة بين لونين.',
      en: 'Make a button that toggles the page background colour on each click.',
      items: {
        ar: ['اخترت عنصرًا بـquerySelector', 'أضفت addEventListener', 'غيّرت الصفحة من الكود'],
        en: ['I selected an element with querySelector', 'I added addEventListener', 'I changed the page from code'],
      },
    },
    quiz: [
      {
        id: 'web-06-q1',
        q: { ar: 'أي إعلان لا يمكن إعادة إسناد قيمة جديدة له؟', en: 'Which declaration cannot be reassigned?' },
        options: [
          { ar: 'let', en: 'let' },
          { ar: 'const', en: 'const' },
          { ar: 'var', en: 'var' },
          { ar: 'function', en: 'function' },
        ],
        answer: [1],
        explain: {
          ar: 'const تمنع إعادة الإسناد. let تسمح بذلك، وvar قديمة ويُفضّل تجنّبها في الكود الجديد.',
          en: 'const blocks reassignment. let allows it, and var is legacy and best avoided in new code.',
        },
      },
      {
        id: 'web-06-q2',
        q: { ar: 'ما الذي يربط دالة بحدث ضغط زر؟', en: 'What binds a function to a button click event?' },
        options: [
          { ar: 'addEventListener', en: 'addEventListener' },
          { ar: 'querySelector', en: 'querySelector' },
          { ar: 'textContent', en: 'textContent' },
          { ar: 'console.log', en: 'console.log' },
        ],
        answer: [0],
        explain: {
          ar: 'addEventListener("click", fn) يسجّل الدالة لتُنفَّذ عند الحدث. querySelector يجد العنصر فقط.',
          en: 'addEventListener("click", fn) registers the function to run on the event. querySelector only finds the element.',
        },
      },
      {
        id: 'web-06-q3',
        q: { ar: 'لماذا نفضّل === على ==؟', en: 'Why prefer === over ==?' },
        options: [
          { ar: 'لأنها أسرع دائمًا', en: 'Because it is always faster' },
          { ar: 'لأنها تقارن القيمة والنوع دون تحويل قد يخدع', en: 'Because it compares value and type without surprising conversion' },
          { ar: 'لأنها تعمل في المتصفح فقط', en: 'Because it only works in browsers' },
          { ar: 'لا فرق', en: 'No difference' },
        ],
        answer: [1],
        explain: {
          ar: '== تحوّل الأنواع قبل المقارنة، فيصبح "5" == 5 صحيحًا. === أدق وأقل مفاجأة.',
          en: '== converts types before comparing, so "5" == 5 is true. === is stricter and less surprising.',
        },
      },
    ],
    summary: {
      ar: 'const وlet للمتغيرات، والدوال تنفّذ منطقًا، وaddEventListener يربط الأحداث. غيّر الصفحة بـtextContent لا بـinnerHTML مع نص المستخدم.',
      en: 'const and let hold values, functions carry logic, and addEventListener binds events. Change the page with textContent, not innerHTML with user text.',
    },
    sources: [MDN_JS, MDN_SCRIPT],
    review: 'draft',
  },
]
