import { storage } from '../utils/storage'

const KEY = 'taskflow_tasks'

export const taskService = {
  getTasks: () => storage.get(KEY),

  saveTasks: (tasks) => storage.set(KEY, tasks),
}