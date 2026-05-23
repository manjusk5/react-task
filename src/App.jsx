import { useState } from 'react'
import { tasks } from './data/tasks'
import './App.css'

function TaskCard({ task, isActive, onSelect }) {
  const [copied, setCopied] = useState(false)

  async function copyQuery() {
    await navigator.clipboard.writeText(task.query)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article
      className={`task-card ${isActive ? 'task-card--active' : ''}`}
      onClick={() => onSelect(task.id)}
    >
      <div className="task-card__header">
        <span className="task-card__number">Task {task.id}</span>
        <span className="task-card__badge">{task.operator}</span>
      </div>
      <h2 className="task-card__title">{task.title}</h2>
      <p className="task-card__desc">{task.description}</p>
      <pre className="task-card__code">
        <code>{task.query}</code>
      </pre>
      <button
        type="button"
        className="task-card__copy"
        onClick={(e) => {
          e.stopPropagation()
          copyQuery()
        }}
      >
        {copied ? 'Copied!' : 'Copy query'}
      </button>
    </article>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState(1)
  const activeTask = tasks.find((t) => t.id === activeId)

  return (
    <div className="app">
      <header className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">MongoDB Shell Practice</p>
          <h1>Student Collection Tasks</h1>
          <p className="hero__subtitle">
            Ten exercises for querying and modifying the <code>students</code>{' '}
            collection. Click a task to highlight it, or copy any query to run in
            mongosh.
          </p>
        </div>
        <div className="hero__stats">
          <div className="stat">
            <span className="stat__value">10</span>
            <span className="stat__label">Tasks</span>
          </div>
          <div className="stat">
            <span className="stat__value">8</span>
            <span className="stat__label">Operators</span>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="task-list" aria-label="All tasks">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isActive={activeId === task.id}
              onSelect={setActiveId}
            />
          ))}
        </section>

        <aside className="sidebar" aria-label="Active task details">
          <div className="sidebar__panel">
            <p className="sidebar__label">Selected task</p>
            <h2>{activeTask.title}</h2>
            <p>{activeTask.description}</p>
            <div className="sidebar__meta">
              <span>Operator: {activeTask.operator}</span>
              <span>Collection: students</span>
            </div>
            <pre className="sidebar__code">
              <code>{activeTask.query}</code>
            </pre>
          </div>

          <div className="sidebar__sample">
            <p className="sidebar__label">Sample collection</p>
            <pre>
{`[
  { name: "Ravi", age: 22, course: "MERN Stack", status: "Active" },
  { name: "Meena", age: 20, course: "Python" },
  { name: "Arun", age: 23, course: "Java", status: "Completed" },
  { name: "Sita", age: 21, course: "MERN Stack" }
]`}
            </pre>
          </div>
        </aside>
      </main>

      <footer className="footer">
        <p>MongoDB Student Tasks — run queries in mongosh against your database.</p>
      </footer>
    </div>
  )
}
