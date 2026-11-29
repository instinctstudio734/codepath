import React, { createContext, useContext } from 'react'
import type { Lang, L10n, Level } from './types'

/** [Arabic, English] */
const D: Record<string, [string, string]> = {
  'brand.name': ['CodePath', 'CodePath'],
  'brand.hub': ['مركز التعلّم', 'Learning Hub'],
  'brand.tagline': ['تعلّم البرمجة. أتقن حاسوبك.', 'Learn Coding. Master Your Computer.'],
  'brand.tagline2': ['رحلتك من مبتدئ إلى صانع.', 'Your Journey from Beginner to Creator.'],

  'nav.home': ['الرئيسية', 'Home'],
  'nav.explore': ['المسارات', 'Explore'],
  'nav.practice': ['التدريب', 'Practice'],
  'nav.playground': ['ملعب الأكواد', 'Playground'],
  'nav.simulator': ['محاكي الكمبيوتر', 'Simulator'],
  'nav.projects': ['المشاريع', 'Projects'],
  'nav.progress': ['تقدمي', 'Progress'],
  'nav.saved': ['المحفوظات', 'Saved'],
  'nav.achievements': ['الإنجازات', 'Achievements'],
  'nav.settings': ['الإعدادات', 'Settings'],
  'nav.about': ['عن CodePath', 'About'],
  'nav.more': ['المزيد', 'More'],
  'nav.search': ['بحث', 'Search'],
  'nav.menu': ['القائمة', 'Menu'],

  'common.start': ['ابدأ', 'Start'],
  'common.startLearning': ['ابدأ التعلّم', 'Start Learning'],
  'common.explorePaths': ['استكشف المسارات', 'Explore Paths'],
  'common.continue': ['أكمل', 'Continue'],
  'common.continueLearning': ['أكمل من حيث توقفت', 'Continue learning'],
  'common.next': ['التالي', 'Next'],
  'common.prev': ['السابق', 'Previous'],
  'common.back': ['رجوع', 'Back'],
  'common.save': ['حفظ', 'Save'],
  'common.saved': ['محفوظ', 'Saved'],
  'common.remove': ['إزالة', 'Remove'],
  'common.done': ['تم', 'Done'],
  'common.reset': ['إعادة تعيين', 'Reset'],
  'common.cancel': ['إلغاء', 'Cancel'],
  'common.confirm': ['تأكيد', 'Confirm'],
  'common.close': ['إغلاق', 'Close'],
  'common.all': ['الكل', 'All'],
  'common.minutes': ['دقيقة', 'min'],
  'common.minutesLong': ['دقائق', 'minutes'],
  'common.lessons': ['دروس', 'lessons'],
  'common.lesson': ['درس', 'Lesson'],
  'common.modules': ['وحدات', 'modules'],
  'common.module': ['وحدة', 'Module'],
  'common.paths': ['مسارات', 'paths'],
  'common.path': ['مسار', 'Path'],
  'common.quiz': ['اختبار', 'Quiz'],
  'common.quizzes': ['اختبارات', 'Quizzes'],
  'common.practice': ['تدريب', 'Practice'],
  'common.project': ['مشروع', 'Project'],
  'common.projects': ['مشاريع', 'Projects'],
  'common.completed': ['مكتمل', 'Completed'],
  'common.inProgress': ['قيد التقدم', 'In progress'],
  'common.notStarted': ['لم يبدأ', 'Not started'],
  'common.progress': ['التقدم', 'Progress'],
  'common.xp': ['نقطة خبرة', 'XP'],
  'common.level': ['المستوى', 'Level'],
  'common.search': ['بحث', 'Search'],
  'common.results': ['نتائج', 'results'],
  'common.noResults': ['لا توجد نتائج مطابقة. جرّب كلمة أخرى.', 'No matches. Try another word.'],
  'common.filters': ['تصفية', 'Filters'],
  'common.difficulty': ['الصعوبة', 'Difficulty'],
  'common.type': ['النوع', 'Type'],
  'common.viewAll': ['عرض الكل', 'View all'],
  'common.showMore': ['عرض المزيد', 'Show more'],
  'common.objectives': ['أهداف الدرس', 'Learning objectives'],
  'common.steps': ['خطوات عملية', 'Step by step'],
  'common.example': ['مثال عملي', 'Practical example'],
  'common.summary': ['الخلاصة', 'Summary'],
  'common.sources': ['المصادر', 'Sources'],
  'common.markComplete': ['أنهيت هذا الدرس', 'Mark lesson complete'],
  'common.markIncomplete': ['إلغاء الإكمال', 'Mark as not complete'],
  'common.saveLesson': ['حفظ الدرس', 'Save lesson'],
  'common.copyCode': ['نسخ الكود', 'Copy code'],
  'common.copied': ['تم النسخ', 'Copied'],
  'common.hint': ['تلميح', 'Hint'],
  'common.showSolution': ['اعرض الحل', 'Show solution'],
  'common.solution': ['الحل', 'Solution'],
  'common.tryAgain': ['حاول مرة أخرى', 'Try again'],
  'common.correct': ['إجابة صحيحة', 'Correct'],
  'common.incorrect': ['إجابة غير صحيحة', 'Not quite'],
  'common.score': ['النتيجة', 'Score'],
  'common.question': ['سؤال', 'Question'],
  'common.of': ['من', 'of'],
  'common.submit': ['تأكيد الإجابة', 'Submit answer'],
  'common.retry': ['إعادة المحاولة', 'Retry'],
  'common.skip': ['تخطي', 'Skip'],
  'common.finish': ['إنهاء', 'Finish'],
  'common.learnMore': ['اعرف المزيد', 'Learn more'],
  'common.locked': ['مغلق', 'Locked'],
  'common.earned': ['مُحقَّق', 'Earned'],
  'common.review': ['المراجعة', 'Review'],
  'common.preview': ['معاينة', 'Preview'],
  'common.run': ['تشغيل', 'Run'],
  'common.clear': ['مسح', 'Clear'],
  'common.restart': ['إعادة', 'Restart'],
  'common.check': ['تحقق', 'Check'],
  'common.yourAnswer': ['إجابتك', 'Your answer'],
  'common.explanation': ['التفسير', 'Explanation'],
  'common.new': ['جديد', 'New'],
  'common.optional': ['اختياري', 'Optional'],
  'common.min': ['دقيقة', 'min'],
  'common.day': ['يوم', 'day'],
  'common.days': ['أيام', 'days'],
  'common.week': ['هذا الأسبوع', 'This week'],
  'common.language': ['اللغة', 'Language'],
  'common.arabic': ['العربية', 'Arabic'],
  'common.english': ['الإنجليزية', 'English'],

  'level.beginner': ['مبتدئ تمامًا', 'Absolute beginner'],
  'level.easy': ['سهل', 'Easy'],
  'level.intermediate': ['متوسط', 'Intermediate'],

  'lvl.1': ['مستكشف جديد', 'New Explorer'],
  'lvl.2': ['متعلّم', 'Learner'],
  'lvl.3': ['بانٍ', 'Builder'],
  'lvl.4': ['مطوّر', 'Developer'],
  'lvl.5': ['صانع', 'Creator'],
  'lvl.6': ['مهندس', 'Engineer'],

  'welcome.eyebrow': ['منصة تعليمية تفاعلية', 'An interactive learning platform'],
  'welcome.title': ['ابدأ من الصفر، واخرج صانعًا.', 'Start from zero. Leave as a creator.'],
  'welcome.sub': [
    'CodePath تأخذك خطوة بخطوة من أول مرة تمسك فيها الحاسوب إلى أول برنامج تكتبه بنفسك. دروس قصيرة، تدريبات تفاعلية، ومحاكي كمبيوتر تتعلّم فيه من غير خوف من تخريب شيء.',
    'CodePath takes you step by step from the first time you touch a computer to the first program you write yourself. Short lessons, interactive practice, and a simulated computer you can learn on without fear of breaking anything.',
  ],
  'welcome.f1.title': ['٦ مسارات متدرجة', '6 learning paths'],
  'welcome.f1.desc': ['من أساسيات الحاسوب إلى بايثون وعلوم الحاسب.', 'From computer basics to Python and computer science.'],
  'welcome.f2.title': ['٣٠ درسًا ثنائي اللغة', '30 bilingual lessons'],
  'welcome.f2.desc': ['شرح عربي وإنجليزي كامل، مع أمثلة واختبارات.', 'Full Arabic and English content with examples and quizzes.'],
  'welcome.f3.title': ['تعلّم بالممارسة', 'Learn by doing'],
  'welcome.f3.desc': ['محاكي كمبيوتر، ملعب أكواد، ومشاريع حقيقية.', 'A computer simulator, a code playground, and real projects.'],
  'welcome.noAccount': ['لا حاجة لحساب. تقدمك محفوظ على جهازك.', 'No account needed. Your progress stays on your device.'],
  'welcome.langQuestion': ['بأي لغة تحب أن تتعلم؟', 'Which language would you like to learn in?'],

  'onb.title': ['لنضبط رحلتك', 'Let’s set up your path'],
  'onb.step': ['خطوة', 'Step'],
  'onb.interests': ['ما الذي يهمك؟', 'What interests you?'],
  'onb.interestsSub': ['اختر ما تحب أن تبدأ به. يمكنك تغييره لاحقًا.', 'Pick what you want to start with. You can change this later.'],
  'onb.level': ['ما مستواك الحالي؟', 'What is your current level?'],
  'onb.level.new': ['لم أستخدم حاسوبًا كثيرًا', 'I have barely used a computer'],
  'onb.level.some': ['أستخدم الحاسوب لكن لا أعرف البرمجة', 'I use a computer but do not know programming'],
  'onb.level.programmer': ['أعرف أساسيات البرمجة', 'I know programming basics'],
  'onb.goal': ['ما هدفك؟', 'What is your goal?'],
  'onb.goal.confidence': ['أن أستخدم الحاسوب بثقة', 'To use a computer confidently'],
  'onb.goal.job': ['مهارات للعمل أو الدراسة', 'Skills for work or study'],
  'onb.goal.build': ['أن أبني تطبيقات ومواقع', 'To build apps and websites'],
  'onb.goal.curious': ['أتعلم لمتعة المعرفة', 'To learn for the joy of it'],
  'onb.daily': ['كم دقيقة تريد أن تتعلم يوميًا؟', 'How many minutes a day?'],
  'onb.dailySub': ['هدف لطيف يذكّرك، وليس شيئًا يلومك. يمكنك إيقافه وقتما تشاء.', 'A gentle target that reminds you. It never scolds you, and you can turn it off any time.'],

  'home.greeting': ['أهلًا بك', 'Welcome'],
  'home.greetingSub': ['كل خطوة صغيرة اليوم تصنع فرقًا بعد شهر.', 'Small steps today make the difference in a month.'],
  'home.dailyGoal': ['هدف اليوم', 'Today’s goal'],
  'home.goalDone': ['أنهيت هدف اليوم', 'Daily goal reached'],
  'home.goalOff': ['لا يوجد هدف يومي', 'No daily goal set'],
  'home.setGoal': ['اضبط هدفًا', 'Set a goal'],
  'home.stats': ['نظرة سريعة', 'At a glance'],
  'home.lessonsDone': ['دروس مكتملة', 'Lessons completed'],
  'home.pathsStarted': ['مسارات بدأتها', 'Paths started'],
  'home.totalXp': ['إجمالي الخبرة', 'Total XP'],
  'home.projectsDone': ['مشاريع مكتملة', 'Projects completed'],
  'home.quizAvg': ['متوسط الاختبارات', 'Quiz average'],
  'home.weekly': ['نشاط الأسبوع', 'Weekly activity'],
  'home.weeklySub': ['الدروس التي أكملتها كل يوم.', 'Lessons you completed each day.'],
  'home.recommended': ['مقترح لك', 'Recommended for you'],
  'home.recommendedSub': ['دروس مبنية على ما أكملته.', 'Lessons based on what you have completed.'],
  'home.paths': ['مسارات التعلّم', 'Learning paths'],
  'home.quick': ['وصول سريع', 'Quick access'],
  'home.achievements': ['أحدث الإنجازات', 'Recent achievements'],
  'home.noAchievements': ['أكمل درسك الأول لتفتح أول إنجاز.', 'Complete your first lesson to unlock your first achievement.'],
  'home.emptyContinue': ['لم تبدأ درسًا بعد. ابدأ من مسار أساسيات الحاسوب.', 'You have not opened a lesson yet. Start with Computer Basics.'],

  'explore.title': ['مسارات التعلّم', 'Learning paths'],
  'explore.sub': ['ست رحلات مرتبة. ابدأ من مستواك وسِر بالترتيب.', 'Six ordered journeys. Start at your level and follow the sequence.'],
  'explore.searchPlaceholder': ['ابحث عن درس أو مسار…', 'Search a lesson or path…'],
  'explore.noPaths': ['لا مسارات مطابقة للتصفية الحالية.', 'No paths match this filter.'],

  'path.objectives': ['ماذا ستتعلم', 'What you will learn'],
  'path.modules': ['وحدات المسار', 'Path modules'],
  'path.startPath': ['ابدأ المسار', 'Start path'],
  'path.continuePath': ['أكمل المسار', 'Continue path'],
  'path.complete': ['أكملت هذا المسار', 'Path completed'],
  'path.certificate': ['شهادة إتمام', 'Completion summary'],
  'path.certificateBody': [
    'أتممت كل دروس هذا المسار. هذه شهادة إتمام داخلية من CodePath تعرض ما درسته، وليست شهادة معتمدة من جهة خارجية.',
    'You completed every lesson in this path. This is an in-app CodePath completion summary of what you studied. It is not an externally accredited certificate.',
  ],
  'path.lessonsCount': ['درسًا', 'lessons'],
  'path.estTime': ['الوقت التقديري', 'Estimated time'],
  'path.level': ['المستوى', 'Level'],

  'lesson.objectives': ['في نهاية الدرس ستكون قادرًا على', 'By the end of this lesson you will be able to'],
  'lesson.progress': ['درس', 'Lesson'],
  'lesson.quizTitle': ['تحقق من فهمك', 'Check your understanding'],
  'lesson.quizSub': ['أجب ثم اقرأ التفسير. لا مشكلة إن أخطأت، هذا هو التعلّم.', 'Answer, then read the explanation. Mistakes are part of learning.'],
  'lesson.reviewDraft': ['محتوى بانتظار المراجعة البشرية', 'Content awaiting human review'],
  'lesson.reviewDraftBody': [
    'هذا الدرس مكتوب ومُراجع من ناحية الروابط والمصادر، لكنه لم يراجعه مختص بشري بعد. اعتبره مسودة تعليمية مفيدة، وتحقّق من المصادر في الأسفل قبل الاعتماد عليه.',
    'This lesson was written and its links were checked, but no human subject expert has reviewed it yet. Treat it as a useful draft and check the sources below before relying on it.',
  ],
  'lesson.reviewVerified': ['محتوى مُراجع', 'Reviewed content'],
  'lesson.reviewedOn': ['آخر مراجعة', 'Last reviewed'],
  'lesson.nextLesson': ['الدرس التالي', 'Next lesson'],
  'lesson.prevLesson': ['الدرس السابق', 'Previous lesson'],
  'lesson.finishedPath': ['أنهيت آخر درس في هذا المسار 🎉', 'You finished the last lesson in this path 🎉'],
  'lesson.practiceTitle': ['تدريب سريع', 'Quick practice'],
  'lesson.xpEarned': ['+٢٠ نقطة عند إكمال الدرس', '+20 XP when you complete this lesson'],
  'lesson.alreadyDone': ['أنهيت هذا الدرس سابقًا', 'You already completed this lesson'],
  'lesson.completedToast': ['أحسنت! أضيفت ٢٠ نقطة خبرة.', 'Nice work! 20 XP added.'],
  'lesson.savedToast': ['حُفظ الدرس في المحفوظات.', 'Lesson saved.'],
  'lesson.removedToast': ['أُزيل من المحفوظات.', 'Removed from saved.'],

  'quiz.submit': ['تأكيد الإجابات', 'Submit answers'],
  'quiz.correctCount': ['إجابات صحيحة', 'correct'],
  'quiz.retry': ['أعد الاختبار', 'Retake quiz'],
  'quiz.done': ['أتممت هذا الاختبار', 'Quiz completed'],
  'quiz.firstTimeXp': ['+١٠ نقاط لأول إتمام', '+10 XP the first time'],
  'quiz.pickOne': ['اختر إجابة واحدة', 'Choose one answer'],
  'quiz.pickMany': ['اختر كل الإجابات الصحيحة', 'Choose all correct answers'],

  'practice.title': ['مركز التدريب', 'Practice center'],
  'practice.sub': ['تمارين قصيرة تغطي كل المسارات. اختر نوعًا وابدأ.', 'Short exercises across every path. Pick a format and start.'],
  'practice.categories': ['الفئات', 'Categories'],
  'practice.types': ['أنواع التمارين', 'Formats'],
  'practice.mcq': ['اختيار من متعدد', 'Multiple choice'],
  'practice.matching': ['توصيل', 'Matching'],
  'practice.blank': ['أكمل الفراغ', 'Fill in the blank'],
  'practice.order': ['رتّب الخطوات', 'Order the steps'],
  'practice.scenario': ['موقف واقعي', 'Scenario'],
  'practice.checkAnswers': ['تحقق', 'Check answers'],
  'practice.matched': ['تم التوصيل', 'Matched'],
  'practice.orderHint': ['اضغط على الخطوة لإضافتها بالترتيب.', 'Tap a step to add it in order.'],
  'practice.done': ['أتممت هذا التمرين', 'Exercise completed'],
  'practice.correctAll': ['كل الإجابات صحيحة!', 'All correct!'],

  'play.title': ['ملعب الأكواد', 'Coding playground'],
  'play.sub': ['اكتب، شغّل، وشاهد النتيجة فورًا. المعاينة معزولة عن التطبيق.', 'Write, run, and see the result instantly. The preview is sandboxed.'],
  'play.html': ['HTML', 'HTML'],
  'play.css': ['CSS', 'CSS'],
  'play.js': ['JavaScript', 'JavaScript'],
  'play.python': ['Python', 'Python'],
  'play.exercises': ['تمارين', 'Exercises'],
  'play.templates': ['قوالب', 'Templates'],
  'play.runTitle': ['شغّل الكود', 'Run code'],
  'play.output': ['النتيجة', 'Result'],
  'play.sandboxNote': ['المعاينة تعمل داخل إطار معزول (sandbox) بلا وصول لبيانات التطبيق.', 'The preview runs in a sandboxed frame with no access to app data.'],
  'play.pythonNote': [
    'بايثون لا يُنفَّذ داخل المتصفح في هذه النسخة. المحرر يفحص شكل الكود ويقارنه بالحل، ثم يعرض المخرجات المتوقعة مع شرحها. لا ندّعي أن الكود يعمل فعليًا.',
    'Python does not execute in the browser in this version. The editor checks your code structure against the expected solution, then shows the expected output with an explanation. We do not pretend the code actually runs.',
  ],
  'play.expected': ['المخرجات المتوقعة', 'Expected output'],
  'play.structureOk': ['البنية صحيحة', 'Structure looks right'],
  'play.structureNo': ['البنية ما زالت ناقصة', 'Structure still missing something'],
  'play.editor': ['المحرر', 'Editor'],

  'sim.title': ['محاكي الكمبيوتر', 'Computer simulator'],
  'sim.sub': [
    'سطح مكتب وهمي بالكامل داخل هذه الصفحة. لا يتحكم في حاسوبك الحقيقي، ولا يمكن أن يخرّب أي شيء.',
    'A fully simulated desktop inside this page. It does not control your real computer and cannot break anything.',
  ],
  'sim.challenges': ['التحديات', 'Challenges'],
  'sim.reset': ['إعادة ضبط المحاكي', 'Reset simulator'],
  'sim.challenge': ['تحدي', 'Challenge'],
  'sim.success': ['أحسنت! تم التحدي.', 'Well done! Challenge complete.'],
  'sim.notYet': ['ليس بعد. اقرأ التعليمات وجرّب مرة أخرى.', 'Not yet. Read the instructions and try again.'],
  'sim.hint': ['تلميح', 'Hint'],
  'sim.newFolder': ['مجلد جديد', 'New folder'],
  'sim.newFile': ['ملف نصي جديد', 'New text file'],
  'sim.rename': ['إعادة تسمية', 'Rename'],
  'sim.copy': ['نسخ', 'Copy'],
  'sim.paste': ['لصق', 'Paste'],
  'sim.delete': ['حذف', 'Delete'],
  'sim.restore': ['استعادة', 'Restore'],
  'sim.recycle': ['سلة المحذوفات', 'Recycle Bin'],
  'sim.settings': ['الإعدادات', 'Settings'],
  'sim.browser': ['المتصفح', 'Browser'],
  'sim.notes': ['ملاحظات', 'Notes'],
  'sim.startMenu': ['قائمة ابدأ', 'Start menu'],
  'sim.open': ['فتح', 'Open'],
  'sim.emptyFolder': ['هذا المجلد فارغ.', 'This folder is empty.'],
  'sim.files': ['الملفات', 'Files'],
  'sim.desktop': ['سطح المكتب', 'Desktop'],
  'sim.dragHint': ['اسحب الملف إلى مجلد لنقله.', 'Drag a file onto a folder to move it.'],

  'projects.title': ['المشاريع', 'Projects'],
  'projects.sub': ['ابنِ شيئًا حقيقيًا بعد كل مجموعة دروس.', 'Build something real after each group of lessons.'],
  'projects.requirements': ['المتطلبات', 'Requirements'],
  'projects.guidance': ['خطوات العمل', 'Step-by-step guidance'],
  'projects.checklist': ['قائمة الإنجاز', 'Completion checklist'],
  'projects.extensions': ['تحديات إضافية', 'Extension challenges'],
  'projects.starter': ['كود البداية', 'Starter code'],
  'projects.finish': ['أكملت المشروع', 'Mark project complete'],
  'projects.finished': ['مشروع مكتمل', 'Project completed'],
  'projects.xp': ['+٥٠ نقطة عند الإكمال', '+50 XP on completion'],
  'projects.openLesson': ['الدرس المرتبط', 'Related lesson'],
  'projects.buildIn': ['ابنِه في الملعب', 'Build it in the playground'],

  'ach.title': ['الإنجازات', 'Achievements'],
  'ach.sub': ['شارات بسيطة تحتفي بما أنجزته. لا عقوبات على الغياب.', 'Simple badges that celebrate what you did. Nothing is taken away for missing days.'],
  'ach.progress': ['تم فتح', 'unlocked'],
  'ach.lockedHint': ['أكمل المزيد لفتح هذه الشارة.', 'Keep going to unlock this badge.'],

  'progress.title': ['لوحة تقدمي', 'My progress'],
  'progress.sub': ['كل ما أكملته، في مكان واحد.', 'Everything you have completed, in one place.'],
  'progress.overall': ['التقدم الكلي', 'Overall progress'],
  'progress.byPath': ['التقدم حسب المسار', 'Progress by path'],
  'progress.quizScores': ['نتائج الاختبارات', 'Quiz results'],
  'progress.noQuizzes': ['لم تؤدِّ أي اختبار بعد.', 'No quizzes taken yet.'],
  'progress.activity': ['سجل النشاط', 'Activity log'],
  'progress.noActivity': ['لا نشاط مسجل بعد. ابدأ درسًا وسيظهر هنا.', 'No activity yet. Start a lesson and it will show here.'],
  'progress.recent': ['آخر الدروس', 'Recent lessons'],

  'saved.title': ['الدروس المحفوظة', 'Saved lessons'],
  'saved.sub': ['دروس حفظتها لتعود إليها.', 'Lessons you saved to come back to.'],
  'saved.empty': ['لا دروس محفوظة بعد. اضغط "حفظ الدرس" في أي درس.', 'Nothing saved yet. Tap “Save lesson” on any lesson.'],

  'search.title': ['البحث', 'Search'],
  'search.sub': ['ابحث في الدروس والمشاريع والتمارين.', 'Search lessons, projects, and practice.'],
  'search.placeholder': ['مثال: المجلدات، CSS، بايثون…', 'e.g. folders, CSS, Python…'],
  'search.allPaths': ['كل المسارات', 'All paths'],
  'search.allTypes': ['كل الأنواع', 'All types'],
  'search.suggestions': ['اقتراحات', 'Suggestions'],

  'settings.title': ['الإعدادات', 'Settings'],
  'settings.sub': ['خصّص التطبيق كما يناسبك.', 'Make the app work the way you like.'],
  'settings.appearance': ['المظهر', 'Appearance'],
  'settings.theme': ['المظهر', 'Theme'],
  'settings.light': ['فاتح', 'Light'],
  'settings.dark': ['داكن', 'Dark'],
  'settings.fontScale': ['حجم الخط', 'Text size'],
  'settings.reduceMotion': ['تقليل الحركة', 'Reduce motion'],
  'settings.sound': ['أصوات التطبيق', 'App sounds'],
  'settings.learning': ['التعلّم', 'Learning'],
  'settings.dailyGoal': ['هدف التعلّم اليومي', 'Daily learning goal'],
  'settings.goalOff': ['بلا هدف', 'No goal'],
  'settings.language': ['لغة التطبيق', 'App language'],
  'settings.data': ['بياناتك', 'Your data'],
  'settings.dataBody': [
    'تقدمك محفوظ في هذا المتصفح على جهازك فقط. لا يوجد حساب ولا مزامنة سحابية، ومسح بيانات المتصفح يمسح تقدمك.',
    'Your progress is stored in this browser on this device only. There is no account and no cloud sync, and clearing browser data erases your progress.',
  ],
  'settings.exportNote': ['لا نجمع بيانات شخصية ولا نرسلها لأي جهة.', 'We do not collect personal data or send it anywhere.'],
  'settings.resetProgress': ['مسح كل التقدم', 'Reset all progress'],
  'settings.resetConfirmTitle': ['هل تريد مسح كل تقدمك؟', 'Erase all your progress?'],
  'settings.resetConfirmBody': [
    'سيُحذف كل شيء: الدروس المكتملة، النقاط، الإنجازات، والمحفوظات. لا يمكن التراجع.',
    'Everything will be deleted: completed lessons, XP, achievements, and saved lessons. This cannot be undone.',
  ],
  'settings.resetDone': ['تم مسح التقدم.', 'Progress reset.'],
  'settings.resetType': ['اكتب "مسح" للتأكيد', 'Type “reset” to confirm'],

  'about.title': ['عن CodePath', 'About CodePath'],
  'about.missionTitle': ['المهمة', 'The mission'],
  'about.mission': [
    'CodePath مساحة تعليمية لمن لم يجد أحدًا يشرح له من البداية. نبدأ من معنى الملف والمجلد، وننتهي بكتابة برامج بايثون وصفحات ويب بنفسك. كل درس مبني على شرح واضح ثم تدريب ثم اختبار قصير.',
    'CodePath is a learning space for anyone who never had someone explain things from the start. We begin with what a file and a folder are, and end with you writing Python programs and web pages yourself. Every lesson follows clear explanation, then practice, then a short check.',
  ],
  'about.contentTitle': ['دقة المحتوى', 'Content accuracy'],
  'about.content': [
    'كل درس يعرض حالته بوضوح: "بانتظار المراجعة" أو "مُراجع". لا نسمّي محتوى مُراجعًا إلا بعد مراجعة بشرية حقيقية. المصادر مذكورة أسفل كل درس، والروابط مفحوصة، ولا نلفّق اقتباسات أو مراجع.',
    'Every lesson shows its status: “awaiting review” or “reviewed”. We never label content reviewed without a real human review. Sources are listed under each lesson and links are checked. We do not invent citations or references.',
  ],
  'about.privacyTitle': ['الخصوصية', 'Privacy'],
  'about.privacy': [
    'لا حسابات، لا تتبّع، لا إعلانات. تقدمك يبقى في متصفحك. التطبيق يعمل دون اتصال بعد أول زيارة.',
    'No accounts, no tracking, no ads. Your progress stays in your browser. The app works offline after the first visit.',
  ],
  'about.techTitle': ['بماذا بُني', 'How it is built'],
  'about.tech': [
    'React وTypeScript وTailwind CSS، مع تخزين محلي وservice worker للعمل دون اتصال.',
    'React, TypeScript and Tailwind CSS, with local storage and a service worker for offline use.',
  ],
  'about.version': ['الإصدار', 'Version'],

  'install.title': ['ثبّت CodePath', 'Install CodePath'],
  'install.body': ['أضف التطبيق إلى شاشتك الرئيسية ليفتح كتطبيق مستقل ويعمل دون اتصال.', 'Add the app to your home screen so it opens like an app and works offline.'],
  'install.button': ['تنزيل التطبيق', 'Install app'],
  'install.iosHint': ['على آيفون: اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".', 'On iPhone: tap Share, then “Add to Home Screen”.'],
  'install.later': ['لاحقًا', 'Later'],
  'install.done': ['التطبيق مثبّت', 'App installed'],

  'tier.bronze': ['برونزي', 'Bronze'],
  'tier.silver': ['فضي', 'Silver'],
  'tier.gold': ['ذهبي', 'Gold'],

  'toast.xp': ['+نقطة خبرة', 'XP earned'],
  'toast.achievement': ['إنجاز جديد', 'Achievement unlocked'],
  'toast.pathBonus': ['مكافأة إتمام مسار: ١٠٠ نقطة', 'Path completion bonus: 100 XP'],
}

const LangCtx = createContext<Lang>('ar')

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangCtx.Provider value={lang}>{children}</LangCtx.Provider>
}

export function useLang() {
  const lang = useContext(LangCtx)
  const t = (key: string) => {
    const entry = D[key]
    if (!entry) return key
    return lang === 'ar' ? entry[0] : entry[1]
  }
  const L = (value: L10n | undefined) => (value ? value[lang] : '')
  const A = (value: { ar: string[]; en: string[] } | undefined) => (value ? value[lang] : [])
  return { lang, t, L, A }
}

export function hoursLabel(h: number, lang: Lang) {
  if (lang === 'en') return h === 1 ? 'hour' : 'hours'
  if (h === 1) return 'ساعة'
  if (h === 2) return 'ساعتان'
  if (h >= 3 && h <= 10) return 'ساعات'
  return 'ساعة'
}

export const LEVELS = [0, 100, 250, 450, 700, 1000, 1400]
export function levelFor(xp: number) {
  let level = 1
  for (let i = 1; i < LEVELS.length; i++) if (xp >= LEVELS[i]) level = i + 1
  return Math.min(level, 6)
}
export function levelProgress(xp: number) {
  const level = levelFor(xp)
  const start = LEVELS[level - 1]
  const end = LEVELS[level] ?? start + 400
  return { level, start, end, pct: Math.max(0, Math.min(100, Math.round(((xp - start) / (end - start)) * 100))) }
}
export function levelNameKey(xp: number) {
  return 'lvl.' + levelFor(xp)
}

export function formatDate(ts: number, lang: Lang) {
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(ts))
  } catch {
    return new Date(ts).toISOString().slice(0, 10)
  }
}
export function weekdayShort(lang: Lang) {
  const base = new Date(2024, 0, 7) // Sunday
  const out: string[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(base.getTime() + i * 86400000)
    out.push(new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short' }).format(d))
  }
  return out
}
export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
