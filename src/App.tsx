import { useEffect, useMemo, useState } from 'react'
import { CheckCircle, Clock, Globe, GraduationCap, MagnifyingGlass, PlayCircle, Star, User } from '@phosphor-icons/react'
import { t, type Lang } from './i18n'
import { categories, courses as seedCourses, instructors, type Course, type Level } from './data'

const KEY = 'skillpath-lang'
const STORE = 'skillpath-enroll-v1'
const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced']
interface Enrollment { courseId: string; done: string[] }

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'))
  const [tab, setTab] = useState<'browse' | 'learning' | 'instructors'>('browse')
  const [enroll, setEnroll] = useState<Enrollment[]>(() => { try { const r = localStorage.getItem(STORE); return r ? JSON.parse(r) as Enrollment[] : [] } catch { return [] } })
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [level, setLevel] = useState<'all' | Level>('all')
  const [selected, setSelected] = useState<Course | null>(null)
  const [selectedInst, setSelectedInst] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(KEY, lang) }, [lang])
  useEffect(() => { localStorage.setItem(STORE, JSON.stringify(enroll)) }, [enroll])
  const tr = (k: string) => t(lang, k)
  const instOf = (id: string) => instructors.find(i => i.id === id)!
  const isEnrolled = (id: string) => enroll.some(e => e.courseId === id)
  const filtered = useMemo(() => seedCourses.filter(c => (cat === 'all' || c.category === cat) && (level === 'all' || c.level === level) && (q.trim() === '' || (c.title + instOf(c.instructorId).name).toLowerCase().includes(q.toLowerCase()))), [q, cat, level])
  const enrollIn = (c: Course) => { if (!isEnrolled(c.id)) setEnroll([...enroll, { courseId: c.id, done: [] }]); setNotice(tr('enrolled')) }
  const toggleLesson = (courseId: string, lesson: string) => setEnroll(es => es.map(e => e.courseId === courseId ? { ...e, done: e.done.includes(lesson) ? e.done.filter(l => l !== lesson) : [...e.done, lesson] } : e))
  const progress = (c: Course) => { const e = enroll.find(x => x.courseId === c.id); return e ? Math.round(e.done.length / c.lessons.length * 100) : 0 }
  const courseCard = (c: Course) => {
    const inst = instOf(c.instructorId)
    return (
      <article key={c.id} className="flex h-full flex-col rounded-2xl border border-[#e3e3e3] p-4">
        <div className="flex justify-between gap-2"><span className="caption-4 rounded-full bg-[#FFF1F2] px-3 py-1 text-[#BE123C]">{c.category} · {tr(c.level)}</span><span className="caption-5 text-[#777]">{c.duration}</span></div>
        <h3 className="title-2 mt-3 font-semibold">{c.title}</h3>
        <p className="body-6 mt-1 text-[#555]">{tr('instructor')}: {inst.name}</p>
        <p className="body-6 mt-2 line-clamp-2 text-[#555]">{c.description}</p>
        <p className="body-5 mt-3 flex items-center gap-1"><Star size={16} weight="fill" className="text-[#BE123C]" />{c.rating} · {c.students.toLocaleString()} {tr('students')} · {c.lessons.length} {tr('lessons')}</p>
        <p className="heading-6 mt-3">${c.price}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => { setSelected(c); setSelectedInst(null) }} className="button-sm motion-hover flex-1 rounded-xl border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]">{tr('viewCourse')}</button>
          {isEnrolled(c.id) ? <button onClick={() => setTab('learning')} className="button-sm motion-hover flex-1 rounded-xl bg-[#181818] px-3 py-2 text-white active:scale-[0.98]">{tr('continue')}</button>
          : <button onClick={() => enrollIn(c)} className="button-sm motion-hover flex-1 rounded-xl bg-[#BE123C] px-3 py-2 text-white active:scale-[0.98]">{tr('enroll')}</button>}
        </div>
      </article>
    )
  }
  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2 focus:bg-white">Skip</a>
      <header className="sticky top-4 z-20 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between gap-4 rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
          <span className="title-1 flex items-center gap-2 font-semibold"><GraduationCap size={24} className="text-[#BE123C]" />{tr('appName')}</span>
          <div className="hidden items-center gap-2 md:flex">
            {([['browse', tr('browse')], ['learning', `${tr('myLearning')} (${enroll.length})`], ['instructors', tr('instructor')]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className={`button-sm motion-hover rounded-full px-4 py-2 active:scale-[0.98] ${tab === id ? 'bg-[#181818] text-white' : 'text-[#555] hover:bg-[#f5f5f5]'}`}>{label}</button>)}
          </div>
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm motion-hover flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]"><Globe size={16} />{tr('langSwitch')}</button>
        </nav>
        <div className="mt-4 flex gap-2 overflow-x-auto md:hidden">
          {([['browse', tr('browse')], ['learning', tr('myLearning')], ['instructors', tr('instructor')]] as const).map(([id, label]) => <button key={id} onClick={() => setTab(id)} className={`button-sm shrink-0 rounded-full px-4 py-2 ${tab === id ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3]'}`}>{label}</button>)}
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 pb-16">
        <section className="pt-12 pb-8">
          <h1 className="heading-1 hero-gradient max-w-[680px]">{tr('heroTitle')}</h1>
          <p className="body-3 mt-4 max-w-[680px] text-[#555]">{tr('heroSub')}</p>
          {notice && <p role="status" className="caption-2 mt-3 text-[#0F766E]">{notice}</p>}
        </section>
        {tab === 'browse' && (
          <section>
            <div className="flex flex-wrap gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 min-w-52"><MagnifyingGlass size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={tr('searchPh')} aria-label={tr('searchPh')} className="w-full bg-transparent text-sm outline-none" /></div>
              <select value={cat} onChange={e => setCat(e.target.value)} aria-label={tr('category')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('allCategories')}</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
              <select value={level} onChange={e => setLevel(e.target.value as 'all' | Level)} aria-label={tr('level')} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2"><option value="all">{tr('allLevels')}</option>{LEVELS.map(l => <option key={l} value={l}>{tr(l)}</option>)}</select>
              {(q || cat !== 'all' || level !== 'all') && <button onClick={() => { setQ(''); setCat('all'); setLevel('all') }} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('browse')}</button>}
            </div>
            {filtered.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noCourses')}</p></div> : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map(courseCard)}</div>
            )}
            {selected && (
              <article className="mt-6 rounded-2xl border border-[#BE123C] p-4 sm:p-6">
                <div className="flex flex-wrap justify-between gap-2"><h2 className="heading-6">{selected.title}</h2><span className="caption-5 text-[#777]">{selected.duration} · ${selected.price}</span></div>
                <p className="body-3 mt-3">{selected.description}</p>
                <h3 className="title-2 mt-4 font-semibold">{tr('lessons')}</h3>
                <ol className="mt-2 space-y-2">{selected.lessons.map((l, i) => <li key={l} className="body-6 flex items-center gap-2"><PlayCircle size={16} className="text-[#BE123C]" />{i + 1}. {l}</li>)}</ol>
                <div className="mt-4 flex flex-wrap gap-2">
                  {isEnrolled(selected.id) ? <button onClick={() => setTab('learning')} className="button-md rounded-xl bg-[#181818] px-3 py-2 text-white active:scale-[0.98]">{tr('continue')}</button>
                  : <button onClick={() => enrollIn(selected)} className="button-md rounded-xl bg-[#BE123C] px-3 py-2 text-white active:scale-[0.98]">{tr('enroll')}</button>}
                  <button onClick={() => { setSelectedInst(selected.instructorId); setSelected(null) }} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{instOf(selected.instructorId).name}</button>
                  <button onClick={() => setSelected(null)} className="button-md rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button>
                </div>
              </article>
            )}
            {selectedInst && (() => { const inst = instOf(selectedInst); return (
              <article className="mt-6 rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
                <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1F2] text-[#BE123C]"><User size={22} /></span><div><h2 className="heading-6">{inst.name}</h2><p className="caption-2 text-[#555]">{inst.role} · <Star size={12} weight="fill" className="inline text-[#BE123C]" /> {inst.rating} · {inst.students.toLocaleString()} {tr('students')}</p></div></div>
                <p className="body-3 mt-3">{inst.bio}</p>
                <h3 className="title-2 mt-4 font-semibold">{tr('browse')}</h3>
                <ul className="mt-2 space-y-1">{seedCourses.filter(c => c.instructorId === inst.id).map(c => <li key={c.id}><button onClick={() => { setSelected(c); setSelectedInst(null) }} className="body-5 text-[#BE123C] underline underline-offset-2">{c.title}</button></li>)}</ul>
                <button onClick={() => setSelectedInst(null)} className="button-sm mt-4 rounded-xl border border-[#e3e3e3] px-3 py-2">{tr('cancel')}</button>
              </article>
            ) })()}
          </section>
        )}
        {tab === 'learning' && (
          <section>
            <h2 className="heading-5">{tr('myLearning')} ({enroll.length})</h2>
            {enroll.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center"><p className="body-3">{tr('noEnrolled')}</p><button onClick={() => setTab('browse')} className="button-sm mt-4 rounded-xl bg-[#181818] px-3 py-2 text-white">{tr('browse')}</button></div> : (
              <ul className="mt-4 space-y-4">{enroll.map(e => { const c = seedCourses.find(x => x.id === e.courseId)!; const pct = progress(c); return (
                <li key={e.courseId} className="rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
                  <div className="flex flex-wrap justify-between gap-2"><h3 className="title-2 font-semibold">{c.title}</h3><span className="caption-2">{tr('yourProgress')}: {pct}%</span></div>
                  <div className="mt-3 h-2 rounded-full bg-[#f5f5f5]"><div className="motion-base h-2 rounded-full bg-[#BE123C]" style={{ width: `${pct}%` }} /></div>
                  <ul className="mt-4 space-y-2">{c.lessons.map(l => { const done = e.done.includes(l); return (
                    <li key={l}><button onClick={() => toggleLesson(c.id, l)} aria-pressed={done} className="motion-hover flex w-full items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 text-start active:scale-[0.98]"><CheckCircle size={18} weight={done ? 'fill' : 'regular'} className={done ? 'text-[#0F766E]' : 'text-[#999]'} /><span className="body-6">{l}</span><span className="caption-5 ms-auto text-[#777]">{done ? tr('completed') : tr('complete')}</span></button></li>
                  ) })}</ul>
                </li>
              ) })}</ul>
            )}
          </section>
        )}
        {tab === 'instructors' && (
          <section>
            <h2 className="heading-5">{tr('instructor')}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {instructors.map(inst => (
                <article key={inst.id} className="rounded-2xl border border-[#e3e3e3] p-4 sm:p-6">
                  <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1F2] text-[#BE123C]"><User size={22} /></span><div><h3 className="title-2 font-semibold">{inst.name}</h3><p className="caption-2 text-[#555]">{inst.role}</p></div></div>
                  <p className="body-3 mt-3">{inst.bio}</p>
                  <p className="body-5 mt-3 flex items-center gap-1"><Star size={16} weight="fill" className="text-[#BE123C]" />{inst.rating} · {inst.students.toLocaleString()} {tr('students')}</p>
                  <button onClick={() => { setSelectedInst(inst.id); setTab('browse') }} className="button-sm motion-hover mt-4 rounded-xl border border-[#e3e3e3] px-3 py-2 active:scale-[0.98]">{tr('aboutInstructor')}</button>
                </article>
              ))}
            </div>
            <p className="caption-2 mt-6 flex items-center gap-2 text-[#777]"><Clock size={14} />{tr('categories')}: {categories.join(' · ')}</p>
          </section>
        )}
        <section className="mt-16 rounded-2xl bg-[#181818] p-8 text-white"><p className="heading-3 max-w-[680px]">{tr('tagline')}</p></section>
      </main>
      <footer className="border-t border-[#e3e3e3] py-8"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4"><p className="caption-2 text-[#777]">{tr('footerNote')}</p><div className="flex gap-4"><a href="#" className="caption-2">{tr('privacy')}</a><a href="#" className="caption-2">{tr('terms')}</a></div></div></footer>
    </div>
  )
}
