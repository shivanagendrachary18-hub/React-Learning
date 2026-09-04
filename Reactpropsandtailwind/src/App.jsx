import { useState } from 'react'
import './App.css'

const lessons = [
  { title: 'Props are inputs', detail: 'Pass data into a component and keep it reusable.', type: 'Concept', color: 'coral' },
  { title: 'Tailwind modifiers', detail: 'Compose responsive, hover, and state styles in markup.', type: 'Practice', color: 'teal' },
  { title: 'Render a list', detail: 'Map over data and give every item a stable key.', type: 'Challenge', color: 'gold' },
]

function LessonCard({ title, detail, type, color }) {
  return (
    <article className="lesson-card group">
      <div className={`lesson-mark ${color}`} aria-hidden="true" />
      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow">{type}</span>
        <span className="text-slate-400 transition-transform group-hover:translate-x-1">-&gt;</span>
      </div>
      <h3>{title}</h3>
      <p>{detail}</p>
    </article>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [completed, setCompleted] = useState(2)
  const filters = ['All', 'Concept', 'Practice', 'Challenge']
  const visibleLessons = activeFilter === 'All'
    ? lessons
    : lessons.filter((lesson) => lesson.type === activeFilter)

  return (
    <main className="min-h-screen overflow-hidden px-5 py-6 text-slate-900 sm:px-10 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between border-b border-slate-200 pb-6">
          <a className="brand" href="#top" aria-label="Prop Lab home"><span>PL</span> prop lab</a>
          <div className="flex items-center gap-3 text-sm font-bold text-slate-500">
            <span className="hidden sm:inline">React fundamentals</span>
            <span className="status-dot" />
          </div>
        </nav>

        <section id="top" className="hero-grid py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 text-teal-700">Module 01 / component thinking</p>
            <h1>Make your UI <em>talk.</em></h1>
            <p className="hero-copy">A hands-on space for learning how props carry meaning through React components, styled with the speed of Tailwind CSS.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button className="primary-button" onClick={() => setCompleted((value) => Math.min(value + 1, 3))}>Mark a lesson complete <span>-&gt;</span></button>
              <span className="text-sm font-semibold text-slate-500">{completed}/3 complete</span>
            </div>
          </div>
          <div className="code-note" aria-label="Example component props">
            <div className="code-top"><span /><span /><span /></div>
            <pre><code><span className="code-muted">&lt;</span><span className="code-tag">LessonCard</span>{'\n'}  <span className="code-prop">title</span>=<span className="code-string">&quot;Props are inputs&quot;</span>{'\n'}  <span className="code-prop">type</span>=<span className="code-string">&quot;Concept&quot;</span>{'\n'}<span className="code-muted">/&gt;</span></code></pre>
            <p>One component. Many stories.</p>
          </div>
        </section>

        <section className="stats-row" aria-label="Learning progress">
          <Stat value="03" label="short lessons" />
          <Stat value="06" label="props in play" />
          <Stat value="01" label="tiny challenge" />
        </section>

        <section className="py-14 sm:py-16">
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="eyebrow mb-2 text-coral-600">Your playground</p><h2>Pick a path.</h2></div>
            <div className="filter-row" role="group" aria-label="Filter lessons">
              {filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {visibleLessons.map((lesson) => <LessonCard key={lesson.title} {...lesson} />)}
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-slate-200 py-7 text-sm font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Built one prop at a time.</span>
          <span className="font-mono text-xs tracking-wide text-slate-400">react + tailwind + curiosity</span>
        </footer>
      </div>
    </main>
  )
}

export default App
