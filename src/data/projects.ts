import type { Project } from '../lib/types'

export const PROJECTS: Project[] = [
  {
    id: 'proj-organize',
    category: 'computer-basics',
    difficulty: 'beginner',
    lessonIds: ['cb-06', 'cb-07'],
    title: { ar: 'نظّم نظام ملفاتك', en: 'Organise your file system' },
    description: {
      ar: 'مشروع عملي على جهازك: ابنِ نظام مجلدات يبقى نظيفًا، وانقل ملفاتك الفوضوية إليه.',
      en: 'A hands-on project on your own machine: build a folder system that stays clean, and move your messy files into it.',
    },
    objectives: {
      ar: ['تبني هيكل مجلدات منطقيًا', 'تسمّي الملفات بأسماء تصلح للبحث', 'تحذف وتؤرشف ما لا تحتاجه'],
      en: ['Build a logical folder structure', 'Name files so they can be found', 'Delete and archive what you no longer need'],
    },
    requirements: {
      ar: ['مجلد رئيسي واحد باسم واضح', '٤-٦ مجلدات فرعية على الأكثر', 'لا ملفات على سطح المكتب بعد أسبوع', 'أسماء ملفات تبدأ بالتاريخ حيث يناسب'],
      en: ['One main folder with a clear name', 'At most 4-6 subfolders', 'No files left on the desktop after a week', 'File names starting with the date where useful'],
    },
    steps: {
      ar: [
        'أنشئ مجلدًا رئيسيًا باسم «ملفاتي».',
        'أنشئ داخله: عمل، دراسة، مالي، شخصي، صور، أرشيف.',
        'اجمع كل ملفات سطح المكتب في مجلد مؤقت واحد.',
        'وزّع الملفات على المجلدات: افتح كل ملف سريعًا لتتأكد من نوعه.',
        'أعد تسمية كل ملف باسم يبدأ بالتاريخ ويصف المحتوى.',
        'انقل ما لم تفتحه منذ سنة إلى «أرشيف».',
        'أفرّغ سلة المحذوفات بعد المراجعة.',
      ],
      en: [
        'Create a main folder called “My files”.',
        'Create inside it: Work, Study, Finance, Personal, Photos, Archive.',
        'Gather every desktop file into one temporary folder.',
        'Sort the files into the folders: open each briefly to confirm what it is.',
        'Rename each file to start with the date and describe the content.',
        'Move anything you have not opened in a year into Archive.',
        'Empty the Recycle Bin after reviewing it.',
      ],
    },
    checklist: {
      ar: ['الهيكل موجود وواضح', 'لا ملفات مهمة على سطح المكتب', 'كل ملف باسم يصفه', 'الأرشيف موجود', 'لا ملفات مكررة باسم «نسخة»'],
      en: ['The structure exists and is clear', 'No important files left on the desktop', 'Every file has a descriptive name', 'An archive exists', 'No duplicates named “copy”'],
    },
    extensions: {
      ar: ['أضف مجلد «مشاريع» لكل مشروع باسم وتاريخ', 'جرّب البحث في المستكشف باسم جزء من الملف', 'اصنع نسخة احتياطية على قرص خارجي أو سحابة'],
      en: ['Add a “Projects” folder with one folder per project and date', 'Search in Explorer by part of a file name', 'Make a backup on an external drive or in the cloud'],
    },
  },
  {
    id: 'proj-folder-structure',
    category: 'computer-basics',
    difficulty: 'beginner',
    lessonIds: ['cb-06'],
    title: { ar: 'هيكل مجلدات لمشروع', en: 'A folder structure for a project' },
    description: {
      ar: 'تخيّل أنك تبدأ مشروع تخرج: ابنِ هيكلًا يجد فيه أي شخص ما يريد في ثوانٍ.',
      en: 'Imagine starting a graduation project: build a structure where anyone finds what they need in seconds.',
    },
    objectives: {
      ar: ['تخطط هيكلًا قبل إنشائه', 'تفصل المصادر عن المخرجات', 'تسمّي النسخ بإصدارات واضحة'],
      en: ['Plan a structure before creating it', 'Separate sources from outputs', 'Name versions clearly'],
    },
    requirements: {
      ar: ['مجلد للمصادر ومجلد للمخرجات', 'مجلد للاجتماعات والملاحظات', 'تسمية إصدارات v1 وv2 بدل «نهائي»', 'ملف README يشرح الهيكل'],
      en: ['A sources folder and an outputs folder', 'A folder for meetings and notes', 'Version names v1, v2 instead of “final”', 'A README file explaining the structure'],
    },
    steps: {
      ar: [
        'ارسم الهيكل على ورقة قبل الإنشاء.',
        'أنشئ المجلدات: 01-مصادر، 02-مخرجات، 03-اجتماعات، 04-أرشيف.',
        'أنشئ ملف README.txt واكتب فيه سطرًا لكل مجلد.',
        'ضع ملفًا تجريبيًا في كل مجلد.',
        'جرّب أن يجد زميل ملفًا باتباع README فقط.',
      ],
      en: [
        'Sketch the structure on paper before creating it.',
        'Create folders: 01-sources, 02-outputs, 03-meetings, 04-archive.',
        'Create README.txt and write one line per folder.',
        'Put a sample file in each folder.',
        'Ask a colleague to find a file using only the README.',
      ],
    },
    checklist: {
      ar: ['الهيكل مرقّم وواضح', 'README موجود', 'لا مجلد باسم «متنوع»', 'النسخ القديمة في الأرشيف'],
      en: ['The structure is numbered and clear', 'README exists', 'No folder called “misc”', 'Old versions are in the archive'],
    },
    extensions: {
      ar: ['أضف ملف «سجل التغييرات»', 'جرّب ضغط مجلد المخرجات في ملف zip'],
      en: ['Add a changelog file', 'Zip the outputs folder into one archive'],
    },
  },
  {
    id: 'proj-sim-task',
    category: 'computer-basics',
    difficulty: 'beginner',
    lessonIds: ['cb-03', 'cb-06'],
    title: { ar: 'مهمة على المحاكي', en: 'A simulator mission' },
    description: {
      ar: 'أتمم عشرة تحديات في محاكي الكمبيوتر داخل التطبيق: إنشاء مجلد، إعادة تسمية، نقل، نسخ، حذف واستعادة.',
      en: 'Complete ten challenges in the in-app computer simulator: create, rename, move, copy, delete and restore.',
    },
    objectives: {
      ar: ['تنفّذ عمليات الملفات كاملة', 'تتعامل مع سلة المحذوفات', 'تعمل بلا خوف من الخطأ'],
      en: ['Carry out every file operation', 'Use the Recycle Bin', 'Work without fear of mistakes'],
    },
    requirements: {
      ar: ['إتمام التحديات من 1 إلى 10', 'عدم استخدام إعادة الضبط إلا بعد المحاولة', 'قراءة التعليمات قبل كل تحدٍّ'],
      en: ['Complete challenges 1 to 10', 'Avoid resetting before trying', 'Read the instructions before each challenge'],
    },
    steps: {
      ar: ['افتح محاكي الكمبيوتر من القائمة.', 'اقرأ التحدي الأول ونفّذه.', 'تابع التحديات بالترتيب.', 'إن تعطّلت، استخدم التلميح قبل إعادة الضبط.', 'سجّل أصعب تحديين واجهتهما.'],
      en: ['Open the computer simulator from the menu.', 'Read the first challenge and do it.', 'Continue the challenges in order.', 'If stuck, use the hint before resetting.', 'Note the two hardest challenges you faced.'],
    },
    checklist: {
      ar: ['أتممت ١٠ تحديات', 'استخدمت التلميح بدل التخمين', 'فهمت الفرق بين النسخ والنقل عمليًا'],
      en: ['I completed 10 challenges', 'I used hints instead of guessing', 'I understand copy vs move in practice'],
    },
    extensions: {
      ar: ['أعد التحديات بلا تلميحات', 'اشرح لأحد أصدقائك كيف ينشئ مجلدًا وينقل ملفًا'],
      en: ['Redo the challenges without hints', 'Explain to a friend how to create a folder and move a file'],
    },
  },
  {
    id: 'proj-profile',
    category: 'web',
    difficulty: 'easy',
    lessonIds: ['web-02', 'web-03'],
    title: { ar: 'صفحة تعريف شخصية', en: 'Personal profile page' },
    description: {
      ar: 'صفحة واحدة تعرّف بك: عنوان، نبذة، مهارات، وروابط. أول صفحة حقيقية تنشرها.',
      en: 'One page that introduces you: heading, bio, skills and links. Your first real page to publish.',
    },
    objectives: {
      ar: ['تستخدم HTML دلاليًا', 'تبني قائمة وروابط', 'تنشر صفحة تعمل على الهاتف'],
      en: ['Use semantic HTML', 'Build lists and links', 'Publish a page that works on a phone'],
    },
    requirements: {
      ar: ['h1 واحد', 'قسم نبذة وقسم مهارات', 'صورة أو رسمة مع alt', 'روابط تعمل', 'meta viewport موجود'],
      en: ['One h1', 'A bio section and a skills section', 'An image or drawing with alt', 'Working links', 'A viewport meta tag'],
    },
    steps: {
      ar: ['أنشئ index.html بالهيكل الأساسي.', 'أضف h1 باسمك وفقرة تعريف.', 'أضف قائمة مهارات.', 'أضف صورة مع alt مناسب.', 'أضف رابط بريد أو حساب.', 'افتحها على الهاتف أو بمقاس 390 بكسل.'],
      en: ['Create index.html with the basic skeleton.', 'Add an h1 with your name and a bio paragraph.', 'Add a skills list.', 'Add an image with meaningful alt.', 'Add an email or profile link.', 'Open it on a phone or at 390px width.'],
    },
    checklist: {
      ar: ['العنوان الرئيسي واحد', 'كل صورة لها alt', 'الروابط تفتح بشكل صحيح', 'الصفحة مقروءة على الهاتف'],
      en: ['One main heading', 'Every image has alt', 'Links open correctly', 'The page reads well on a phone'],
    },
    extensions: {
      ar: ['أضف قسم «مشاريعي»', 'أضف نموذج تواصل', 'انشرها على GitHub Pages'],
      en: ['Add a “My projects” section', 'Add a contact form', 'Publish it on GitHub Pages'],
    },
    starter: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>صفحتي</title>\n</head>\n<body>\n  <h1>اسمك هنا</h1>\n  <p>نبذة قصيرة عنك.</p>\n</body>\n</html>',
  },
  {
    id: 'proj-info-site',
    category: 'web',
    difficulty: 'easy',
    lessonIds: ['web-03'],
    title: { ar: 'موقع معلوماتي بسيط', en: 'Simple informational website' },
    description: {
      ar: 'موقع من ثلاث صفحات حول موضوع تحبه: الرئيسية، التفاصيل، والتواصل، مترابطة بشريط تنقل.',
      en: 'A three-page site about a topic you like: home, details and contact, linked by a navigation bar.',
    },
    objectives: {
      ar: ['تربط عدة صفحات بروابط نسبية', 'تبني شريط تنقل', 'تنظّم المحتوى بعناوين'],
      en: ['Link several pages with relative paths', 'Build a navigation bar', 'Organise content with headings'],
    },
    requirements: {
      ar: ['ثلاث صفحات على الأقل', 'شريط تنقل مشترك', 'روابط نسبية صحيحة', 'عناوين متسلسلة بلا فجوات'],
      en: ['At least three pages', 'A shared navigation bar', 'Correct relative links', 'Headings in sequence with no gaps'],
    },
    steps: {
      ar: ['أنشئ index.html وdetails.html وcontact.html.', 'أضف في كل صفحة قائمة روابط للصفحات الثلاث.', 'اكتب محتوى حقيقيًا لا «نص تجريبي».', 'أضف h1 وh2 لكل قسم.', 'اختبر كل رابط.'],
      en: ['Create index.html, details.html and contact.html.', 'Add a link list to all three pages in each file.', 'Write real content, not placeholder text.', 'Add an h1 and h2 per section.', 'Test every link.'],
    },
    checklist: {
      ar: ['كل رابط يعمل', 'لا صفحة بلا عنوان', 'المحتوى حقيقي ومفيد', 'التنقل ممكن من أي صفحة'],
      en: ['Every link works', 'No page without a heading', 'Content is real and useful', 'You can navigate from any page'],
    },
    extensions: {
      ar: ['أضف صفحة أسئلة شائعة', 'أضف CSS لشريط التنقل', 'أضف خريطة موقع بسيطة في التذييل'],
      en: ['Add a FAQ page', 'Style the nav bar with CSS', 'Add a simple sitemap in the footer'],
    },
  },
  {
    id: 'proj-landing',
    category: 'web',
    difficulty: 'easy',
    lessonIds: ['web-04'],
    title: { ar: 'صفحة هبوط منسّقة', en: 'Styled landing page' },
    description: {
      ar: 'صفحة تعريف بمنتج أو فكرة، بتنسيق CSS كامل: ألوان، خطوط، أزرار، وبطاقات.',
      en: 'A page presenting a product or idea, fully styled with CSS: colours, type, buttons and cards.',
    },
    objectives: {
      ar: ['تطبّق نظام ألوان', 'تستخدم box model بثقة', 'تبني أزرارًا بحالات واضحة'],
      en: ['Apply a colour system', 'Use the box model confidently', 'Build buttons with clear states'],
    },
    requirements: {
      ar: ['ملف CSS خارجي', 'متغيرات CSS للألوان', 'قسم بطل (hero) بزر', 'ثلاث بطاقات مزايا', 'تباين ألوان كافٍ للقراءة'],
      en: ['An external CSS file', 'CSS variables for colours', 'A hero section with a button', 'Three feature cards', 'Enough colour contrast to read'],
    },
    steps: {
      ar: ['أنشئ style.css واربطه.', 'عرّف الألوان في :root.', 'ابنِ قسم البطل بعنوان ووصف وزر.', 'أضف شبكة من ثلاث بطاقات.', 'أضف :hover لكل زر ورابط.', 'افحص التباين والقراءة.'],
      en: ['Create style.css and link it.', 'Define colours in :root.', 'Build a hero with heading, description and button.', 'Add a grid of three cards.', 'Add :hover to every button and link.', 'Check contrast and readability.'],
    },
    checklist: {
      ar: ['الألوان متسقة', 'الأزرار تعمل وتتغير عند المرور', 'المسافات متسقة', 'لا نص غير مقروء'],
      en: ['Colours are consistent', 'Buttons respond on hover', 'Spacing is consistent', 'No unreadable text'],
    },
    extensions: {
      ar: ['أضف وضعًا داكنًا بـprefers-color-scheme', 'أضف صورة خلفية متدرجة', 'أضف حركة دخول خفيفة للبطاقات'],
      en: ['Add a dark mode with prefers-color-scheme', 'Add a subtle gradient background', 'Add a light entrance animation to cards'],
    },
    starter: ':root { --brand: #159A83; --ink: #172033; --bg: #F7F9FC; }\nbody { margin: 0; font-family: system-ui, sans-serif; background: var(--bg); color: var(--ink); }\n.hero { padding: 64px 24px; text-align: center; }\n.btn { display: inline-block; background: var(--brand); color: #fff; padding: 12px 22px; border-radius: 12px; text-decoration: none; }',
  },
  {
    id: 'proj-responsive',
    category: 'web',
    difficulty: 'intermediate',
    lessonIds: ['web-05'],
    title: { ar: 'تخطيط متجاوب', en: 'Responsive layout' },
    description: {
      ar: 'حوّل صفحة سطح مكتب إلى تجربة هاتف ممتازة: شريط جانبي يتحول إلى أعلى، وشبكة تتحول إلى عمود.',
      en: 'Turn a desktop page into a great phone experience: a sidebar becomes a top bar, and a grid becomes a column.',
    },
    objectives: {
      ar: ['تستخدم grid وflex معًا', 'تكتب media queries', 'تختبر على مقاسات حقيقية'],
      en: ['Use grid and flex together', 'Write media queries', 'Test at real sizes'],
    },
    requirements: {
      ar: ['تخطيط يعمل من 360 بكسل', 'شريط جانبي على الحاسوب', 'شبكة بطاقات تتكيّف', 'لا تمرير أفقي'],
      en: ['Layout works from 360px', 'A sidebar on desktop', 'A card grid that adapts', 'No horizontal scrolling'],
    },
    steps: {
      ar: ['ابنِ التخطيط بـgrid: عمود واحد افتراضيًا.', 'أضف media query عند 900 بكسل لشريط جانبي.', 'اجعل البطاقات grid auto-fit.', 'اختبر 360 و390 و768 و1280.', 'أصلح أي تمرير أفقي.'],
      en: ['Build the layout with grid: one column by default.', 'Add a media query at 900px for a sidebar.', 'Make cards grid auto-fit.', 'Test 360, 390, 768 and 1280.', 'Fix any horizontal scrolling.'],
    },
    checklist: {
      ar: ['يعمل على ٣٦٠ بكسل', 'لا تمرير أفقي', 'النص مقروء دون تكبير', 'الأزرار بحجم لمس مناسب'],
      en: ['Works at 360px', 'No horizontal scroll', 'Text readable without zoom', 'Buttons are a comfortable tap size'],
    },
    extensions: {
      ar: ['أضف قائمة هاتف تُفتح وتُغلق', 'أضف وضعًا داكنًا', 'اختبر بسرعة اتصال بطيئة'],
      en: ['Add a mobile menu that opens and closes', 'Add a dark mode', 'Test on a slow connection'],
    },
  },
  {
    id: 'proj-calculator',
    category: 'web',
    difficulty: 'intermediate',
    lessonIds: ['web-06'],
    title: { ar: 'آلة حاسبة بجافاسكربت', en: 'JavaScript calculator' },
    description: {
      ar: 'آلة حاسبة تعمل فعلًا: أزرار أرقام وعمليات، شاشة نتيجة، ومعالجة القسمة على صفر.',
      en: 'A calculator that really works: number and operator buttons, a result display, and division-by-zero handling.',
    },
    objectives: {
      ar: ['تقرأ قيمًا من DOM', 'تتعامل مع الأحداث', 'تحمي من المدخلات الخاطئة'],
      en: ['Read values from the DOM', 'Handle events', 'Guard against bad input'],
    },
    requirements: {
      ar: ['أزرار من 0 إلى 9', 'العمليات + - × ÷', 'زر مسح', 'عرض النتيجة', 'رسالة واضحة عند القسمة على صفر'],
      en: ['Buttons 0 to 9', 'The operations + - × ÷', 'A clear button', 'A result display', 'A clear message for division by zero'],
    },
    steps: {
      ar: ['ابنِ الأزرار في HTML.', 'أضف حدثًا واحدًا يستمع للنقر على الحاوية.', 'خزّن المدخلات في متغيرات.', 'احسب عند الضغط على =.', 'عالج القسمة على صفر.', 'أضف زر مسح يعيد الحالة.'],
      en: ['Build the buttons in HTML.', 'Add one event listener on the container.', 'Store input in variables.', 'Calculate on =', 'Handle division by zero.', 'Add a clear button that resets state.'],
    },
    checklist: {
      ar: ['الحساب صحيح لعمليات متتالية', 'لا أخطاء في Console', 'زر المسح يعمل', 'القسمة على صفر لا تُعطّل الصفحة'],
      en: ['Math is right for chained operations', 'No Console errors', 'The clear button works', 'Division by zero does not break the page'],
    },
    extensions: {
      ar: ['أضف دعم لوحة المفاتيح', 'أضف سجلًا لآخر خمس عمليات', 'أضف النسبة المئوية'],
      en: ['Add keyboard support', 'Add a history of the last five operations', 'Add percentage'],
    },
    starter: '<div class="calc">\n  <input id="screen" readonly value="0">\n  <div class="keys">\n    <button>7</button><button>8</button><button>9</button><button>/</button>\n    <button>4</button><button>5</button><button>6</button><button>*</button>\n    <button>1</button><button>2</button><button>3</button><button>-</button>\n    <button>0</button><button>.</button><button>=</button><button>+</button>\n    <button id="clear">C</button>\n  </div>\n</div>',
  },
  {
    id: 'proj-todo',
    category: 'web',
    difficulty: 'intermediate',
    lessonIds: ['web-06'],
    title: { ar: 'قائمة مهام', en: 'To-do list' },
    description: {
      ar: 'أضف مهام، علّمها كمنتهية، احذفها، واحفظها في localStorage لتبقى بعد التحديث.',
      en: 'Add tasks, mark them done, delete them, and save them in localStorage so they survive a refresh.',
    },
    objectives: {
      ar: ['تبني قائمة ديناميكية', 'تحفظ بيانات محليًا', 'تتعامل مع الإدخال الفارغ'],
      en: ['Build a dynamic list', 'Persist data locally', 'Handle empty input'],
    },
    requirements: {
      ar: ['إضافة مهمة', 'تعليم كمنتهية', 'حذف', 'حفظ بعد التحديث', 'رفض المهمة الفارغة'],
      en: ['Add a task', 'Mark as done', 'Delete', 'Survives refresh', 'Rejects empty tasks'],
    },
    steps: {
      ar: ['أنشئ حقل إدخال وزر إضافة وقائمة.', 'اقرأ القيمة بـvalue.trim().', 'أنشئ عنصر li لكل مهمة.', 'أضف زر حذف داخل كل عنصر.', 'احفظ المصفوفة في localStorage بعد كل تغيير.', 'اقرأها عند فتح الصفحة.'],
      en: ['Create an input, an add button and a list.', 'Read the value with value.trim().', 'Create an li per task.', 'Add a delete button inside each item.', 'Save the array to localStorage after every change.', 'Read it back when the page loads.'],
    },
    checklist: {
      ar: ['المهام تبقى بعد التحديث', 'لا مهمة فارغة', 'الحذف يعمل', 'لا أخطاء في Console'],
      en: ['Tasks survive a refresh', 'No empty tasks', 'Delete works', 'No Console errors'],
    },
    extensions: {
      ar: ['أضف تعديل نص المهمة', 'أضف تاريخ استحقاق', 'أضف تصفية: الكل / المنجز / المتبقي'],
      en: ['Add inline editing', 'Add a due date', 'Add filters: all / done / remaining'],
    },
    starter: '<input id="task" placeholder="مهمة جديدة">\n<button id="add">إضافة</button>\n<ul id="list"></ul>',
  },
  {
    id: 'proj-quiz-app',
    category: 'web',
    difficulty: 'intermediate',
    lessonIds: ['web-06'],
    title: { ar: 'اختبار تفاعلي', en: 'Interactive quiz' },
    description: {
      ar: 'اختبار من خمسة أسئلة يحسب النتيجة ويعرض التفسير بعد كل إجابة.',
      en: 'A five-question quiz that scores the result and shows an explanation after each answer.',
    },
    objectives: {
      ar: ['تمثّل الأسئلة كبيانات', 'تعرض سؤالًا واحدًا في كل مرة', 'تحسب النتيجة'],
      en: ['Model questions as data', 'Show one question at a time', 'Compute the score'],
    },
    requirements: {
      ar: ['خمسة أسئلة على الأقل', 'عرض سؤال واحد كل مرة', 'شرح بعد الإجابة', 'نتيجة نهائية مع إعادة'],
      en: ['At least five questions', 'One question at a time', 'An explanation after answering', 'A final score with retry'],
    },
    steps: {
      ar: ['اكتب الأسئلة في مصفوفة كائنات.', 'اعرض السؤال الحالي مع الخيارات.', 'سجّل الإجابة وامنع التغيير.', 'أظهر الشرح وزر التالي.', 'احسب النتيجة في النهاية.', 'أضف إعادة تبدأ من الصفر.'],
      en: ['Write the questions as an array of objects.', 'Render the current question with options.', 'Record the answer and lock it.', 'Show the explanation and a next button.', 'Compute the score at the end.', 'Add a retry that starts over.'],
    },
    checklist: {
      ar: ['لا يمكن الإجابة مرتين', 'النتيجة صحيحة', 'الإعادة تعمل', 'الشرح يظهر بعد الإجابة فقط'],
      en: ['You cannot answer twice', 'The score is correct', 'Retry works', 'The explanation appears only after answering'],
    },
    extensions: {
      ar: ['أضف مؤقتًا لكل سؤال', 'أضف أسئلة متعددة الإجابات', 'احفظ أعلى نتيجة'],
      en: ['Add a per-question timer', 'Add multi-answer questions', 'Save the best score'],
    },
  },
  {
    id: 'proj-number-guess',
    category: 'python',
    difficulty: 'easy',
    lessonIds: ['py-03', 'py-04'],
    title: { ar: 'لعبة تخمين الرقم', en: 'Number guessing game' },
    description: {
      ar: 'البرنامج يختار رقمًا من 1 إلى 100، وأنت تخمّن، وهو يخبرك أكبر أم أصغر حتى تصل.',
      en: 'The program picks a number from 1 to 100, you guess, and it tells you higher or lower until you get it.',
    },
    objectives: {
      ar: ['تستخدم random وwhile', 'تعطي تغذية راجعة واضحة', 'تحسب عدد المحاولات'],
      en: ['Use random and while', 'Give clear feedback', 'Count the attempts'],
    },
    requirements: {
      ar: ['رقم عشوائي من 1 إلى 100', 'حلقة حتى التخمين الصحيح', 'رسالة أكبر/أصغر', 'عدد المحاولات في النهاية'],
      en: ['A random number from 1 to 100', 'A loop until the correct guess', 'Higher/lower messages', 'Attempt count at the end'],
    },
    steps: {
      ar: ['استورد random واختر رقمًا.', 'اطلب تخمينًا وحوّله إلى int.', 'قارن وأعطِ رسالة مناسبة.', 'كرّر داخل while.', 'اطبع عدد المحاولات عند النجاح.'],
      en: ['Import random and pick a number.', 'Ask for a guess and convert to int.', 'Compare and give a suitable message.', 'Repeat inside a while.', 'Print the attempt count on success.'],
    },
    checklist: {
      ar: ['اللعبة تنتهي عند الإجابة الصحيحة', 'الرسائل واضحة', 'لا حلقة لا نهائية', 'العدد يُحسب صح'],
      en: ['The game ends on the correct guess', 'Messages are clear', 'No infinite loop', 'Attempts are counted correctly'],
    },
    extensions: {
      ar: ['أضف حدًا أقصى للمحاولات', 'أضف مستوى صعوبة بمدى أوسع', 'أضف إعادة اللعب'],
      en: ['Add a maximum number of attempts', 'Add difficulty levels with wider ranges', 'Add play again'],
    },
    starter: 'import random\n\nsecret = random.randint(1, 100)\ntries = 0\n\nwhile True:\n    guess = int(input("تخمينك: "))\n    tries += 1\n    if guess == secret:\n        print(f"صحيح في {tries} محاولة")\n        break\n    elif guess < secret:\n        print("أكبر")\n    else:\n        print("أصغر")',
  },
  {
    id: 'proj-py-calculator',
    category: 'python',
    difficulty: 'easy',
    lessonIds: ['py-02', 'py-06'],
    title: { ar: 'آلة حاسبة بلغة بايثون', en: 'Calculator in Python' },
    description: {
      ar: 'دوال صغيرة لكل عملية، ثم قائمة اختيار، مع معالجة القسمة على صفر.',
      en: 'A small function per operation, a menu to choose, and division-by-zero handling.',
    },
    objectives: {
      ar: ['تكتب دوالًا لكل عملية', 'تتحقق من المدخلات', 'تتعامل مع الاستثناءات'],
      en: ['Write a function per operation', 'Validate input', 'Handle exceptions'],
    },
    requirements: {
      ar: ['دوال add وsubtract وmultiply وdivide', 'قائمة اختيار', 'try/except للأخطاء', 'إمكانية تكرار العملية'],
      en: ['add, subtract, multiply and divide functions', 'A menu', 'try/except for errors', 'Ability to repeat'],
    },
    steps: {
      ar: ['اكتب الدوال الأربع.', 'اطلب رقمين.', 'اعرض قائمة العمليات.', 'نفّذ العملية المختارة.', 'غلّف القسمة على صفر بـtry/except.', 'اسأل إن كان يريد عملية أخرى.'],
      en: ['Write the four functions.', 'Ask for two numbers.', 'Show a menu of operations.', 'Run the chosen operation.', 'Wrap division by zero in try/except.', 'Ask whether to continue.'],
    },
    checklist: {
      ar: ['كل دالة تعيد قيمة', 'القسمة على صفر لا تُنهي البرنامج', 'المدخل غير الرقمي يُعالج', 'يمكن تكرار العمل'],
      en: ['Every function returns a value', 'Division by zero does not end the program', 'Non-numeric input is handled', 'You can repeat'],
    },
    extensions: {
      ar: ['أضف الجذر التربيعي والأس', 'أضف سجلًا للعمليات', 'احفظ السجل في ملف'],
      en: ['Add square root and power', 'Add an operation history', 'Save the history to a file'],
    },
  },
  {
    id: 'proj-py-quiz',
    category: 'python',
    difficulty: 'intermediate',
    lessonIds: ['py-05', 'py-06'],
    title: { ar: 'اختبار في الطرفية', en: 'Terminal quiz' },
    description: {
      ar: 'اختبار يعمل في الطرفية: أسئلة في قاموس، درجة نهائية، وتقييم.',
      en: 'A quiz that runs in the terminal: questions in a dictionary, a final score, and an evaluation.',
    },
    objectives: {
      ar: ['تخزّن أسئلة كبيانات', 'تمشي على قاموس', 'تحسب درجة وتقييمًا'],
      en: ['Store questions as data', 'Loop over a dictionary', 'Compute a score and grade'],
    },
    requirements: {
      ar: ['خمسة أسئلة على الأقل', 'إجابة صحيحة لكل سؤال', 'درجة نهائية', 'تقييم بحسب النسبة'],
      en: ['At least five questions', 'A correct answer per question', 'A final score', 'A grade by percentage'],
    },
    steps: {
      ar: ['أنشئ قاموسًا للأسئلة والإجابات.', 'امشِ عليه بحلقة.', 'قارن الإجابة بعد trim وlower.', 'احسب النسبة.', 'اطبع التقييم.'],
      en: ['Create a dictionary of questions and answers.', 'Loop over it.', 'Compare answers after trim and lower.', 'Compute the percentage.', 'Print the grade.'],
    },
    checklist: {
      ar: ['الأسئلة تُعرض بالترتيب', 'المقارنة لا تتأثر بحالة الأحرف', 'النسبة صحيحة', 'التقييم منطقي'],
      en: ['Questions display in order', 'Comparison ignores letter case', 'The percentage is right', 'The grade makes sense'],
    },
    extensions: {
      ar: ['أضف أسئلة اختيار من متعدد', 'اخلط ترتيب الأسئلة', 'احفظ النتائج في ملف'],
      en: ['Add multiple-choice questions', 'Shuffle the order', 'Save results to a file'],
    },
  },
  {
    id: 'proj-py-organizer',
    category: 'python',
    difficulty: 'intermediate',
    lessonIds: ['py-05', 'py-06'],
    title: { ar: 'منظّم ملفات ببايثون', en: 'File organiser in Python' },
    description: {
      ar: 'برنامج يقرأ مجلدًا وينقل الملفات إلى مجلدات حسب الامتداد: صور، مستندات، صوتيات.',
      en: 'A program that reads a folder and moves files into folders by extension: images, documents, audio.',
    },
    objectives: {
      ar: ['تستخدم os وshutil', 'تتعامل مع الامتدادات', 'تنفّذ عملية آمنة على الملفات'],
      en: ['Use os and shutil', 'Handle extensions', 'Perform a safe file operation'],
    },
    requirements: {
      ar: ['قراءة قائمة ملفات مجلد', 'تصنيف بالامتداد', 'إنشاء المجلدات تلقائيًا', 'عدم حذف أي ملف', 'طباعة ملخص'],
      en: ['Read a folder listing', 'Classify by extension', 'Create folders automatically', 'Never delete a file', 'Print a summary'],
    },
    steps: {
      ar: ['استورد os وshutil.', 'اطلب مسار المجلد.', 'امشِ على الملفات بـos.listdir.', 'استخرج الامتداد بـos.path.splitext.', 'حدّد المجلد الهدف.', 'انقل بـshutil.move واطبع كل خطوة.', 'جرّبه على مجلد تجريبي أولًا.'],
      en: ['Import os and shutil.', 'Ask for the folder path.', 'Loop over files with os.listdir.', 'Get the extension with os.path.splitext.', 'Decide the target folder.', 'Move with shutil.move and print each step.', 'Test on a scratch folder first.'],
    },
    checklist: {
      ar: ['جرّبت على مجلد تجريبي', 'لم يُحذف ملف', 'المجلدات تُنشأ تلقائيًا', 'الملخص يطابق الواقع'],
      en: ['I tested on a scratch folder', 'No file was deleted', 'Folders are created automatically', 'The summary matches reality'],
    },
    extensions: {
      ar: ['أضف خيار «تجربة بلا نقل» (dry run)', 'صنّف حسب التاريخ', 'أضف سجلًا في ملف نصي'],
      en: ['Add a dry-run option', 'Classify by date', 'Write a log file'],
    },
  },
]

export const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]))
