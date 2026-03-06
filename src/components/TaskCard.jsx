import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Pencil } from 'lucide-react'
import { PRIORITY_STYLES } from '../constants/kanban'

function TaskCard({ task, onEdit, overlay = false }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    disabled: overlay,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const openEditor = () => {
    if (!overlay) onEdit(task)
  }

  return (
    <article
      ref={overlay ? null : setNodeRef}
      style={overlay ? undefined : style}
      className="animate-rise cursor-pointer rounded-xl border border-board-border bg-board-card p-3 shadow-sm transition hover:shadow-soft dark:border-board-darkBorder dark:bg-board-darkCard"
      onClick={openEditor}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          openEditor()
        }
      }}
      role={overlay ? undefined : 'button'}
      tabIndex={overlay ? -1 : 0}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h4 className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-slate-100">{task.title}</h4>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onEdit(task)
          }}
          className="rounded p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          aria-label="Edit task"
        >
          <Pencil size={14} />
        </button>
      </div>

      {task.description ? (
        <p className="mb-3 line-clamp-3 text-xs text-slate-600 dark:text-slate-300">{task.description}</p>
      ) : null}

      <div className="flex items-center justify-between">
        <span className={`rounded-full px-2 py-1 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
        {!overlay ? (
          <button
            type="button"
            className="cursor-grab rounded p-1 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={(event) => event.stopPropagation()}
            {...attributes}
            {...listeners}
            aria-label="Drag task"
          >
            <GripVertical size={14} />
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default TaskCard
