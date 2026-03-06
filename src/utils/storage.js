const TASKS_KEY = 'kanban.tasks.v1'
const THEME_KEY = 'kanban.theme.v1'

export const loadTasks = () => {
  try {
    const raw = localStorage.getItem(TASKS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const saveTasks = (tasks) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export const loadTheme = () => {
  const theme = localStorage.getItem(THEME_KEY)
  return theme === 'dark' ? 'dark' : 'light'
}

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme)
}
