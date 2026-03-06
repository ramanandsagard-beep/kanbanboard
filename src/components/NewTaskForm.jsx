import React from 'react'
import { PRIORITIES } from '../constants/kanban'

const INITIAL_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
}

function NewTaskForm({ onCreate }) {
  const [form, setForm] = React.useState(INITIAL_FORM)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return

    onCreate({
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
    })

    setForm(INITIAL_FORM)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl border border-board-border bg-board-card p-4 shadow-soft dark:border-board-darkBorder dark:bg-board-darkCard md:grid-cols-[2fr_3fr_1fr_auto]"
    >
      <input
        value={form.title}
        onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
        placeholder="Task title"
        required
      />
      <input
        value={form.description}
        onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
        placeholder="Description (optional)"
      />
      <select
        value={form.priority}
        onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value }))}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
      >
        {PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Add Task
      </button>
    </form>
  )
}

export default NewTaskForm
