import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

function BoardColumn({ column, tasks, onEditTask }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  })

  return (
    <section className="flex min-h-[18rem] flex-col rounded-2xl border border-board-border bg-board-card/80 p-3 shadow-soft backdrop-blur-sm dark:border-board-darkBorder dark:bg-board-darkCard/70">
      <header className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${column.accent}`} />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">{column.title}</h3>
        </div>
        <span className="rounded-full bg-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
          {tasks.length}
        </span>
      </header>

      <div
        ref={setNodeRef}
        className={`flex flex-1 flex-col gap-2 rounded-xl p-1 transition ${isOver ? 'bg-sky-100/70 dark:bg-sky-900/25' : ''}`}
      >
        <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </SortableContext>

        {!tasks.length ? (
          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">Drop tasks here</p>
        ) : null}
      </div>
    </section>
  )
}

export default BoardColumn
