import type { Lesson } from '../../lib/types'

const PY_TUT = { title: 'Python Documentation — The Python Tutorial', url: 'https://docs.python.org/3/tutorial/' }
const PY_INTRO = { title: 'Python Documentation — An Informal Introduction', url: 'https://docs.python.org/3/tutorial/introduction.html' }
const PY_FLOW = { title: 'Python Documentation — More Control Flow Tools', url: 'https://docs.python.org/3/tutorial/controlflow.html' }
const PY_DATA = { title: 'Python Documentation — Data Structures', url: 'https://docs.python.org/3/tutorial/datastructures.html' }

export const pythonLessons: Lesson[] = [
  {
    id: 'py-01',
    pathId: 'python',
    moduleId: 'py-m1',
    order: 1,
    title: { ar: 'ما هي بايثون وكيف تشغّل كودًا؟', en: 'What is Python and how do you run code?' },
    description: {
      ar: 'لماذا تُعدّ بايثون أفضل لغة أولى، وكيف تكتب أول سطر وتشغّله فعلًا.',
      en: 'Why Python is a great first language, and how to write and actually run your first line.',
    },
    level: 'easy',
    minutes: 9,
    objectives: {
      ar: ['تعرف أين تُستخدم بايثون', 'تثبّت بايثون أو تستخدم محررًا عبر الإنترنت', 'تشغّل أول برنامج وتقرأ مخرجاته'],
      en: ['Know where Python is used', 'Install Python or use an online editor', 'Run your first program and read its output'],
    },
    sections: [
      {
        heading: { ar: 'لماذا بايثون أولًا؟', en: 'Why Python first?' },
        body: {
          ar: 'بايثون تُقرأ كالجملة الإنجليزية: `if age > 18: print("adult")`. لا أقواس معقدة ولا نقاط فاصلة في نهاية كل سطر. لهذا تُستخدم في:\n\n- تحليل البيانات والذكاء الاصطناعي.\n- الأتمتة: إعادة تسمية مئات الملفات مثلًا.\n- تطوير الويب (Django وFlask).\n- تعليم البرمجة في الجامعات.\n\nاللغة لا تجعلك مبرمجًا وحدها، لكن بايثون تزيل أكبر عائق أمام المبتدئ: الشكل المربك.',
          en: 'Python reads like a sentence: `if age > 18: print("adult")`. No complicated brackets and no semicolons at the end of every line. That is why it is used for:\n\n- Data analysis and AI.\n- Automation: renaming hundreds of files, for example.\n- Web development (Django and Flask).\n- Teaching programming at universities.\n\nThe language alone does not make you a programmer, but Python removes the beginner’s biggest obstacle: confusing syntax.',
        },
      },
      {
        heading: { ar: 'كيف تشغّل بايثون', en: 'How to run Python' },
        body: {
          ar: 'ثلاث طرق:\n\n1. **التثبيت على جهازك**: من python.org، مع تفعيل خيار «Add Python to PATH» في ويندوز. ثم افتح Terminal واكتب `python --version`.\n2. **محرر**: VS Code مع إضافة Python، أو IDLE المرفق مع التثبيت.\n3. **عبر الإنترنت**: مواقع مثل replit أو محرر بايثون عبر الإنترنت، مفيدة إن لم تستطع التثبيت.\n\nشغّل ملفًا: `python hello.py`. أو جرّب سطرًا واحدًا في الوضع التفاعلي بكتابة `python` ثم الكود.',
          en: 'Three ways:\n\n1. **Install locally**: from python.org, ticking “Add Python to PATH” on Windows. Then open a terminal and type `python --version`.\n2. **An editor**: VS Code with the Python extension, or the IDLE editor that ships with the install.\n3. **Online**: sites such as Replit or an online Python editor, useful when you cannot install.\n\nRun a file: `python hello.py`. Or try a single line in interactive mode by typing `python` and then the code.',
        },
      },
      {
        heading: { ar: 'أول برنامج', en: 'Your first program' },
        body: {
          ar: '```python\nprint("مرحبًا بالعالم")\nprint(2 + 3)\n```\n\nالمخرج:\n\n```text\nمرحبًا بالعالم\n5\n```\n\n- `print()` دالة تطبع على الشاشة.\n- النص بين علامات تنصيص، والأرقام بلا علامات.\n- بايثون ينفّذ سطرًا سطرًا من الأعلى للأسفل.\n\n**الخطأ ليس كارثة**: إن نسيت علامة تنصيص ستقرأ رسالة `SyntaxError` تخبرك بالسطر. اقرأ آخر سطر في الرسالة أولًا.',
          en: '```python\nprint("Hello world")\nprint(2 + 3)\n```\n\nOutput:\n\n```text\nHello world\n5\n```\n\n- `print()` writes to the screen.\n- Text goes in quotes; numbers do not.\n- Python runs line by line, top to bottom.\n\n**An error is not a disaster**: forget a quote and you get a `SyntaxError` naming the line. Read the last line of the message first.',
        },
      },
    ],
    steps: {
      ar: [
        'ثبّت بايثون أو افتح محررًا عبر الإنترنت.',
        'تأكد من الإصدار بالأمر python --version.',
        'أنشئ ملفًا باسم hello.py.',
        'اكتب فيه سطر print ورقمًا.',
        'شغّله واقرأ المخرجات.',
        'احذف علامة تنصيص بالخطأ واقرأ رسالة الخطأ.',
      ],
      en: [
        'Install Python or open an online editor.',
        'Check the version with python --version.',
        'Create a file called hello.py.',
        'Write a print line and a number.',
        'Run it and read the output.',
        'Delete a quote on purpose and read the error message.',
      ],
    },
    example: {
      ar: '```python\n# برنامجي الأول\nprint("اسمي سارة")\nprint("أتعلم بايثون")\nprint(7 * 6)\n```\n\nالمخرج: سطران نصيان ثم 42. السطر الذي يبدأ بـ`#` تعليق لا يُنفَّذ.',
      en: '```python\n# my first program\nprint("My name is Sara")\nprint("I am learning Python")\nprint(7 * 6)\n```\n\nOutput: two lines of text, then 42. A line starting with `#` is a comment and does not run.',
    },
    practice: {
      ar: 'اكتب برنامجًا يطبع اسمك، ثم عمرك، ثم ناتج 12 × 8.',
      en: 'Write a program that prints your name, then your age, then 12 × 8.',
      items: {
        ar: ['ثبّتت أو فتحت محررًا', 'شغّلت ملفًا بنجاح', 'قرأت رسالة خطأ واحدة على الأقل'],
        en: ['I installed or opened an editor', 'I ran a file successfully', 'I read at least one error message'],
      },
    },
    quiz: [
      {
        id: 'py-01-q1',
        q: { ar: 'أي سطر يطبع نصًا في بايثون؟', en: 'Which line prints text in Python?' },
        options: [
          { ar: 'print("hello")', en: 'print("hello")' },
          { ar: 'echo hello', en: 'echo hello' },
          { ar: 'console.log("hello")', en: 'console.log("hello")' },
          { ar: 'printf hello', en: 'printf hello' },
        ],
        answer: [0],
        explain: {
          ar: 'print() هي دالة الطباعة في بايثون. echo للأوامر، وconsole.log في جافاسكربت.',
          en: 'print() is Python’s output function. echo is a shell command and console.log is JavaScript.',
        },
      },
      {
        id: 'py-01-q2',
        q: { ar: 'كيف نكتب تعليقًا في بايثون؟', en: 'How do you write a comment in Python?' },
        options: [
          { ar: '// تعليق', en: '// comment' },
          { ar: '# تعليق', en: '# comment' },
          { ar: '<!-- تعليق -->', en: '<!-- comment -->' },
          { ar: '/* تعليق */', en: '/* comment */' },
        ],
        answer: [1],
        explain: {
          ar: 'علامة # تبدأ تعليقًا حتى نهاية السطر. // و/* */ في لغات أخرى، و<!-- --> في HTML.',
          en: '# starts a comment to the end of the line. // and /* */ belong to other languages, and <!-- --> is HTML.',
        },
      },
      {
        id: 'py-01-q3',
        q: { ar: 'ظهر SyntaxError. ما أول خطوة؟', en: 'You see a SyntaxError. First step?' },
        options: [
          { ar: 'أعيد تثبيت بايثون', en: 'Reinstall Python' },
          { ar: 'أقرأ رقم السطر والرسالة وأصلح الخطأ', en: 'Read the line number and message, then fix it' },
          { ar: 'أحذف الملف', en: 'Delete the file' },
          { ar: 'أغيّر اللغة', en: 'Change language' },
        ],
        answer: [1],
        explain: {
          ar: 'خطأ الصيغة يخبرك بالسطر والمشكلة. أشهر أسبابه: علامة تنصيص ناقصة أو قوس غير مغلق.',
          en: 'A syntax error names the line and the problem. The most common causes are a missing quote or an unclosed bracket.',
        },
      },
    ],
    summary: {
      ar: 'بايثون لغة واضحة تُقرأ كالجملة. تشغّلها من جهازك أو محرر عبر الإنترنت، وأول دالة تتعلّمها هي print(). الأخطاء رسائل تعليمية لا فشل.',
      en: 'Python is a clear language that reads like a sentence. Run it locally or in an online editor, and the first function to learn is print(). Errors are teaching messages, not failure.',
    },
    sources: [PY_TUT, PY_INTRO],
    review: 'draft',
  },
  {
    id: 'py-02',
    pathId: 'python',
    moduleId: 'py-m2',
    order: 2,
    title: { ar: 'المتغيرات والأنواع والنصوص', en: 'Variables, types and strings' },
    description: {
      ar: 'تخزين القيم، معرفة أنواعها، وتنسيق النصوص بطريقة f-string.',
      en: 'Store values, know their types, and format text with f-strings.',
    },
    level: 'easy',
    minutes: 10,
    objectives: {
      ar: ['تنشئ متغيرات بأنواع مختلفة', 'تحوّل بين الأنواع', 'تنسّق نصًا بقيم متغيرة'],
      en: ['Create variables of different types', 'Convert between types', 'Format text with variable values'],
    },
    sections: [
      {
        heading: { ar: 'المتغير', en: 'The variable' },
        body: {
          ar: '```python\nname = "Sara"\nage = 21\nheight = 1.68\nis_student = True\n```\n\nالمتغير اسم يشير إلى قيمة. بايثون يستنتج النوع تلقائيًا:\n\n- `str` نص\n- `int` عدد صحيح\n- `float` عدد عشري\n- `bool` صحيح أو خطأ\n\nتسمية المتغيرات: حروف صغيرة، و`_` بين الكلمات (`total_price`)، واسم واضح. `user_name` أفضل من `u`.',
          en: '```python\nname = "Sara"\nage = 21\nheight = 1.68\nis_student = True\n```\n\nA variable is a name pointing at a value. Python infers the type:\n\n- `str` text\n- `int` whole number\n- `float` decimal number\n- `bool` true or false\n\nNaming: lowercase with `_` between words (`total_price`), and a clear name. `user_name` beats `u`.',
        },
      },
      {
        heading: { ar: 'التحويل بين الأنواع', en: 'Converting types' },
        body: {
          ar: '```python\nage = input("عمرك: ")   # input يعيد نصًا دائمًا\nage = int(age)           # تحويل إلى عدد\nprint(age + 1)\n```\n\n`input()` ترجع **نصًا** حتى لو كتب المستخدم رقمًا. لهذا نحوّل بـ`int()` أو `float()`.\n\nتحويلات شائعة: `str(5)` ← "5"، `int("12")` ← 12، `float("1.5")` ← 1.5. تحويل نص غير رقمي بـint يعطي `ValueError`.',
          en: '```python\nage = input("Your age: ")   # input always returns text\nage = int(age)              # convert to a number\nprint(age + 1)\n```\n\n`input()` returns **text**, even when the user types a number. That is why we convert with `int()` or `float()`.\n\nCommon conversions: `str(5)` → "5", `int("12")` → 12, `float("1.5")` → 1.5. Converting non-numeric text with int raises `ValueError`.',
        },
      },
      {
        heading: { ar: 'النصوص وf-string', en: 'Strings and f-strings' },
        body: {
          ar: '```python\nfirst = "Sara"\nlast = "Ali"\nfull = first + " " + last        # دمج\nprint(f"مرحبًا {full}, عمرك {21}")  # f-string\nprint(full.upper())              # أحرف كبيرة\nprint(len(full))                 # الطول\nprint(full[0])                   # أول حرف\n```\n\n`f"..."` أسهل طريقة لإدخال قيم داخل نص: ضع المتغير بين `{}`.\n\nالنص في بايثون سلسلة حروف، وفهرسته تبدأ من **صفر**: `full[0]` أول حرف، و`full[-1]` آخر حرف.',
          en: '```python\nfirst = "Sara"\nlast = "Ali"\nfull = first + " " + last        # join\nprint(f"Hello {full}, you are {21}")  # f-string\nprint(full.upper())              # uppercase\nprint(len(full))                 # length\nprint(full[0])                   # first character\n```\n\n`f"..."` is the easiest way to put values inside text: put the variable in `{}`.\n\nA string is a sequence of characters, indexed from **zero**: `full[0]` is the first character and `full[-1]` the last.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ متغيرات لاسمك وعمرك وطولك.',
        'اطبعها بـprint.',
        'اطلب من المستخدم رقمًا بـinput وحوّله إلى int.',
        'اطبع الناتج مع 10.',
        'استخدم f-string لطباعة جملة كاملة.',
      ],
      en: [
        'Create variables for your name, age and height.',
        'Print them with print.',
        'Ask the user for a number with input and convert it to int.',
        'Print the result plus 10.',
        'Use an f-string to print a full sentence.',
      ],
    },
    example: {
      ar: '```python\nname = input("ما اسمك؟ ")\nyear = int(input("سنة ميلادك؟ "))\nage = 2026 - year\nprint(f"أهلًا {name}، عمرك تقريبًا {age} سنة")\n```\n\nالمخرج المتوقع عند إدخال «سارة» و«2005»:\n\n```text\nأهلًا سارة، عمرك تقريبًا 21 سنة\n```',
      en: '```python\nname = input("Your name? ")\nyear = int(input("Birth year? "))\nage = 2026 - year\nprint(f"Hello {name}, you are about {age} years old")\n```\n\nExpected output for “Sara” and “2005”:\n\n```text\nHello Sara, you are about 21 years old\n```',
    },
    practice: {
      ar: 'اكتب برنامجًا يحوّل درجة حرارة من مئوية إلى فهرنهايت: F = C × 9/5 + 32.',
      en: 'Write a program converting Celsius to Fahrenheit: F = C × 9/5 + 32.',
      items: {
        ar: ['استخدمت input وint', 'استخدمت f-string', 'طبعت الناتج بصيغة واضحة'],
        en: ['I used input and int', 'I used an f-string', 'I printed a clear result'],
      },
    },
    quiz: [
      {
        id: 'py-02-q1',
        q: { ar: 'ماذا يعيد input() دائمًا؟', en: 'What does input() always return?' },
        options: [
          { ar: 'عددًا صحيحًا', en: 'An integer' },
          { ar: 'نصًا', en: 'A string' },
          { ar: 'قيمة منطقية', en: 'A boolean' },
          { ar: 'قائمة', en: 'A list' },
        ],
        answer: [1],
        explain: {
          ar: 'input ترجع نصًا حتى لو كتب المستخدم أرقامًا، ولهذا نحتاج int() أو float() للحساب.',
          en: 'input returns text even when the user types digits, which is why int() or float() is needed for maths.',
        },
      },
      {
        id: 'py-02-q2',
        q: { ar: 'ما مخرج print(f"x={2+3}")؟', en: 'What does print(f"x={2+3}") output?' },
        options: [
          { ar: 'x=2+3', en: 'x=2+3' },
          { ar: 'x=5', en: 'x=5' },
          { ar: 'خطأ', en: 'An error' },
          { ar: 'x={5}', en: 'x={5}' },
        ],
        answer: [1],
        explain: {
          ar: 'داخل f-string يُحسب ما بين الأقواس ثم يُدرج في النص، فيظهر x=5.',
          en: 'Inside an f-string the expression in braces is evaluated and inserted, giving x=5.',
        },
      },
      {
        id: 'py-02-q3',
        q: { ar: 'ما نوع المتغير height = 1.68؟', en: 'What type is height = 1.68?' },
        options: [
          { ar: 'int', en: 'int' },
          { ar: 'float', en: 'float' },
          { ar: 'str', en: 'str' },
          { ar: 'bool', en: 'bool' },
        ],
        answer: [1],
        explain: {
          ar: 'العدد الذي فيه فاصلة عشرية نوعه float. int للأعداد الصحيحة فقط.',
          en: 'A number with a decimal point is a float. int is for whole numbers only.',
        },
      },
    ],
    summary: {
      ar: 'المتغير اسم لقيمة، والنوع يُستنتج تلقائيًا. input نص دائمًا فحوّله. f-string أسهل تنسيق للنصوص.',
      en: 'A variable names a value, and the type is inferred. input is always text, so convert it. f-strings are the easiest formatting.',
    },
    sources: [PY_INTRO, PY_TUT],
    review: 'draft',
  },
  {
    id: 'py-03',
    pathId: 'python',
    moduleId: 'py-m3',
    order: 3,
    title: { ar: 'الشروط والمقارنات', en: 'Conditions and comparisons' },
    description: {
      ar: 'كيف تجعل البرنامج يتخذ قرارًا: if وelif وelse مع عوامل المقارنة والمنطق.',
      en: 'How to make a program decide: if, elif and else with comparison and logic operators.',
    },
    level: 'easy',
    minutes: 10,
    objectives: {
      ar: ['تكتب شرطًا صحيحًا', 'تستخدم and وor وnot', 'تفهم الإزاحة (indentation) كجزء من الصيغة'],
      en: ['Write a correct condition', 'Use and, or and not', 'Understand indentation as part of the syntax'],
    },
    sections: [
      {
        heading: { ar: 'عوامل المقارنة', en: 'Comparison operators' },
        body: {
          ar: '- `==` يساوي (لا تخلطه بـ`=` للإسناد)\n- `!=` لا يساوي\n- `>` أكبر، `<` أصغر\n- `>=` أكبر أو يساوي، `<=` أصغر أو يساوي\n\nمثال: `age == 18` يسأل: هل العمر ١٨؟ النتيجة `True` أو `False`.',
          en: '- `==` equal (do not confuse it with `=` for assignment)\n- `!=` not equal\n- `>` greater, `<` less\n- `>=` greater or equal, `<=` less or equal\n\nExample: `age == 18` asks: is the age 18? The result is `True` or `False`.',
        },
      },
      {
        heading: { ar: 'if وelif وelse', en: 'if, elif and else' },
        body: {
          ar: '```python\nscore = 75\n\nif score >= 90:\n    print("ممتاز")\nelif score >= 70:\n    print("جيد")\nelse:\n    print("تحتاج مراجعة")\n```\n\n**الإزاحة ليست تزيينًا**: أربع مسافات تحدد أن السطر داخل الشرط. سطر بلا إزاحة يعني «خارج الشرط».\n\nبايثون يفحص الشروط بالترتيب ويتوقف عند أول شرط صحيح. لهذا نبدأ بالأضيق.',
          en: '```python\nscore = 75\n\nif score >= 90:\n    print("Excellent")\nelif score >= 70:\n    print("Good")\nelse:\n    print("Needs review")\n```\n\n**Indentation is not decoration**: four spaces mark a line as inside the condition. An unindented line is outside it.\n\nPython checks conditions in order and stops at the first true one, which is why we start with the narrowest.',
        },
      },
      {
        heading: { ar: 'and وor وnot', en: 'and, or and not' },
        body: {
          ar: '```python\nage = 20\nhas_id = True\n\nif age >= 18 and has_id:\n    print("يمكنه الدخول")\n\nif age < 13 or age > 65:\n    print("فئة خاصة")\n\nif not has_id:\n    print("أحضر الهوية")\n```\n\n- `and` يشترط تحقق الشرطين.\n- `or` يكفي تحقق أحدهما.\n- `not` يعكس.\n\nيمكن أيضًا كتابة قيم صحيحة/خطأ مباشرة: `if is_logged_in:` بدل `if is_logged_in == True:` — الثانية زائدة.',
          en: '```python\nage = 20\nhas_id = True\n\nif age >= 18 and has_id:\n    print("may enter")\n\nif age < 13 or age > 65:\n    print("special group")\n\nif not has_id:\n    print("bring your ID")\n```\n\n- `and` requires both.\n- `or` requires either.\n- `not` inverts.\n\nYou can also test booleans directly: `if is_logged_in:` instead of `if is_logged_in == True:`, which is redundant.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب برنامجًا يسأل عن العمر ويطبع «بالغ» أو «قاصر».',
        'أضف حالة ثالثة للمتقاعدين.',
        'أضف شرطًا يطلب الهوية إن كان العمر أكبر من 18.',
        'جرّب ثلاث قيم مختلفة وتأكد من النتيجة.',
      ],
      en: [
        'Write a program that asks for age and prints “adult” or “minor”.',
        'Add a third case for retirees.',
        'Add a condition requiring an ID when the age is over 18.',
        'Try three different values and check the result.',
      ],
    },
    example: {
      ar: '```python\npassword = input("كلمة المرور: ")\nif len(password) < 8:\n    print("قصيرة جدًا")\nelif password.lower() == "password":\n    print("كلمة شائعة، غيّرها")\nelse:\n    print("مقبولة مبدئيًا")\n```',
      en: '```python\npassword = input("Password: ")\nif len(password) < 8:\n    print("too short")\nelif password.lower() == "password":\n    print("common password, change it")\nelse:\n    print("accepted for now")\n```',
    },
    practice: {
      ar: 'اكتب برنامجًا يصنّف الدرجة: 90+ ممتاز، 70+ جيد، 50+ مقبول، غير ذلك راسب.',
      en: 'Write a program grading a score: 90+ excellent, 70+ good, 50+ pass, otherwise fail.',
      items: {
        ar: ['استخدمت if وelif وelse', 'جرّبت أربع قيم', 'تأكدت من الإزاحة'],
        en: ['I used if, elif and else', 'I tried four values', 'I checked my indentation'],
      },
    },
    quiz: [
      {
        id: 'py-03-q1',
        q: { ar: 'ما الفرق بين = و==؟', en: 'What is the difference between = and ==?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: '= للإسناد و== للمقارنة', en: '= assigns and == compares' },
          { ar: '= للمقارنة و== للإسناد', en: '= compares and == assigns' },
          { ar: 'كلاهما للطباعة', en: 'Both print' },
        ],
        answer: [1],
        explain: {
          ar: '`x = 5` يضع 5 في x. `x == 5` يسأل هل x يساوي 5 ويعيد True أو False.',
          en: '`x = 5` puts 5 in x. `x == 5` asks whether x equals 5 and returns True or False.',
        },
      },
      {
        id: 'py-03-q2',
        q: { ar: 'ماذا يطبع: if 5 > 3: print("أ") else: print("ب")؟', en: 'What prints: if 5 > 3: print("A") else: print("B")?' },
        options: [
          { ar: 'أ', en: 'A' },
          { ar: 'ب', en: 'B' },
          { ar: 'لا شيء', en: 'Nothing' },
          { ar: 'خطأ', en: 'An error' },
        ],
        answer: [0],
        explain: {
          ar: 'الشرط 5 > 3 صحيح، فيُنفَّذ فرع if ويُطبع «أ». فرع else يُتجاهل.',
          en: '5 > 3 is true, so the if branch runs and prints A. The else branch is skipped.',
        },
      },
      {
        id: 'py-03-q3',
        q: { ar: 'ماذا يحدث لو أزلت الإزاحة من سطر داخل if؟', en: 'What happens if you remove indentation from a line inside if?' },
        options: [
          { ar: 'لا شيء', en: 'Nothing' },
          { ar: 'السطر يصبح خارج الشرط أو يسبب IndentationError', en: 'The line moves outside the condition or raises IndentationError' },
          { ar: 'يتحول إلى تعليق', en: 'It becomes a comment' },
          { ar: 'يُطبع مرتين', en: 'It prints twice' },
        ],
        answer: [1],
        explain: {
          ar: 'الإزاحة في بايثون جزء من الصيغة: تحدد الكتل. إزالتها تغيّر المعنى أو تسبب خطأ.',
          en: 'Indentation in Python is syntax: it defines blocks. Removing it changes the meaning or raises an error.',
        },
      },
    ],
    summary: {
      ar: 'المقارنة بـ== والمنطق بـand/or/not. الشروط تُفحص بالترتيب، والإزاحة تحدد ما داخل الشرط.',
      en: 'Compare with ==, combine with and/or/not. Conditions are checked in order, and indentation defines what is inside them.',
    },
    sources: [PY_FLOW, PY_TUT],
    review: 'draft',
  },
  {
    id: 'py-04',
    pathId: 'python',
    moduleId: 'py-m4',
    order: 4,
    title: { ar: 'الحلقات: for وwhile', en: 'Loops: for and while' },
    description: {
      ar: 'تكرار العمل بلا تكرار الكود: for للمجموعات، while حتى يتحقق شرط، مع break وcontinue.',
      en: 'Repeat work without repeating code: for over collections, while until a condition holds, with break and continue.',
    },
    level: 'easy',
    minutes: 11,
    objectives: {
      ar: ['تكتب حلقة for على مدى', 'تستخدم while بشرط ينتهي', 'توقف الحلقة بـbreak وتتخطى تكرارًا بـcontinue'],
      en: ['Write a for loop over a range', 'Use while with a condition that ends', 'Stop a loop with break and skip an iteration with continue'],
    },
    sections: [
      {
        heading: { ar: 'حلقة for', en: 'The for loop' },
        body: {
          ar: '```python\nfor i in range(5):\n    print(i)\n```\n\nالمخرج: 0 1 2 3 4 — لأن `range(5)` تبدأ من صفر وتتوقف قبل 5.\n\n```python\nfruits = ["تفاح", "موز", "عنب"]\nfor fruit in fruits:\n    print(fruit)\n```\n\nتقرأ الحلقة: «لكل عنصر في القائمة، نفّذ ما يلي». لا تحتاج عدّادًا يدويًا.',
          en: '```python\nfor i in range(5):\n    print(i)\n```\n\nOutput: 0 1 2 3 4 — because `range(5)` starts at zero and stops before 5.\n\n```python\nfruits = ["apple", "banana", "grape"]\nfor fruit in fruits:\n    print(fruit)\n```\n\nRead the loop as: “for each item in the list, do this”. No manual counter needed.',
        },
      },
      {
        heading: { ar: 'حلقة while', en: 'The while loop' },
        body: {
          ar: '```python\ncount = 0\nwhile count < 3:\n    print("المحاولة", count + 1)\n    count += 1\n```\n\n`while` تكرّر ما دام الشرط صحيحًا. **خطر شائع**: نسيان تحديث المتغير يسبب حلقة لا نهائية. تأكد دائمًا أن شيئًا ما يتغيّر داخل الحلقة.\n\nاستخدم `while` عندما لا تعرف عدد التكرارات مقدمًا، مثل انتظار إدخال صحيح من المستخدم.',
          en: '```python\ncount = 0\nwhile count < 3:\n    print("attempt", count + 1)\n    count += 1\n```\n\n`while` repeats while the condition holds. **A common danger**: forgetting to update the variable causes an infinite loop. Always make sure something changes inside the loop.\n\nUse `while` when you do not know the number of repetitions in advance, such as waiting for valid user input.',
        },
      },
      {
        heading: { ar: 'break وcontinue', en: 'break and continue' },
        body: {
          ar: '```python\nfor n in range(1, 10):\n    if n == 4:\n        continue     # تخطَّ 4\n    if n == 7:\n        break        # أوقف الحلقة\n    print(n)\n```\n\nالمخرج: 1 2 3 5 6 — تخطّى 4 وتوقف عند 7.\n\n- `break` تخرج من الحلقة تمامًا.\n- `continue` تتخطى بقية هذا التكرار وتنتقل للتالي.',
          en: '```python\nfor n in range(1, 10):\n    if n == 4:\n        continue     # skip 4\n    if n == 7:\n        break        # stop the loop\n    print(n)\n```\n\nOutput: 1 2 3 5 6 — it skipped 4 and stopped at 7.\n\n- `break` leaves the loop entirely.\n- `continue` skips the rest of this iteration and moves to the next.',
        },
      },
    ],
    steps: {
      ar: [
        'اطبع الأرقام من 1 إلى 10 بحلقة for.',
        'اطبع جدول ضرب 7 بـrange.',
        'اكتب while يطلب رقمًا حتى يدخل المستخدم 0.',
        'أضف break عند إدخال رقم سالب.',
        'جرّب continue لتخطي الأرقام الزوجية.',
      ],
      en: [
        'Print the numbers 1 to 10 with a for loop.',
        'Print the 7 times table with range.',
        'Write a while that asks for a number until the user enters 0.',
        'Add a break for negative numbers.',
        'Try continue to skip even numbers.',
      ],
    },
    example: {
      ar: '```python\ntotal = 0\nfor i in range(1, 101):\n    total += i\nprint(f"مجموع 1 إلى 100 = {total}")\n```\n\nالمخرج المتوقع:\n\n```text\nمجموع 1 إلى 100 = 5050\n```',
      en: '```python\ntotal = 0\nfor i in range(1, 101):\n    total += i\nprint(f"sum 1 to 100 = {total}")\n```\n\nExpected output:\n\n```text\nsum 1 to 100 = 5050\n```',
    },
    practice: {
      ar: 'اطبع الأعداد الزوجية من 1 إلى 20 فقط باستخدام continue.',
      en: 'Print only the even numbers from 1 to 20 using continue.',
      items: {
        ar: ['كتبت حلقة for', 'استخدمت شرطًا داخل الحلقة', 'استخدمت continue أو break'],
        en: ['I wrote a for loop', 'I used a condition inside it', 'I used continue or break'],
      },
    },
    quiz: [
      {
        id: 'py-04-q1',
        q: { ar: 'ما مخرج range(3)؟', en: 'What does range(3) produce?' },
        options: [
          { ar: '1 2 3', en: '1 2 3' },
          { ar: '0 1 2', en: '0 1 2' },
          { ar: '0 1 2 3', en: '0 1 2 3' },
          { ar: '3', en: '3' },
        ],
        answer: [1],
        explain: {
          ar: 'range(n) تبدأ من 0 وتتوقف قبل n، فتعطي 0 و1 و2.',
          en: 'range(n) starts at 0 and stops before n, giving 0, 1 and 2.',
        },
      },
      {
        id: 'py-04-q2',
        q: { ar: 'ما خطر حلقة while بلا تحديث للمتغير؟', en: 'What is the danger of a while loop without updating its variable?' },
        options: [
          { ar: 'تنتهي بسرعة', en: 'It ends quickly' },
          { ar: 'تعمل إلى ما لا نهاية', en: 'It runs forever' },
          { ar: 'تطبع خطأ صيغة', en: 'It prints a syntax error' },
          { ar: 'تحذف الملف', en: 'It deletes the file' },
        ],
        answer: [1],
        explain: {
          ar: 'إن بقي الشرط صحيحًا دائمًا فلن تتوقف الحلقة. تأكد أن داخل الحلقة شيئًا يتغيّر.',
          en: 'If the condition stays true, the loop never stops. Make sure something changes inside the loop.',
        },
      },
      {
        id: 'py-04-q3',
        q: { ar: 'ما الفرق بين break وcontinue؟', en: 'The difference between break and continue?' },
        options: [
          { ar: 'لا فرق', en: 'None' },
          { ar: 'break تخرج من الحلقة وcontinue تتخطى تكرارًا واحدًا', en: 'break exits the loop; continue skips one iteration' },
          { ar: 'continue تخرج وbreak تتخطى', en: 'continue exits and break skips' },
          { ar: 'كلاهما يطبع', en: 'Both print' },
        ],
        answer: [1],
        explain: {
          ar: 'break توقف الحلقة كلها. continue تتخطى بقية هذا التكرار فقط وتكمل.',
          en: 'break stops the whole loop. continue skips only the rest of this iteration and carries on.',
        },
      },
    ],
    summary: {
      ar: 'for للمجموعات والمدى، وwhile حتى يتحقق شرط. break تخرج، وcontinue تتخطى. راقب متغير الحلقة لتفادي اللانهاية.',
      en: 'for walks collections and ranges, while runs until a condition fails. break exits, continue skips. Watch the loop variable to avoid infinity.',
    },
    sources: [PY_FLOW, PY_TUT],
    review: 'draft',
  },
  {
    id: 'py-05',
    pathId: 'python',
    moduleId: 'py-m5',
    order: 5,
    title: { ar: 'القوائم والقواميس والمجموعات', en: 'Lists, dictionaries and sets' },
    description: {
      ar: 'كيف تحفظ مجموعة قيم وتعدّلها: قوائم مرتّبة، قواميس بمفاتيح، ومجموعات بلا تكرار.',
      en: 'How to hold and edit a collection of values: ordered lists, keyed dictionaries, and sets without duplicates.',
    },
    level: 'intermediate',
    minutes: 12,
    objectives: {
      ar: ['تنشئ قائمة وتضيف وتحذف', 'تقرأ قيمة من قاموس بمفتاح', 'تعرف متى تستخدم set'],
      en: ['Create a list and add or remove items', 'Read a value from a dictionary by key', 'Know when to use a set'],
    },
    sections: [
      {
        heading: { ar: 'القائمة', en: 'The list' },
        body: {
          ar: '```python\nscores = [85, 92, 78]\nscores.append(90)        # إضافة في النهاية\nscores.remove(78)        # حذف قيمة\nprint(scores[0])         # أول عنصر\nprint(len(scores))       # العدد\nprint(scores[-1])        # الأخير\nprint(scores[1:3])       # شريحة\nscores.sort()            # ترتيب تصاعدي\n```\n\nالقائمة **مرتّبة** ويمكن تعديلها. الفهرسة تبدأ من صفر، والشرائح `[start:end]` تتوقف قبل end.',
          en: '```python\nscores = [85, 92, 78]\nscores.append(90)        # add at the end\nscores.remove(78)        # remove a value\nprint(scores[0])         # first item\nprint(len(scores))       # count\nprint(scores[-1])        # last\nprint(scores[1:3])       # a slice\nscores.sort()            # ascending order\n```\n\nA list is **ordered** and mutable. Indexing starts at zero, and slices `[start:end]` stop before end.',
        },
      },
      {
        heading: { ar: 'القاموس', en: 'The dictionary' },
        body: {
          ar: '```python\nstudent = {\n    "name": "Sara",\n    "age": 21,\n    "courses": ["Python", "HTML"]\n}\nprint(student["name"])            # Sara\nstudent["city"] = "Cairo"         # إضافة\nprint(student.get("phone", "غير موجود"))\n```\n\nالقاموس يخزّن **مفتاح ← قيمة**. استخدم `get` عندما لا تتأكد من وجود المفتاح، لتجنّب `KeyError`.\n\nمتى تستخدم أيهما؟ قائمة عندما يهم الترتيب أو التكرار، وقاموس عندما تبحث بقيمة مسماة.',
          en: '```python\nstudent = {\n    "name": "Sara",\n    "age": 21,\n    "courses": ["Python", "HTML"]\n}\nprint(student["name"])            # Sara\nstudent["city"] = "Cairo"         # add\nprint(student.get("phone", "not found"))\n```\n\nA dictionary stores **key → value**. Use `get` when you are unsure the key exists, to avoid a `KeyError`.\n\nWhich to use? A list when order or repetition matters, a dictionary when you look things up by name.',
        },
      },
      {
        heading: { ar: 'المجموعة', en: 'The set' },
        body: {
          ar: '```python\nseen = {"a", "b", "a"}\nprint(seen)          # {"a", "b"} — بلا تكرار\nseen.add("c")\nprint("a" in seen)   # True\n```\n\nالمجموعة تحفظ قيمًا **فريدة** بلا ترتيب. مفيدة لحذف التكرار: `list(set(items))`، ولاختبار العضوية السريع.\n\nوأخيرًا **tuple**: مثل القائمة لكنها غير قابلة للتعديل، تُستخدم لبيانات ثابتة مثل إحداثيات.',
          en: '```python\nseen = {"a", "b", "a"}\nprint(seen)          # {"a", "b"} — no duplicates\nseen.add("c")\nprint("a" in seen)   # True\n```\n\nA set holds **unique** values with no order. Useful for removing duplicates: `list(set(items))`, and for fast membership tests.\n\nFinally a **tuple**: like a list but immutable, used for fixed data such as coordinates.',
        },
      },
    ],
    steps: {
      ar: [
        'أنشئ قائمة بأسماء خمسة أشخاص.',
        'أضف اسمًا واحذف آخر، ثم رتّبها.',
        'أنشئ قاموسًا لشخص فيه الاسم والعمر والمدينة.',
        'اطبع قيمة بمفتاح، وأضف مفتاحًا جديدًا.',
        'أنشئ مجموعة من قائمة فيها تكرار ولاحظ النتيجة.',
      ],
      en: [
        'Create a list of five names.',
        'Add one, remove another, then sort it.',
        'Create a dictionary for a person with name, age and city.',
        'Print a value by key, then add a new key.',
        'Create a set from a list with duplicates and note the result.',
      ],
    },
    example: {
      ar: '```python\ncart = []\ncart.append({"item": "book", "price": 40})\ncart.append({"item": "pen", "price": 5})\n\ntotal = 0\nfor row in cart:\n    total += row["price"]\nprint(f"الإجمالي: {total}")\n```\n\nقائمة من قواميس هي طريقة تمثيل أي جدول بيانات تقريبًا.',
      en: '```python\ncart = []\ncart.append({"item": "book", "price": 40})\ncart.append({"item": "pen", "price": 5})\n\ntotal = 0\nfor row in cart:\n    total += row["price"]\nprint(f"Total: {total}")\n```\n\nA list of dictionaries is how you represent almost any table of data.',
    },
    practice: {
      ar: 'أنشئ قاموسًا لثلاثة طلاب، واطبع أعلى درجة باستخدام حلقة.',
      en: 'Create a dictionary for three students and print the highest score using a loop.',
      items: {
        ar: ['أنشأت قائمة وقاموسًا', 'استخدمت append وget', 'مررت على قاموس بحلقة'],
        en: ['I created a list and a dictionary', 'I used append and get', 'I looped over a dictionary'],
      },
    },
    quiz: [
      {
        id: 'py-05-q1',
        q: { ar: 'أي بنية تخزّن مفتاح ← قيمة؟', en: 'Which structure stores key → value?' },
        options: [
          { ar: 'list', en: 'list' },
          { ar: 'dict', en: 'dict' },
          { ar: 'set', en: 'set' },
          { ar: 'int', en: 'int' },
        ],
        answer: [1],
        explain: {
          ar: 'القاموس dict يربط مفتاحًا بقيمة. القائمة مرتّبة بالفهرس، والمجموعة بلا مفاتيح.',
          en: 'A dict maps a key to a value. A list is ordered by index, and a set has no keys.',
        },
      },
      {
        id: 'py-05-q2',
        q: { ar: 'ما مخرج len({"a":1,"b":2})؟', en: 'What is len({"a":1,"b":2})?' },
        options: [
          { ar: '1', en: '1' },
          { ar: '2', en: '2' },
          { ar: '3', en: '3' },
          { ar: 'خطأ', en: 'An error' },
        ],
        answer: [1],
        explain: {
          ar: 'len على قاموس تعيد عدد المفاتيح، وهنا مفتاحان.',
          en: 'len on a dict returns the number of keys, which is two here.',
        },
      },
      {
        id: 'py-05-q3',
        q: { ar: 'ما ميزة set الأساسية؟', en: 'What is the key feature of a set?' },
        options: [
          { ar: 'تحفظ الترتيب', en: 'It keeps order' },
          { ar: 'لا تسمح بالتكرار', en: 'It does not allow duplicates' },
          { ar: 'تقبل مفاتيح وقيمًا', en: 'It takes keys and values' },
          { ar: 'لا يمكن تعديلها', en: 'It is immutable' },
        ],
        answer: [1],
        explain: {
          ar: 'المجموعة تحفظ قيمًا فريدة فقط، وتُستخدم لإزالة التكرار واختبار العضوية.',
          en: 'A set keeps unique values only, used to remove duplicates and test membership.',
        },
      },
    ],
    summary: {
      ar: 'القائمة مرتّبة بالفهرس، والقاموس بمفاتيح، والمجموعة فريدة بلا ترتيب. اختر البنية حسب طريقة بحثك لا حسب عادتك.',
      en: 'A list is indexed and ordered, a dictionary is keyed, a set is unique and unordered. Choose by how you search, not by habit.',
    },
    sources: [PY_DATA, PY_TUT],
    review: 'draft',
  },
  {
    id: 'py-06',
    pathId: 'python',
    moduleId: 'py-m6',
    order: 6,
    title: { ar: 'الدوال والأخطاء والملفات', en: 'Functions, errors and files' },
    description: {
      ar: 'كيف تقسّم برنامجك إلى دوال صغيرة، تتعامل مع الأخطاء، وتقرأ ملفًا وتكتب فيه.',
      en: 'How to split a program into small functions, handle errors, and read from and write to a file.',
    },
    level: 'intermediate',
    minutes: 12,
    objectives: {
      ar: ['تعريف دالة بمعاملات وقيمة إرجاع', 'تفهم النطاق (scope)', 'تتعامل مع استثناء وتقرأ ملفًا'],
      en: ['Define a function with parameters and a return value', 'Understand scope', 'Handle an exception and read a file'],
    },
    sections: [
      {
        heading: { ar: 'الدوال', en: 'Functions' },
        body: {
          ar: '```python\ndef area(width, height):\n    """ترجع مساحة مستطيل."""\n    return width * height\n\nprint(area(3, 4))    # 12\n```\n\n- `def` تعرّف دالة.\n- `width, height` معاملات.\n- `return` تعيد الناتج إلى مكان الاستدعاء.\n\n**لماذا الدوال؟** تكتب المنطق مرة وتستخدمه كثيرًا، وتصبح الأخطاء أسهل في التتبع، ويصبح الكود قابلًا للقراءة. القاعدة العملية: إن كررت كودًا ثلاث مرات، اجعله دالة.',
          en: '```python\ndef area(width, height):\n    """Return the area of a rectangle."""\n    return width * height\n\nprint(area(3, 4))    # 12\n```\n\n- `def` defines a function.\n- `width, height` are parameters.\n- `return` sends the result back to the caller.\n\n**Why functions?** You write logic once and reuse it, bugs get easier to trace, and code becomes readable. Practical rule: if you repeat code three times, make it a function.',
        },
      },
      {
        heading: { ar: 'النطاق', en: 'Scope' },
        body: {
          ar: '```python\ncount = 0\n\ndef increment():\n    global count\n    count += 1\n```\n\nالمتغير المُعرَّف داخل دالة **محلي**: لا يُرى خارجها. والمتغير الخارجي يُقرأ من داخل الدالة، لكن تعديله يحتاج `global` (ويُفضّل تجنّبها).\n\nالأفضل: مرّر القيم كمعاملات وأعد النتائج بـ`return` بدل الاعتماد على متغيرات عامة.',
          en: '```python\ncount = 0\n\ndef increment():\n    global count\n    count += 1\n```\n\nA variable defined inside a function is **local**: invisible outside it. An outer variable can be read inside, but modifying it needs `global` (best avoided).\n\nBetter: pass values as parameters and return results with `return` instead of relying on globals.',
        },
      },
      {
        heading: { ar: 'الأخطاء والملفات', en: 'Errors and files' },
        body: {
          ar: '```python\ntry:\n    age = int(input("عمرك: "))\n    print(10 / age)\nexcept ValueError:\n    print("أدخل رقمًا صحيحًا")\nexcept ZeroDivisionError:\n    print("لا يمكن القسمة على صفر")\nfinally:\n    print("انتهى")\n```\n\n`try / except` يمنع البرنامج من الانهيار عند خطأ متوقع.\n\nالملفات:\n\n```python\nwith open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("سطر أول\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    print(f.read())\n```\n\n`with` يغلق الملف تلقائيًا حتى لو حدث خطأ. استخدم `encoding="utf-8"` دائمًا مع النصوص العربية.',
          en: '```python\ntry:\n    age = int(input("Your age: "))\n    print(10 / age)\nexcept ValueError:\n    print("Enter a whole number")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\nfinally:\n    print("done")\n```\n\n`try / except` stops the program from crashing on an expected error.\n\nFiles:\n\n```python\nwith open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("first line\\n")\n\nwith open("notes.txt", "r", encoding="utf-8") as f:\n    print(f.read())\n```\n\n`with` closes the file automatically even if an error happens. Always use `encoding="utf-8"` with non-English text.',
        },
      },
    ],
    steps: {
      ar: [
        'اكتب دالة تأخذ اسمًا وتعيد تحية.',
        'اكتب دالة تحسب متوسط قائمة أرقام.',
        'استدعِ الدالتين واطبع الناتج.',
        'غلّف تحويل إدخال في try/except.',
        'اكتب جملة في ملف ثم اقرأها.',
      ],
      en: [
        'Write a function that takes a name and returns a greeting.',
        'Write a function that averages a list of numbers.',
        'Call both and print the results.',
        'Wrap an input conversion in try/except.',
        'Write a line to a file, then read it back.',
      ],
    },
    example: {
      ar: '```python\ndef average(numbers):\n    if not numbers:\n        return 0\n    return sum(numbers) / len(numbers)\n\nscores = [85, 90, 78]\nprint(f"المتوسط: {average(scores):.1f}")\n```\n\n`: .1f` تعني «اعرض رقمًا واحدًا بعد الفاصلة». المخرج: المتوسط: 84.3',
      en: '```python\ndef average(numbers):\n    if not numbers:\n        return 0\n    return sum(numbers) / len(numbers)\n\nscores = [85, 90, 78]\nprint(f"Average: {average(scores):.1f}")\n```\n\n`:.1f` means “show one decimal place”. Output: Average: 84.3',
    },
    practice: {
      ar: 'اكتب دالة تتحقق من قوة كلمة مرور وتعيد نصيحة مناسبة.',
      en: 'Write a function that checks password strength and returns a suitable hint.',
      items: {
        ar: ['عرّفت دالة بـdef', 'استخدمت return', 'غلّفت خطأ محتملًا بـtry'],
        en: ['I defined a function with def', 'I used return', 'I wrapped a possible error in try'],
      },
    },
    quiz: [
      {
        id: 'py-06-q1',
        q: { ar: 'ما الذي تعيده الدالة بلا return؟', en: 'What does a function without return give back?' },
        options: [
          { ar: '0', en: '0' },
          { ar: 'None', en: 'None' },
          { ar: 'نصًا فارغًا', en: 'An empty string' },
          { ar: 'خطأ', en: 'An error' },
        ],
        answer: [1],
        explain: {
          ar: 'غياب return يعني أن الدالة تعيد None، وهو «لا شيء» في بايثون.',
          en: 'Without return, a function returns None, Python’s “nothing”.',
        },
      },
      {
        id: 'py-06-q2',
        q: { ar: 'ما فائدة with عند فتح ملف؟', en: 'Why use with when opening a file?' },
        options: [
          { ar: 'يغلق الملف تلقائيًا', en: 'It closes the file automatically' },
          { ar: 'يضغط الملف', en: 'It compresses the file' },
          { ar: 'يشفّر الملف', en: 'It encrypts the file' },
          { ar: 'يطبع الملف', en: 'It prints the file' },
        ],
        answer: [0],
        explain: {
          ar: 'with يضمن إغلاق الملف حتى لو حدث خطأ أثناء العمل عليه، فلا يبقى مقفلًا.',
          en: 'with guarantees the file is closed even if an error occurs, so it does not stay locked.',
        },
      },
      {
        id: 'py-06-q3',
        q: { ar: 'ما الذي يحدثه try/except؟', en: 'What does try/except do?' },
        options: [
          { ar: 'يمنع البرنامج من الانهيار عند خطأ متوقع', en: 'Stops the program crashing on an expected error' },
          { ar: 'يسرّع الكود', en: 'Speeds up the code' },
          { ar: 'يحذف الأخطاء نهائيًا', en: 'Removes errors permanently' },
          { ar: 'يطبع الملف', en: 'Prints the file' },
        ],
        answer: [0],
        explain: {
          ar: 'except يلتقط نوع الخطأ ويعطي بديلًا، بدل إنهاء البرنامج برسالة حمراء.',
          en: 'except catches the error type and gives an alternative, instead of ending the program with a red message.',
        },
      },
    ],
    summary: {
      ar: 'الدوال تقسّم البرنامج وتعيد قيمًا. النطاق يحدد أين يُرى المتغير. try/except للأخطاء المتوقعة، وwith للملفات.',
      en: 'Functions split a program and return values. Scope decides where a variable is visible. try/except for expected errors, with for files.',
    },
    sources: [PY_TUT, PY_FLOW],
    review: 'draft',
  },
]
