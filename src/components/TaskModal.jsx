import React from 'react'
import { PRIORITIES } from '../constants/kanban'

const EMPTY_FORM = {
  id: '',
  title: '',
  description: '',
  priority: 'Medium',
}

function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = React.useState(task ?? EMPTY_FORM)

  React.useEffect(() => {
    setForm(task ?? EMPTY_FORM)
  }, [task])

  if (!task) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    onSave({
      ...task,
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-4 rounded-2xl border border-board-border bg-board-card p-5 shadow-soft dark:border-board-darkBorder dark:bg-board-darkCard"
      >
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Edit Task</h3>

        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">Title</label>
          <input
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">Priority</label>
          <select
            value={form.priority}
            onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 dark:border-slate-600 dark:bg-slate-800"
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Delete
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default TaskModal
