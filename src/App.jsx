import React from 'react'
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import BoardColumn from './components/BoardColumn'
import NewTaskForm from './components/NewTaskForm'
import TaskCard from './components/TaskCard'
import TaskModal from './components/TaskModal'
import ThemeToggle from './components/ThemeToggle'
import { COLUMNS, PRIORITIES } from './constants/kanban'
import { loadTasks, loadTheme, saveTasks, saveTheme } from './utils/storage'

const COLUMN_IDS = COLUMNS.map((column) => column.id)

const STATUS_ALIASES = {
  todo: 'todo',
  'to-do': 'todo',
  inprogress: 'inprogress',
  'in-progress': 'inprogress',
  in_progress: 'inprogress',
  inProgress: 'inprogress',
  done: 'done',
  completed: 'done',
}

const normalizeStatus = (status) => {
  if (COLUMN_IDS.includes(status)) return status
  return STATUS_ALIASES[status] ?? 'todo'
}

const normalizeTasks = (tasks) => {
  if (!Array.isArray(tasks)) return []

  const prepared = tasks
    .filter((task) => task && typeof task === 'object')
    .map((task, index) => ({
      ...task,
      id: task.id ?? crypto.randomUUID(),
      title: typeof task.title === 'string' && task.title.trim() ? task.title : 'Untitled Task',
      description: typeof task.description === 'string' ? task.description : '',
      priority: PRIORITIES.includes(task.priority) ? task.priority : 'Medium',
      status: normalizeStatus(task.status),
      position: Number.isFinite(task.position) ? task.position : index,
      createdAt: Number.isFinite(task.createdAt) ? task.createdAt : Date.now() + index,
    }))

  const grouped = Object.fromEntries(COLUMN_IDS.map((id) => [id, []]))

  prepared.forEach((task) => {
    grouped[task.status].push(task)
  })

  COLUMN_IDS.forEach((status) => {
    grouped[status].sort((a, b) => a.position - b.position || a.createdAt - b.createdAt)
  })

  return COLUMN_IDS.flatMap((status) => grouped[status].map((task, position) => ({ ...task, status, position })))
}

const createTask = (data, position = 0) => ({
  id: crypto.randomUUID(),
  title: data.title,
  description: data.description || '',
  priority: data.priority || 'Medium',
  status: 'todo',
  position,
  createdAt: Date.now(),
})

function App() {
  const [tasks, setTasks] = React.useState(() => normalizeTasks(loadTasks()))
  const [theme, setTheme] = React.useState(() => loadTheme())
  const [editingTask, setEditingTask] = React.useState(null)
  const [activeTaskId, setActiveTaskId] = React.useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  React.useEffect(() => {
    setTasks((prev) => normalizeTasks(prev))
  }, [])

  React.useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    saveTheme(theme)
  }, [theme])

  const getTasksByStatus = React.useCallback(
    (status) => tasks.filter((task) => task.status === status).sort((a, b) => a.position - b.position),
    [tasks],
  )

  const createNewTask = (data) => {
    setTasks((prev) => {
      const normalized = normalizeTasks(prev)
      const todoCount = normalized.filter((task) => task.status === 'todo').length
      return [...normalized, createTask(data, todoCount)]
    })
  }

  const saveTask = (updatedTask) => {
    setTasks((prev) =>
      normalizeTasks(prev.map((task) => (task.id === updatedTask.id ? { ...task, ...updatedTask } : task))),
    )
    setEditingTask(null)
  }

  const deleteTask = (taskId) => {
    setTasks((prev) => normalizeTasks(prev.filter((task) => task.id !== taskId)))
    setEditingTask(null)
  }

  const getTargetStatus = (overId, tasksSnapshot) => {
    if (!overId) return null
    if (COLUMN_IDS.includes(overId)) return overId
    const overTask = tasksSnapshot.find((task) => task.id === overId)
    return overTask ? overTask.status : null
  }

  const handleDragStart = (event) => {
    setActiveTaskId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveTaskId(null)
    if (!over) return

    setTasks((prev) => {
      const tasksSnapshot = normalizeTasks(prev)
      const activeTask = tasksSnapshot.find((task) => task.id === active.id)
      if (!activeTask) return tasksSnapshot

      const sourceStatus = activeTask.status
      const targetStatus = getTargetStatus(over.id, tasksSnapshot)
      if (!targetStatus) return tasksSnapshot

      const sourceColumnTasks = tasksSnapshot
        .filter((task) => task.status === sourceStatus)
        .sort((a, b) => a.position - b.position)

      if (sourceStatus === targetStatus) {
        const oldIndex = sourceColumnTasks.findIndex((task) => task.id === active.id)
        const newIndex = COLUMN_IDS.includes(over.id)
          ? sourceColumnTasks.length - 1
          : sourceColumnTasks.findIndex((task) => task.id === over.id)

        if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return tasksSnapshot

        const reordered = arrayMove(sourceColumnTasks, oldIndex, newIndex)
        const updates = new Map(reordered.map((task, index) => [task.id, { status: sourceStatus, position: index }]))

        return tasksSnapshot.map((task) => (updates.has(task.id) ? { ...task, ...updates.get(task.id) } : task))
      }

      const sourceWithoutActive = sourceColumnTasks
        .filter((task) => task.id !== active.id)
        .map((task, index) => ({ ...task, position: index }))

      const targetColumnTasks = tasksSnapshot
        .filter((task) => task.status === targetStatus && task.id !== active.id)
        .sort((a, b) => a.position - b.position)

      const insertIndex = COLUMN_IDS.includes(over.id)
        ? targetColumnTasks.length
        : Math.max(
            0,
            targetColumnTasks.findIndex((task) => task.id === over.id),
          )

      const nextTarget = [...targetColumnTasks]
      nextTarget.splice(insertIndex, 0, { ...activeTask, status: targetStatus })

      const targetWithPositions = nextTarget.map((task, index) => ({ ...task, status: targetStatus, position: index }))

      const updates = new Map()
      sourceWithoutActive.forEach((task) => updates.set(task.id, { status: sourceStatus, position: task.position }))
      targetWithPositions.forEach((task) => updates.set(task.id, { status: targetStatus, position: task.position }))

      return tasksSnapshot.map((task) => (updates.has(task.id) ? { ...task, ...updates.get(task.id) } : task))
    })
  }

  const activeTask = activeTaskId ? tasks.find((task) => task.id === activeTaskId) : null

  return (
    <div className="min-h-screen bg-board-bg text-slate-900 transition dark:bg-board-darkBg dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.2),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.16),transparent_35%)]" />

      <main className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Kanban Task Board</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">Plan work, drag tasks, and stay focused.</p>
          </div>
          <ThemeToggle theme={theme} onToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} />
        </header>

        <div className="mb-6">
          <NewTaskForm onCreate={createNewTask} />
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {COLUMNS.map((column) => (
              <BoardColumn key={column.id} column={column} tasks={getTasksByStatus(column.id)} onEditTask={setEditingTask} />
            ))}
          </div>

          <DragOverlay>{activeTask ? <TaskCard task={activeTask} onEdit={() => {}} overlay /> : null}</DragOverlay>
        </DndContext>
      </main>

      <TaskModal task={editingTask} onClose={() => setEditingTask(null)} onSave={saveTask} onDelete={deleteTask} />
    </div>
  )
}

export default App
