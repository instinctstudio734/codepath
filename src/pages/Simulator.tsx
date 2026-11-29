import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../lib/i18n'
import { useStore } from '../lib/store'
import { Card, Badge, Button, cx } from '../components/ui'
import { Icon } from '../components/Icon'
import { toast } from '../lib/toast'
import type { L10n } from '../lib/types'

type Node = { id: string; name: string; kind: 'folder' | 'file'; parent: string | null; content?: string }
type Nodes = Record<string, Node>

const ROOT = 'desktop'

function seed(): Nodes {
  const n: Nodes = {
    desktop: { id: 'desktop', name: 'Desktop', kind: 'folder', parent: null },
    documents: { id: 'documents', name: 'المستندات', kind: 'folder', parent: ROOT },
    pictures: { id: 'pictures', name: 'الصور', kind: 'folder', parent: ROOT },
    projects: { id: 'projects', name: 'المشاريع', kind: 'folder', parent: ROOT },
    'notes-txt': { id: 'notes-txt', name: 'ملاحظات.txt', kind: 'file', parent: ROOT, content: 'أول ملاحظة: أتعلم الحاسوب خطوة بخطوة.' },
    'photo-png': { id: 'photo-png', name: 'صورة.png', kind: 'file', parent: ROOT },
    'report-docx': { id: 'report-docx', name: 'تقرير.docx', kind: 'file', parent: ROOT },
    'homework-txt': { id: 'homework-txt', name: 'واجب.txt', kind: 'file', parent: 'documents', content: 'واجب: اكتب ثلاث فوائد للحاسوب.' },
    'wall-jpg': { id: 'wall-jpg', name: 'خلفية.jpg', kind: 'file', parent: 'pictures' },
  }
  return n
}

function kids(nodes: Nodes, parent: string) {
  return Object.values(nodes)
    .filter((n) => n.parent === parent)
    .sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name, 'ar') : a.kind === 'folder' ? -1 : 1))
}

function trail(nodes: Nodes, id: string): Node[] {
  const out: Node[] = []
  let cur: Node | undefined = nodes[id]
  while (cur) {
    out.unshift(cur)
    cur = cur.parent ? nodes[cur.parent] : undefined
  }
  return out
}

function fileIcon(n: Node) {
  if (n.kind === 'folder') return 'folder'
  if (/\.(png|jpg|jpeg|gif)$/i.test(n.name)) return 'grid'
  if (/\.(txt|md)$/i.test(n.name)) return 'doc'
  return 'file'
}

type Win = { id: number; kind: 'explorer' | 'settings' | 'browser' | 'notes' | 'bin'; folder: string; fileId?: string; min?: boolean }

type Flags = {
  createdFolder: boolean
  createdFile: boolean
  renamed: boolean
  copied: boolean
  moved: boolean
  deleted: boolean
  restored: boolean
  openedExplorer: boolean
  openedBrowser: boolean
  openedSettings: boolean
  openedStart: boolean
  visitedDocuments: boolean
}

const FLAG0: Flags = {
  createdFolder: false,
  createdFile: false,
  renamed: false,
  copied: false,
  moved: false,
  deleted: false,
  restored: false,
  openedExplorer: false,
  openedBrowser: false,
  openedSettings: false,
  openedStart: false,
  visitedDocuments: false,
}

const CHALLENGES: { id: string; title: L10n; task: L10n; hint: L10n; test: (f: Flags, n: Nodes, done: number) => boolean }[] = [
  {
    id: 'sim-1',
    title: { ar: 'مجلد جديد', en: 'A new folder' },
    task: { ar: 'أنشئ مجلدًا جديدًا على سطح المكتب.', en: 'Create a new folder on the desktop.' },
    hint: { ar: 'اضغط بزر الفأرة الأيمن على مساحة فارغة في سطح المكتب ثم «مجلد جديد».', en: 'Right-click an empty spot on the desktop, then “New folder”.' },
    test: (f) => f.createdFolder,
  },
  {
    id: 'sim-2',
    title: { ar: 'ملف نصي', en: 'A text file' },
    task: { ar: 'أنشئ ملفًا نصيًا جديدًا داخل مجلد المستندات.', en: 'Create a new text file inside the Documents folder.' },
    hint: { ar: 'افتح «المستندات» ثم من الشريط: «ملف نصي جديد».', en: 'Open Documents, then use “New text file” in the toolbar.' },
    test: (f) => f.createdFile,
  },
  {
    id: 'sim-3',
    title: { ar: 'إعادة تسمية', en: 'Rename' },
    task: { ar: 'أعد تسمية أي ملف أو مجلد إلى اسم من اختيارك.', en: 'Rename any file or folder to a name you choose.' },
    hint: { ar: 'زر الفأرة الأيمن على العنصر ثم «إعادة تسمية».', en: 'Right-click the item, then “Rename”.' },
    test: (f) => f.renamed,
  },
  {
    id: 'sim-4',
    title: { ar: 'نسخ ولصق', en: 'Copy and paste' },
    task: { ar: 'انسخ ملفًا ثم الصقه في مجلد آخر، مع بقاء الأصل.', en: 'Copy a file and paste it into another folder while the original stays.' },
    hint: { ar: 'زر أيمن → نسخ، ثم افتح المجلد الآخر → لصق.', en: 'Right-click → Copy, open the other folder → Paste.' },
    test: (f) => f.copied,
  },
  {
    id: 'sim-5',
    title: { ar: 'نقل بالسحب', en: 'Move by dragging' },
    task: { ar: 'اسحب ملفًا وأفلته فوق مجلد لنقله.', en: 'Drag a file onto a folder to move it.' },
    hint: { ar: 'اسحب أيقونة الملف إلى أيقونة المجلد وأفلتها.', en: 'Drag the file icon onto a folder icon and drop it.' },
    test: (f) => f.moved,
  },
  {
    id: 'sim-6',
    title: { ar: 'حذف واستعادة', en: 'Delete and restore' },
    task: { ar: 'احذف ملفًا، ثم استعده من سلة المحذوفات.', en: 'Delete a file, then restore it from the Recycle Bin.' },
    hint: { ar: 'زر أيمن → حذف، ثم افتح سلة المحذوفات واضغط «استعادة».', en: 'Right-click → Delete, open the Recycle Bin, press “Restore”.' },
    test: (f) => f.deleted && f.restored,
  },
  {
    id: 'sim-7',
    title: { ar: 'تصفح المجلدات', en: 'Browse folders' },
    task: { ar: 'افتح مجلد «المستندات» وارجع إلى سطح المكتب.', en: 'Open the Documents folder and go back to the desktop.' },
    hint: { ar: 'انقر مزدوجًا على مجلد، واستخدم السهم للرجوع.', en: 'Double-click a folder, use the up arrow to go back.' },
    test: (f) => f.visitedDocuments && f.openedExplorer,
  },
  {
    id: 'sim-8',
    title: { ar: 'برنامج آخر', en: 'Another app' },
    task: { ar: 'افتح المتصفح ثم الإعدادات من قائمة ابدأ.', en: 'Open the browser, then Settings from the Start menu.' },
    hint: { ar: 'زر «ابدأ» في الشريط السفلي.', en: 'The Start button on the bottom bar.' },
    test: (f) => f.openedBrowser && f.openedSettings,
  },
  {
    id: 'sim-9',
    title: { ar: 'امتداد الملف', en: 'File extensions' },
    task: { ar: 'أي امتداد يدل على ملف صورة؟', en: 'Which extension means an image file?' },
    hint: { ar: 'الامتداد هو الجزء بعد النقطة.', en: 'The extension is the part after the dot.' },
    test: (f) => f.openedStart,
  },
  {
    id: 'sim-10',
    title: { ar: 'خمسة تحديات', en: 'Five challenges' },
    task: { ar: 'أكمل خمسة تحديات على الأقل.', en: 'Complete at least five challenges.' },
    hint: { ar: 'ابدأ بالأسهل: مجلد جديد ثم إعادة تسمية.', en: 'Start easy: new folder, then rename.' },
    test: (_f, _n, done) => done >= 5,
  },
]

export default function Simulator() {
  const { t, L } = useLang()
  const { s, api } = useStore()
  const [nodes, setNodes] = useState<Nodes>(() => seed())
  const [bin, setBin] = useState<string[]>([])
  const [wins, setWins] = useState<Win[]>([])
  const [flags, setFlags] = useState<Flags>(FLAG0)
  const [clip, setClip] = useState<{ id: string; mode: 'copy' | 'cut' } | null>(null)
  const [menu, setMenu] = useState<{ x: number; y: number; target?: string; parent: string } | null>(null)
  const [dialog, setDialog] = useState<{ mode: 'rename' | 'newFolder' | 'newFile'; target?: string; parent: string; value: string } | null>(null)
  const [startOpen, setStartOpen] = useState(false)
  const [dragId, setDragId] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [quizPick, setQuizPick] = useState<number | null>(null)
  const [quizOk, setQuizOk] = useState(false)
  const seq = useRef(1)

  const doneCount = CHALLENGES.filter((c) => !!s.practiceDone[c.id]).length

  const flag = (k: keyof Flags) => setFlags((f) => (f[k] ? f : { ...f, [k]: true }))

  const openWin = (kind: Win['kind'], opts: { folder?: string; fileId?: string } = {}) => {
    const id = seq.current++
    setWins((w) => [...w, { id, kind, folder: opts.folder ?? ROOT, fileId: opts.fileId }])
    if (kind === 'explorer') flag('openedExplorer')
    if (kind === 'browser') flag('openedBrowser')
    if (kind === 'settings') flag('openedSettings')
  }

  const closeWin = (id: number) => setWins((w) => w.filter((x) => x.id !== id))

  const focusWin = (id: number) => setWins((w) => [...w.filter((x) => x.id !== id), ...w.filter((x) => x.id === id)])

  const uniqueName = (parent: string, base: string) => {
    const names = new Set(kids(nodes, parent).map((k) => k.name))
    if (!names.has(base)) return base
    let i = 2
    while (names.has(`${base} (${i})`)) i++
    return `${base} (${i})`
  }

  const createNode = (parent: string, kind: 'folder' | 'file', name: string) => {
    const id = `n${Date.now()}${Math.floor(Math.random() * 999)}`
    setNodes((n) => ({ ...n, [id]: { id, name: uniqueName(parent, name), kind, parent, content: kind === 'file' ? '' : undefined } }))
    if (kind === 'folder') flag('createdFolder')
    else if (parent === 'documents') flag('createdFile')
    setSelected(id)
    return id
  }

  const moveNode = (id: string, to: string) => {
    if (id === to) return
    const node = nodes[id]
    if (!node) return
    // prevent moving a folder into itself or a descendant
    let p: string | null = to
    while (p) {
      if (p === id) return
      p = nodes[p]?.parent ?? null
    }
    if (node.parent === to) return
    setNodes((n) => ({ ...n, [id]: { ...n[id], parent: to, name: uniqueName(to, n[id].name) } }))
    flag('moved')
    toast(t('sim.success'), 'info')
  }

  const deleteNode = (id: string) => {
    const node = nodes[id]
    if (!node || id === ROOT) return
    setNodes((n) => {
      const copy = { ...n }
      const remove = (x: string) => {
        Object.values(copy)
          .filter((c) => c.parent === x)
          .forEach((c) => remove(c.id))
        delete copy[x]
      }
      remove(id)
      return copy
    })
    setBin((b) => [...b, id])
    setFlags((f) => ({ ...f, deleted: true }))
    setSelected(null)
  }

  const restoreNode = (id: string) => {
    const target = nodes[id]
    if (!target) return
    setNodes((n) => ({ ...n, [id]: { ...n[id], parent: target.parent ?? ROOT } }))
    setBin((b) => b.filter((x) => x !== id))
    flag('restored')
  }

  const renameNode = (id: string, name: string) => {
    if (!name.trim()) return
    setNodes((n) => ({ ...n, [id]: { ...n[id], name: name.trim() } }))
    flag('renamed')
  }

  const paste = (parent: string) => {
    if (!clip) return
    const src = nodes[clip.id]
    if (!src) return
    if (clip.mode === 'cut') {
      moveNode(clip.id, parent)
      setClip(null)
      return
    }
    const id = `n${Date.now()}${Math.floor(Math.random() * 999)}`
    const base = src.name.replace(/(\.[^.]+)$/, '')
    const ext = src.name.match(/(\.[^.]+)$/)?.[1] ?? ''
    const name = uniqueName(parent, `${base} - نسخة${ext}`)
    setNodes((n) => ({ ...n, [id]: { ...src, id, parent, name } }))
    setFlags((f) => ({ ...f, copied: true }))
    toast(t('common.done'), 'info')
  }

  const submitDialog = () => {
    if (!dialog) return
    if (dialog.mode === 'rename' && dialog.target) renameNode(dialog.target, dialog.value)
    else if (dialog.mode === 'newFolder') createNode(dialog.parent, 'folder', dialog.value || 'مجلد جديد')
    else if (dialog.mode === 'newFile') createNode(dialog.parent, 'file', dialog.value || 'ملف جديد.txt')
    setDialog(null)
  }

  // challenge completion
  useEffect(() => {
    CHALLENGES.forEach((c) => {
      if (c.id === 'sim-9') return
      if (!s.practiceDone[c.id] && c.test(flags, nodes, doneCount)) {
        api.markPractice(c.id)
        toast(t('sim.success') + ' ' + L(c.title), 'xp')
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flags, nodes, doneCount])

  const submitQuiz = () => {
    if (quizPick === 1) {
      setQuizOk(true)
      flag('openedStart')
      if (!s.practiceDone['sim-9']) {
        api.markPractice('sim-9')
        toast(t('sim.success'), 'xp')
      }
    } else {
      setQuizOk(false)
      toast(t('sim.notYet'), 'info')
    }
  }

  const reset = () => {
    setNodes(seed())
    setBin([])
    setWins([])
    setClip(null)
    setFlags(FLAG0)
    setSelected(null)
    setStartOpen(false)
    setQuizPick(null)
    setQuizOk(false)
    toast(t('common.reset'), 'info')
  }

  const desktopKids = kids(nodes, ROOT)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight">{t('sim.title')}</h1>
          <p className="mt-0.5 max-w-xl text-[13px] cp-muted">{t('sim.sub')}</p>
        </div>
        <Button size="sm" variant="outline" icon="refresh" onClick={reset}>
          {t('sim.reset')}
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        {/* desktop */}
        <div>
          <div
            className="relative h-[420px] select-none overflow-hidden rounded-2xl border border-slate-300 bg-gradient-to-br from-sky-200 via-teal-100 to-emerald-100 shadow-inner dark:border-slate-600 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900"
            onContextMenu={(e) => {
              e.preventDefault()
              setMenu({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, parent: ROOT })
            }}
            onClick={() => {
              setMenu(null)
              setSelected(null)
              setStartOpen(false)
            }}
          >
            {/* desktop icons */}
            <div className="absolute inset-0 content-start p-3">
              <div className="grid grid-flow-col grid-rows-4 gap-1">
                {desktopKids.map((n) => (
                  <button
                    key={n.id}
                    draggable={n.kind === 'file'}
                    onDragStart={() => setDragId(n.id)}
                    onDragOver={(e) => n.kind === 'folder' && e.preventDefault()}
                    onDrop={(e) => {
                      e.stopPropagation()
                      if (n.kind === 'folder' && dragId) moveNode(dragId, n.id)
                      setDragId(null)
                    }}
                    onDoubleClick={() => {
                      if (n.kind === 'folder') {
                        openWin('explorer', { folder: n.id })
                        if (n.id === 'documents') flag('visitedDocuments')
                      } else openWin('notes', { fileId: n.id })
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(n.id)
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setSelected(n.id)
                      setMenu({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, target: n.id, parent: ROOT })
                    }}
                    className={cx(
                      'flex h-[68px] w-[74px] flex-col items-center justify-start gap-1 rounded-lg px-1 py-1.5 text-center',
                      selected === n.id ? 'bg-white/70 ring-1 ring-primary-400 dark:bg-white/15' : 'hover:bg-white/40 dark:hover:bg-white/10'
                    )}
                  >
                    <Icon name={fileIcon(n)} className={cx('h-7 w-7', n.kind === 'folder' ? 'text-amber-500' : 'text-sky-600 dark:text-sky-300')} />
                    <span className="line-clamp-2 w-full break-words text-[9.5px] font-semibold leading-tight text-slate-800 dark:text-slate-100" dir="auto">
                      {n.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* windows */}
            {wins.map((w, i) => (
              <div
                key={w.id}
                style={{ left: 16 + i * 18, top: 12 + i * 16, zIndex: 10 + i, width: 'min(360px, calc(100% - 32px))' }}
                className="absolute overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl dark:border-slate-600 dark:bg-slate-800"
                onClick={(e) => {
                  e.stopPropagation()
                  focusWin(w.id)
                }}
              >
                <div className="flex items-center justify-between gap-2 bg-slate-800 px-2.5 py-1.5 text-white">
                  <span className="truncate text-[11px] font-semibold">
                    {w.kind === 'explorer'
                      ? `${t('sim.files')} — ${nodes[w.folder]?.name ?? ''}`
                      : w.kind === 'settings'
                      ? t('sim.settings')
                      : w.kind === 'browser'
                      ? t('sim.browser')
                      : w.kind === 'bin'
                      ? t('sim.recycle')
                      : nodes[w.fileId ?? '']?.name ?? t('sim.notes')}
                  </span>
                  <button onClick={() => closeWin(w.id)} aria-label={t('common.close')} className="rounded p-0.5 hover:bg-white/20">
                    <Icon name="close" className="h-3 w-3" />
                  </button>
                </div>

                {w.kind === 'explorer' && (
                  <div>
                    <div className="flex items-center gap-1 border-b border-line bg-canvas px-2 py-1.5 dark:border-slate-700 dark:bg-slate-900/40">
                      <button
                        onClick={() => {
                          const cur = nodes[w.folder]
                          if (cur?.parent) setWins((ws) => ws.map((x) => (x.id === w.id ? { ...x, folder: cur.parent as string } : x)))
                        }}
                        aria-label={t('common.back')}
                        className="rounded p-1 hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Icon name="chevron" className="h-3.5 w-3.5 rotate-90 rtl:-rotate-90" />
                      </button>
                      <div className="flex min-w-0 flex-1 items-center gap-0.5 overflow-hidden text-[10px] cp-muted" dir="auto">
                        {trail(nodes, w.folder).map((n, k, arr) => (
                          <React.Fragment key={n.id}>
                            <button
                              onClick={() => {
                                if (n.id === 'documents') flag('visitedDocuments')
                                setWins((ws) => ws.map((x) => (x.id === w.id ? { ...x, folder: n.id } : x)))
                              }}
                              className="truncate hover:text-primary-600"
                            >
                              {n.name === 'Desktop' ? t('sim.desktop') : n.name}
                            </button>
                            {k < arr.length - 1 && <span className="opacity-50">›</span>}
                          </React.Fragment>
                        ))}
                      </div>
                      <button
                        onClick={() => setDialog({ mode: 'newFolder', parent: w.folder, value: '' })}
                        title={t('sim.newFolder')}
                        aria-label={t('sim.newFolder')}
                        className="rounded p-1 hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Icon name="folder" className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setDialog({ mode: 'newFile', parent: w.folder, value: '' })}
                        title={t('sim.newFile')}
                        aria-label={t('sim.newFile')}
                        className="rounded p-1 hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Icon name="doc" className="h-3.5 w-3.5" />
                      </button>
                      {clip && (
                        <button onClick={() => paste(w.folder)} title={t('sim.paste')} aria-label={t('sim.paste')} className="rounded p-1 hover:bg-black/5 dark:hover:bg-white/10">
                          <Icon name="copy" className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <div
                      className="min-h-[170px] p-2"
                      onContextMenu={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setMenu({ x: 8, y: 8, parent: w.folder })
                      }}
                    >
                      {kids(nodes, w.folder).length === 0 ? (
                        <p className="py-8 text-center text-[11.5px] cp-muted">{t('sim.emptyFolder')}</p>
                      ) : (
                        <div className="grid grid-cols-4 gap-1">
                          {kids(nodes, w.folder).map((n) => (
                            <button
                              key={n.id}
                              draggable={n.kind === 'file'}
                              onDragStart={() => setDragId(n.id)}
                              onDragOver={(e) => n.kind === 'folder' && e.preventDefault()}
                              onDrop={(e) => {
                                e.stopPropagation()
                                if (n.kind === 'folder' && dragId) moveNode(dragId, n.id)
                                setDragId(null)
                              }}
                              onDoubleClick={() => {
                                if (n.kind === 'folder') {
                                  if (n.id === 'documents') flag('visitedDocuments')
                                  setWins((ws) => ws.map((x) => (x.id === w.id ? { ...x, folder: n.id } : x)))
                                } else openWin('notes', { fileId: n.id })
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelected(n.id)
                              }}
                              onContextMenu={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setSelected(n.id)
                                setMenu({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, target: n.id, parent: w.folder })
                              }}
                              className={cx('flex flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-center', selected === n.id ? 'bg-primary-50 ring-1 ring-primary-300 dark:bg-primary-900/30' : 'hover:bg-black/5 dark:hover:bg-white/10')}
                            >
                              <Icon name={fileIcon(n)} className={cx('h-6 w-6', n.kind === 'folder' ? 'text-amber-500' : 'text-sky-600 dark:text-sky-300')} />
                              <span className="line-clamp-2 w-full break-words text-[9.5px] font-semibold leading-tight" dir="auto">
                                {n.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {w.kind === 'notes' && w.fileId && nodes[w.fileId] && (
                  <div className="p-2">
                    <textarea
                      value={nodes[w.fileId].content ?? ''}
                      onChange={(e) => setNodes((n) => ({ ...n, [w.fileId as string]: { ...n[w.fileId as string], content: e.target.value } }))}
                      rows={7}
                      dir="auto"
                      className="w-full resize-none rounded-lg border border-line p-2 text-[12px] outline-none focus:border-primary-400 dark:border-slate-600 dark:bg-slate-900"
                      aria-label={t('sim.notes')}
                    />
                    <p className="mt-1 text-[10px] cp-muted">{t('common.saved')} · {nodes[w.fileId].name}</p>
                  </div>
                )}

                {w.kind === 'settings' && (
                  <div className="space-y-2 p-3">
                    {[
                      { ar: 'الوضع الداكن', en: 'Dark mode' },
                      { ar: 'الأصوات', en: 'Sounds' },
                      { ar: 'التحديثات التلقائية', en: 'Auto updates' },
                    ].map((row, k) => (
                      <label key={k} className="flex items-center justify-between gap-2 text-[11.5px]">
                        <span>{L(row)}</span>
                        <input type="checkbox" defaultChecked={k === 2} className="h-3.5 w-3.5 accent-primary-600" />
                      </label>
                    ))}
                    <p className="border-t border-line pt-2 text-[10px] leading-relaxed cp-muted dark:border-slate-700">
                      {L({ ar: 'هذه إعدادات محاكاة للتعلم فقط، لا تغيّر جهازك الحقيقي.', en: 'These are simulated settings for practice only; they do not change your real device.' })}
                    </p>
                  </div>
                )}

                {w.kind === 'browser' && (
                  <div>
                    <div className="flex items-center gap-1 border-b border-line px-2 py-1.5 dark:border-slate-700">
                      <Icon name="lock" className="h-3 w-3 text-emerald-600" />
                      <span className="flex-1 truncate rounded-full bg-canvas px-2 py-0.5 font-mono text-[10px] cp-muted dark:bg-slate-900">codepath.local</span>
                    </div>
                    <div className="space-y-1.5 p-3">
                      <h3 className="text-[13px] font-extrabold">{t('brand.name')}</h3>
                      <p className="text-[11.5px] leading-relaxed cp-muted">
                        {L({ ar: 'هذه صفحة محاكاة داخل المتصفح الوهمي. العنوان لا يفتح الإنترنت الحقيقي.', en: 'This is a simulated page inside the fake browser. The address does not open the real internet.' })}
                      </p>
                      <div className="flex gap-1.5">
                        <Button size="sm" variant="soft" onClick={() => openWin('explorer', { folder: 'documents' })}>
                          {t('sim.files')}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => openWin('settings')}>
                          {t('sim.settings')}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {w.kind === 'bin' && (
                  <div className="p-2">
                    {bin.length === 0 ? (
                      <p className="py-6 text-center text-[11.5px] cp-muted">{t('sim.emptyFolder')}</p>
                    ) : (
                      <ul className="space-y-1">
                        {bin.map((id) => (
                          <li key={id} className="flex items-center gap-2 rounded-lg border border-line px-2 py-1.5 text-[11.5px] dark:border-slate-700">
                            <Icon name="trash" className="h-3.5 w-3.5 text-slate-400" />
                            <span className="min-w-0 flex-1 truncate">{nodes[id]?.name ?? id}</span>
                            <Button size="sm" variant="soft" onClick={() => restoreNode(id)}>
                              {t('sim.restore')}
                            </Button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* context menu */}
            {menu && (
              <div
                style={{ left: Math.min(menu.x, 220), top: Math.min(menu.y, 250), zIndex: 200 }}
                className="absolute w-[180px] overflow-hidden rounded-lg border border-slate-300 bg-white py-1 shadow-xl dark:border-slate-600 dark:bg-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                {menu.target ? (
                  <>
                    <MenuItem
                      label={t('sim.open')}
                      onClick={() => {
                        const n = nodes[menu.target as string]
                        if (n.kind === 'folder') openWin('explorer', { folder: n.id })
                        else openWin('notes', { fileId: n.id })
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.rename')}
                      onClick={() => {
                        setDialog({ mode: 'rename', target: menu.target, parent: menu.parent, value: nodes[menu.target as string]?.name ?? '' })
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.copy')}
                      onClick={() => {
                        setClip({ id: menu.target as string, mode: 'copy' })
                        toast(t('common.copied'), 'info')
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.paste')}
                      disabled={!clip}
                      onClick={() => {
                        paste(menu.parent)
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.delete')}
                      danger
                      onClick={() => {
                        deleteNode(menu.target as string)
                        setMenu(null)
                      }}
                    />
                  </>
                ) : (
                  <>
                    <MenuItem
                      label={t('sim.newFolder')}
                      onClick={() => {
                        setDialog({ mode: 'newFolder', parent: menu.parent, value: '' })
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.newFile')}
                      onClick={() => {
                        setDialog({ mode: 'newFile', parent: menu.parent, value: '' })
                        setMenu(null)
                      }}
                    />
                    <MenuItem
                      label={t('sim.paste')}
                      disabled={!clip}
                      onClick={() => {
                        paste(menu.parent)
                        setMenu(null)
                      }}
                    />
                  </>
                )}
              </div>
            )}

            {/* start menu */}
            {startOpen && (
              <div
                style={{ zIndex: 210 }}
                className="absolute bottom-11 start-2 w-[210px] overflow-hidden rounded-xl border border-slate-300 bg-white/95 p-1.5 shadow-2xl backdrop-blur dark:border-slate-600 dark:bg-slate-800/95"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="px-2 py-1 text-[9.5px] font-bold uppercase tracking-wide cp-muted">{t('sim.startMenu')}</p>
                {[
                  { kind: 'explorer' as const, label: t('sim.files'), icon: 'folder' },
                  { kind: 'browser' as const, label: t('sim.browser'), icon: 'globe' },
                  { kind: 'settings' as const, label: t('sim.settings'), icon: 'settings' },
                  { kind: 'notes' as const, label: t('sim.notes'), icon: 'doc' },
                  { kind: 'bin' as const, label: t('sim.recycle'), icon: 'trash' },
                ].map((app) => (
                  <button
                    key={app.kind}
                    onClick={() => {
                      if (app.kind === 'notes') openWin('notes', { fileId: 'notes-txt' })
                      else openWin(app.kind)
                      setStartOpen(false)
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold hover:bg-primary-50 dark:hover:bg-primary-900/30"
                  >
                    <Icon name={app.icon} className="h-4 w-4 text-primary-600 dark:text-primary-300" />
                    {app.label}
                  </button>
                ))}
              </div>
            )}

            {/* taskbar */}
            <div
              style={{ zIndex: 220 }}
              className="absolute inset-x-0 bottom-0 flex h-10 items-center gap-1.5 border-t border-slate-300/70 bg-white/80 px-2 backdrop-blur dark:border-slate-600 dark:bg-slate-900/80"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  setStartOpen((v) => !v)
                  flag('openedStart')
                }}
                aria-label={t('sim.startMenu')}
                className={cx('flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-extrabold text-primary-700 dark:text-primary-200', startOpen ? 'bg-primary-100 dark:bg-primary-900/50' : 'hover:bg-black/5 dark:hover:bg-white/10')}
              >
                <Icon name="grid" className="h-4 w-4" />
                {t('common.start')}
              </button>
              <button onClick={() => openWin('explorer', { folder: ROOT })} aria-label={t('sim.files')} className="rounded-lg p-1.5 hover:bg-black/5 dark:hover:bg-white/10">
                <Icon name="folder" className="h-4 w-4 text-amber-500" />
              </button>
              <button onClick={() => openWin('browser')} aria-label={t('sim.browser')} className="rounded-lg p-1.5 hover:bg-black/5 dark:hover:bg-white/10">
                <Icon name="globe" className="h-4 w-4 text-sky-600 dark:text-sky-300" />
              </button>
              <button onClick={() => openWin('bin')} aria-label={t('sim.recycle')} className="relative rounded-lg p-1.5 hover:bg-black/5 dark:hover:bg-white/10">
                <Icon name="trash" className="h-4 w-4 text-slate-500 dark:text-slate-300" />
                {bin.length > 0 && <span className="absolute -top-0.5 end-0 h-2 w-2 rounded-full bg-rose-500" />}
              </button>
              <div className="ms-auto flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-200">
                <Icon name="clock" className="h-3 w-3" />
                9:41
              </div>
            </div>
          </div>

          <p className="mt-2 text-[11px] cp-muted">🖱️ {t('sim.dragHint')} · {L({ ar: 'انقر بزر الفأرة الأيمن على أي عنصر لقائمة الخيارات.', en: 'Right-click any item for its menu.' })}</p>
        </div>

        {/* challenges */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold">{t('sim.challenges')}</h2>
            <Badge tone={doneCount === CHALLENGES.length ? 'success' : 'neutral'}>
              {doneCount} / {CHALLENGES.length}
            </Badge>
          </div>
          <div className="max-h-[430px] space-y-2 overflow-y-auto pe-1">
            {CHALLENGES.map((c, i) => {
              const done = !!s.practiceDone[c.id]
              const isQuiz = c.id === 'sim-9'
              return (
                <Card key={c.id} className={cx('p-3', done && 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-900/10')}>
                  <div className="flex items-start gap-2">
                    <span className={cx('mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold', done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-200')}>
                      {done ? <Icon name="check" className="h-3 w-3" /> : i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-bold">{L(c.title)}</p>
                      <p className="mt-0.5 text-[11.5px] cp-muted">{L(c.task)}</p>
                      {isQuiz && (
                        <div className="mt-2 grid grid-cols-2 gap-1.5">
                          {['.jpg', '.txt', '.exe', '.docx'].map((ext, k) => (
                            <button
                              key={ext}
                              onClick={() => setQuizPick(k)}
                              className={cx(
                                'rounded-lg border px-2 py-1 font-mono text-[11px]',
                                quizPick === k ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' : 'border-line dark:border-slate-700'
                              )}
                            >
                              {ext}
                            </button>
                          ))}
                          <Button size="sm" className="col-span-2" onClick={submitQuiz} icon="check">
                            {t('practice.checkAnswers')}
                          </Button>
                          {quizOk && <p className="col-span-2 text-[11px] font-semibold text-emerald-600">{t('common.correct')}</p>}
                        </div>
                      )}
                      {!done && !isQuiz && <p className="mt-1 text-[10.5px] cp-muted">💡 {L(c.hint)}</p>}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      {/* dialog */}
      {dialog && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setDialog(null)}>
          <div className="w-full max-w-xs rounded-2xl bg-white p-4 shadow-2xl dark:bg-slate-800" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[13.5px] font-bold">
              {dialog.mode === 'rename' ? t('sim.rename') : dialog.mode === 'newFolder' ? t('sim.newFolder') : t('sim.newFile')}
            </h3>
            <input
              autoFocus
              value={dialog.value}
              onChange={(e) => setDialog({ ...dialog, value: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitDialog()
                if (e.key === 'Escape') setDialog(null)
              }}
              placeholder={dialog.mode === 'newFolder' ? 'مجلد جديد' : dialog.mode === 'newFile' ? 'ملف جديد.txt' : ''}
              dir="auto"
              className="mt-2 w-full rounded-lg border border-line px-3 py-2 text-[13px] outline-none focus:border-primary-400 dark:border-slate-600 dark:bg-slate-900"
            />
            <div className="mt-3 flex justify-end gap-2">
              <Button size="sm" variant="ghost" onClick={() => setDialog(null)}>
                {t('common.cancel')}
              </Button>
              <Button size="sm" onClick={submitDialog} icon="check">
                {t('common.confirm')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MenuItem({ label, onClick, disabled, danger }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cx(
        'block w-full px-3 py-1.5 text-start text-[11.5px] font-medium disabled:opacity-40',
        danger ? 'text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20' : 'hover:bg-primary-50 dark:hover:bg-primary-900/30'
      )}
    >
      {label}
    </button>
  )
}
