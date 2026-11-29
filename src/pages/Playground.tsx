import React, { useMemo, useRef, useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { Card, Badge, Button, Chip, SectionHeading, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { toast } from '../lib/toast'
import type { L10n } from '../lib/types'

type WebCode = { html: string; css: string; js: string }

const TEMPLATES: { id: string; title: L10n; code: WebCode }[] = [
  {
    id: 'blank',
    title: { ar: 'صفحة فارغة', en: 'Blank page' },
    code: {
      html: '<h1>مرحبًا!</h1>\n<p>جرّب تعديل هذا النص.</p>',
      css: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  color: #0f172a;\n}\n\nh1 {\n  color: #159a83;\n}',
      js: "console.log('جاهز')",
    },
  },
  {
    id: 'card',
    title: { ar: 'بطاقة شخصية', en: 'Profile card' },
    code: {
      html: '<div class="card">\n  <div class="avatar">ز</div>\n  <h2>زياد</h2>\n  <p>أتعلم البرمجة خطوة بخطوة.</p>\n  <button id="hi">قل مرحبًا</button>\n</div>',
      css: '.card {\n  max-width: 260px;\n  padding: 20px;\n  border-radius: 16px;\n  border: 1px solid #e2e8f0;\n  text-align: center;\n  font-family: system-ui, sans-serif;\n}\n.avatar {\n  width: 56px; height: 56px;\n  margin: 0 auto 12px;\n  border-radius: 50%;\n  background: #159a83; color: #fff;\n  display: grid; place-items: center;\n  font-size: 24px;\n}\nbutton {\n  padding: 8px 14px; border: 0; border-radius: 8px;\n  background: #159a83; color: #fff; cursor: pointer;\n}',
      js: "document.getElementById('hi').addEventListener('click', () => {\n  alert('مرحبًا! 👋')\n})",
    },
  },
  {
    id: 'list',
    title: { ar: 'قائمة مهام', en: 'To-do list' },
    code: {
      html: '<h2>مهام اليوم</h2>\n<ul id="list"></ul>\n<button id="add">أضف مهمة</button>',
      css: 'body { font-family: system-ui, sans-serif; padding: 20px; }\nli { margin: 6px 0; }\nbutton { padding: 6px 12px; border-radius: 8px; border: 0; background: #159a83; color: #fff; }',
      js: "const tasks = ['مراجعة الدرس', 'تمرين واحد']\nconst list = document.getElementById('list')\nfunction render() {\n  list.innerHTML = tasks.map((t) => `<li>${t}</li>`).join('')\n}\nrender()\ndocument.getElementById('add').addEventListener('click', () => {\n  tasks.push('مهمة ' + tasks.length)\n  render()\n})",
    },
  },
]

const WEB_EXERCISES: { id: string; title: L10n; task: L10n; hint: L10n; test: (c: WebCode) => boolean }[] = [
  {
    id: 'play-web-1',
    title: { ar: 'عنوان ووصف', en: 'Heading and paragraph' },
    task: { ar: 'اكتب عنصر h1 فيه اسمك، وعنصر p يصف ما تتعلمه.', en: 'Write an h1 with your name and a p describing what you are learning.' },
    hint: { ar: 'استخدم <h1>…</h1> و<p>…</p>.', en: 'Use <h1>…</h1> and <p>…</p>.' },
    test: (c) => /<h1[^>]*>\s*\S[\s\S]*?<\/h1>/i.test(c.html) && /<p[^>]*>\s*\S[\s\S]*?<\/p>/i.test(c.html),
  },
  {
    id: 'play-web-2',
    title: { ar: 'لون وخط', en: 'Color and font' },
    task: { ar: 'اجعل لون خلفية الصفحة فاتحًا وخط النص بحجم 18px على الأقل.', en: 'Give the page a light background color and text of at least 18px.' },
    hint: { ar: 'في CSS: body { background: …; font-size: 18px; }', en: 'In CSS: body { background: …; font-size: 18px; }' },
    test: (c) => /body\s*\{[^}]*background/i.test(c.css) && /font-size\s*:\s*(1[89]|[2-9]\d|\d{3,})px/i.test(c.css),
  },
  {
    id: 'play-web-3',
    title: { ar: 'زر يتفاعل', en: 'A button that reacts' },
    task: { ar: 'أضف زرًا، وعند الضغط عليه غيّر نص عنصر في الصفحة (بدون alert).', en: 'Add a button that changes the text of an element on click (no alert).' },
    hint: { ar: 'استخدم addEventListener("click", …) و textContent.', en: 'Use addEventListener("click", …) and textContent.' },
    test: (c) => /addEventListener\s*\(\s*['"]click['"]/i.test(c.js) && /(textContent|innerHTML|innerText)\s*=/.test(c.js) && /<button/i.test(c.html),
  },
  {
    id: 'play-web-4',
    title: { ar: 'تنسيق بمرونة', en: 'Flex layout' },
    task: { ar: 'استخدم display: flex مع gap أو justify-content لترتيب عنصرين جنبًا إلى جنب.', en: 'Use display: flex with gap or justify-content to place two elements side by side.' },
    hint: { ar: 'display: flex; gap: 12px;', en: 'display: flex; gap: 12px;' },
    test: (c) => /display\s*:\s*flex/i.test(c.css) && /(gap|justify-content|align-items)\s*:/i.test(c.css),
  },
]

type PyExercise = {
  id: string
  title: L10n
  task: L10n
  starter: string
  expected: string
  hint: L10n
  checks: { label: L10n; test: (code: string) => boolean }[]
}

const PY_EXERCISES: PyExercise[] = [
  {
    id: 'play-py-1',
    title: { ar: 'اطبع تحية', en: 'Print a greeting' },
    task: { ar: 'اطبع سطرين: اسمك، ثم جملة عن هدفك.', en: 'Print two lines: your name, then a sentence about your goal.' },
    starter: "# اكتب كودك هنا\n",
    expected: 'زياد\nأتعلم البرمجة كل يوم',
    hint: { ar: 'كل print تطبع سطرًا جديدًا.', en: 'Each print outputs a new line.' },
    checks: [
      { label: { ar: 'يستخدم print مرتين على الأقل', en: 'Uses print at least twice' }, test: (c) => (c.match(/print\s*\(/g) ?? []).length >= 2 },
      { label: { ar: 'لا يحتوي على أخطاء إملائية في print', en: 'No misspelled print' }, test: (c) => !/\b(prnt|pritn|printt)\b/.test(c) },
    ],
  },
  {
    id: 'play-py-2',
    title: { ar: 'متغير وحساب', en: 'Variables and math' },
    task: { ar: 'عرّف متغيرين للعرض والطول، ثم اطبع المساحة.', en: 'Define width and height variables, then print the area.' },
    starter: 'width = 5\nheight = 3\n# اطبع المساحة\n',
    expected: '15',
    hint: { ar: 'المساحة = width * height.', en: 'Area = width * height.' },
    checks: [
      { label: { ar: 'يعرّف متغير العرض', en: 'Defines a width variable' }, test: (c) => /^\s*width\s*=\s*\d+/m.test(c) },
      { label: { ar: 'يعرّف متغير الطول', en: 'Defines a height variable' }, test: (c) => /^\s*height\s*=\s*\d+/m.test(c) },
      { label: { ar: 'يضرب المتغيرين داخل print', en: 'Multiplies them inside print' }, test: (c) => /print\s*\(\s*width\s*\*\s*height\s*\)/.test(c) },
    ],
  },
  {
    id: 'play-py-3',
    title: { ar: 'شرط if', en: 'An if condition' },
    task: { ar: 'اكتب شرطًا يطبع «ناجح» إذا كانت الدرجة 50 أو أكثر، و«حاول مرة أخرى» غير ذلك.', en: 'Print “pass” when score is 50 or more, otherwise “try again”.' },
    starter: 'score = 72\n# اكتب الشرط\n',
    expected: 'ناجح',
    hint: { ar: 'if score >= 50: … else: … مع مسافة بادئة 4 مسافات.', en: 'if score >= 50: … else: … indented by 4 spaces.' },
    checks: [
      { label: { ar: 'يحتوي على if', en: 'Has an if' }, test: (c) => /^\s*if\s+.+:\s*$/m.test(c) },
      { label: { ar: 'يحتوي على else', en: 'Has an else' }, test: (c) => /^\s*else\s*:\s*$/m.test(c) },
      { label: { ar: 'يقارن بـ 50 أو أكثر', en: 'Compares with 50' }, test: (c) => /if\s+score\s*>=\s*50/.test(c) },
    ],
  },
  {
    id: 'play-py-4',
    title: { ar: 'حلقة for', en: 'A for loop' },
    task: { ar: 'استخدم for لطباعة الأرقام من 1 إلى 5.', en: 'Use a for loop to print the numbers 1 to 5.' },
    starter: '# استخدم range\n',
    expected: '1\n2\n3\n4\n5',
    hint: { ar: 'range(1, 6) يعطي 1 حتى 5.', en: 'range(1, 6) gives 1 through 5.' },
    checks: [
      { label: { ar: 'يستخدم for', en: 'Uses for' }, test: (c) => /^\s*for\s+\w+\s+in\s+.+:\s*$/m.test(c) },
      { label: { ar: 'يستخدم range', en: 'Uses range' }, test: (c) => /range\s*\(\s*1\s*,\s*6\s*\)/.test(c) },
      { label: { ar: 'يطبع داخل الحلقة بمسافة بادئة', en: 'Prints inside the loop' }, test: (c) => /^\s+print\s*\(/m.test(c) },
    ],
  },
]

function genericPythonIssues(code: string, lang: 'ar' | 'en') {
  const issues: string[] = []
  const lines = code.split('\n')
  lines.forEach((line, i) => {
    const stripped = line.trim()
    if (!stripped || stripped.startsWith('#')) return
    if (/\t/.test(line)) issues.push(lang === 'ar' ? `سطر ${i + 1}: استخدم مسافات بدل Tab.` : `Line ${i + 1}: use spaces, not tabs.`)
    if (/^(if|for|while|def|else|elif|try|except)\b.*[^:]\s*$/.test(stripped) && !stripped.endsWith(':'))
      issues.push(lang === 'ar' ? `سطر ${i + 1}: ينقصه ":" في نهاية السطر.` : `Line ${i + 1}: missing ":" at the end.`)
    if (/^(if|for|while|def|else|elif)\b.*:\s*$/.test(stripped)) {
      const next = lines[i + 1]
      if (next !== undefined && next.trim() !== '' && !/^\s{2,}/.test(next))
        issues.push(lang === 'ar' ? `سطر ${i + 2}: يجب أن يكون داخل الكتلة بمسافة بادئة.` : `Line ${i + 2}: should be indented inside the block.`)
    }
    const open = (stripped.match(/\(/g) ?? []).length
    const close = (stripped.match(/\)/g) ?? []).length
    if (open !== close) issues.push(lang === 'ar' ? `سطر ${i + 1}: أقواس غير متوازنة.` : `Line ${i + 1}: unbalanced parentheses.`)
    if (/print\s+[^(]/.test(stripped) && !/^\s*print\s*$/.test(stripped))
      issues.push(lang === 'ar' ? `سطر ${i + 1}: print في بايثون 3 يحتاج أقواسًا: print(...)` : `Line ${i + 1}: Python 3 print needs parentheses: print(...)`)
  })
  return Array.from(new Set(issues))
}

function Editor({
  label,
  value,
  onChange,
  rows = 12,
  lang,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
  lang: string
}) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-line bg-canvas px-2.5 py-1 dark:border-slate-700 dark:bg-slate-900/60">
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wide cp-muted">{label}</span>
        <span className="text-[10px] cp-muted">{value.split('\n').length} ln</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        dir="ltr"
        spellCheck={false}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault()
            const el = e.currentTarget
            const start = el.selectionStart
            const next = value.slice(0, start) + '  ' + value.slice(el.selectionEnd)
            onChange(next)
            requestAnimationFrame(() => el.setSelectionRange(start + 2, start + 2))
          }
        }}
        className="w-full resize-y rounded-b-lg border border-line bg-white p-2.5 font-mono text-[12px] leading-relaxed text-slate-800 outline-none focus:border-primary-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        style={{ direction: 'ltr', textAlign: 'left' }}
      />
    </div>
  )
}

export default function Playground() {
  const { t, L, lang } = useLang()
  const { api } = useStore()
  const [tab, setTab] = useState<'web' | 'python'>('web')
  const [code, setCode] = useState<WebCode>(TEMPLATES[1].code)
  const [doc, setDoc] = useState('')
  const [ran, setRan] = useState(false)
  const [pyCode, setPyCode] = useState(PY_EXERCISES[0].starter)
  const [pyEx, setPyEx] = useState(PY_EXERCISES[0].id)
  const [pyChecked, setPyChecked] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)

  const srcDoc = useMemo(
    () =>
      `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${code.css}</style></head><body>${code.html}<script>try{${code.js}}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style="color:#b91c1c;font:12px monospace;padding:8px">'+String(e)+'</pre>')}<\/script></body></html>`,
    [code]
  )

  const run = () => {
    setDoc(srcDoc)
    setRan(true)
    frameRef.current?.setAttribute('srcdoc', srcDoc)
  }

  const exercise = PY_EXERCISES.find((e) => e.id === pyEx) ?? PY_EXERCISES[0]
  const issues = genericPythonIssues(pyCode, lang)
  const checkResults = exercise.checks.map((c) => ({ label: c.label, ok: c.test(pyCode) }))
  const allChecks = checkResults.every((c) => c.ok)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight">{t('play.title')}</h1>
        <p className="mt-0.5 text-[13px] cp-muted">{t('play.sub')}</p>
      </div>

      <div className="flex gap-2">
        <Chip active={tab === 'web'} onClick={() => setTab('web')}>
          HTML · CSS · JS
        </Chip>
        <Chip active={tab === 'python'} onClick={() => setTab('python')}>
          {t('play.python')}
        </Chip>
      </div>

      {tab === 'web' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11.5px] font-bold cp-muted">{t('play.templates')}:</span>
            {TEMPLATES.map((tpl) => (
              <Chip key={tpl.id} active={code === tpl.code} onClick={() => { setCode(tpl.code); setDoc('') }}>
                {L(tpl.title)}
              </Chip>
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            <div className="space-y-2">
              <Editor label={t('play.html')} value={code.html} onChange={(v) => setCode({ ...code, html: v })} rows={7} lang={lang} />
              <Editor label={t('play.css')} value={code.css} onChange={(v) => setCode({ ...code, css: v })} rows={7} lang={lang} />
              <Editor label={t('play.js')} value={code.js} onChange={(v) => setCode({ ...code, js: v })} rows={6} lang={lang} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wide cp-muted">{t('play.output')}</span>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="ghost" icon="refresh" onClick={() => { setCode(TEMPLATES[1].code); setDoc(''); setRan(false) }}>
                    {t('common.reset')}
                  </Button>
                  <Button size="sm" icon="play" onClick={run}>
                    {t('play.runTitle')}
                  </Button>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-line bg-white dark:border-slate-700">
                {doc ? (
                  <iframe
                    ref={frameRef}
                    title={t('play.output')}
                    sandbox="allow-scripts"
                    srcDoc={doc}
                    className="h-[320px] w-full bg-white"
                  />
                ) : (
                  <div className="flex h-[320px] flex-col items-center justify-center gap-2 bg-canvas text-center dark:bg-slate-900/40">
                    <Icon name="play" className="h-7 w-7 text-primary-400" />
                    <p className="px-6 text-[12px] cp-muted">{t('play.runTitle')}</p>
                  </div>
                )}
              </div>
              <p className="rounded-lg bg-canvas p-2 text-[11px] leading-relaxed cp-muted dark:bg-slate-900/40">🔒 {t('play.sandboxNote')}</p>
            </div>
          </div>

          <SectionHeading title={t('play.exercises')} />
          <div className="grid gap-3 md:grid-cols-2">
            {WEB_EXERCISES.map((ex) => {
              const ok = ex.test(code)
              return (
                <Card key={ex.id} className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13.5px] font-bold">{L(ex.title)}</h3>
                    {ok && <Badge tone="success">{t('practice.done')}</Badge>}
                  </div>
                  <p className="mt-1 text-[12.5px] cp-muted">{L(ex.task)}</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <Button
                      size="sm"
                      variant={ok ? 'outline' : 'primary'}
                      icon="check"
                      onClick={() => {
                        if (ok) {
                          api.markPractice(ex.id)
                          toast(t('practice.correctAll'), 'xp')
                        } else toast(t('sim.notYet'), 'info')
                      }}
                    >
                      {t('practice.checkAnswers')}
                    </Button>
                    <span className="text-[11px] cp-muted">💡 {L(ex.hint)}</span>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11.5px] leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-100">
            ⚠️ {t('play.pythonNote')}
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {PY_EXERCISES.map((e) => (
              <Chip
                key={e.id}
                active={pyEx === e.id}
                onClick={() => {
                  setPyEx(e.id)
                  setPyCode(e.starter)
                  setPyChecked(false)
                  setShowSolution(false)
                }}
              >
                {L(e.title)}
              </Chip>
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            <div className="space-y-2">
              <Card className="p-3">
                <h3 className="text-[13px] font-bold">{L(exercise.title)}</h3>
                <p className="mt-1 text-[12.5px] cp-muted">{L(exercise.task)}</p>
              </Card>
              <Editor label={t('play.python')} value={pyCode} onChange={(v) => { setPyCode(v); setPyChecked(false) }} rows={12} lang={lang} />
              <div className="flex gap-2">
                <Button size="sm" icon="check" onClick={() => { setPyChecked(true); if (allChecks && !issues.length) { api.markPractice(exercise.id); toast(t('practice.correctAll'), 'xp') } }}>
                  {t('practice.checkAnswers')}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowSolution((v) => !v)} icon="code">
                  {t('common.showSolution')}
                </Button>
                <Button size="sm" variant="ghost" icon="refresh" onClick={() => { setPyCode(exercise.starter); setPyChecked(false) }}>
                  {t('common.reset')}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Icon name={allChecks && !issues.length ? 'check' : 'x'} className={cx('h-4 w-4', allChecks && !issues.length ? 'text-emerald-500' : 'text-amber-500')} />
                  <span className="text-[12.5px] font-bold">{allChecks && !issues.length ? t('play.structureOk') : t('play.structureNo')}</span>
                </div>
                <ul className="mt-2 space-y-1">
                  {checkResults.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[12px]">
                      <Icon name={c.ok ? 'check' : 'x'} className={cx('mt-0.5 h-3 w-3 shrink-0', c.ok ? 'text-emerald-500' : 'text-rose-400')} />
                      <span className={c.ok ? '' : 'cp-muted'}>{L(c.label)}</span>
                    </li>
                  ))}
                </ul>
                {pyChecked && issues.length > 0 && (
                  <ul className="mt-2 space-y-1 border-t border-line pt-2 dark:border-slate-700">
                    {issues.map((s, i) => (
                      <li key={i} className="text-[11.5px] text-amber-700 dark:text-amber-300">
                        • {s}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-[11px] cp-muted">💡 {L(exercise.hint)}</p>
              </Card>
              <Card className="p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide cp-muted">{t('play.expected')}</p>
                <pre className="mt-1.5 overflow-x-auto rounded-lg bg-slate-900 p-2.5 font-mono text-[11.5px] leading-relaxed text-slate-100" dir="ltr">
                  {exercise.expected}
                </pre>
              </Card>
              {showSolution && (
                <Card className="p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide cp-muted">{t('common.solution')}</p>
                  <pre className="mt-1.5 overflow-x-auto rounded-lg bg-slate-900 p-2.5 font-mono text-[11.5px] leading-relaxed text-slate-100" dir="ltr">
                    {SOLUTIONS[exercise.id]}
                  </pre>
                </Card>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const SOLUTIONS: Record<string, string> = {
  'play-py-1': "print('زياد')\nprint('أتعلم البرمجة كل يوم')",
  'play-py-2': 'width = 5\nheight = 3\nprint(width * height)',
  'play-py-3': "score = 72\nif score >= 50:\n    print('ناجح')\nelse:\n    print('حاول مرة أخرى')",
  'play-py-4': 'for i in range(1, 6):\n    print(i)',
}
