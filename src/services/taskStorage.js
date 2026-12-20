import { sampleTasks } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

/**
 * Retrieve all tasks.
 * TODO: Implement LocalStorage persistence:
 * 1. Read JSON string from localStorage.getItem(STORAGE_KEY).
 * 2. Parse and return stored tasks if present.
 * 3. Seed LocalStorage with sampleTasks on first load if empty.
 */
export function getTasks() {
  return sampleTasks;
}

/**
 * Persist the full task list to LocalStorage.
 * TODO: Save the serialized tasks array to localStorage under STORAGE_KEY.
 */
export function saveTasks(tasks) {
  console.warn('TODO: saveTasks is not implemented yet.', { STORAGE_KEY, count: tasks?.length });
}

/**
 * Find a single task by ID.
 * TODO: Read from persisted tasks once LocalStorage integration is complete.
 */
export function getTaskById(taskId) {
  const tasks = getTasks();
  return tasks.find((task) => task.id === taskId) || null;
}

/**
 * Create a new task and persist it.
 * TODO: Generate a unique ID, set default status ('pending'), append to tasks, and call saveTasks().
 */
export function createTask(taskInput) {
  console.warn('TODO: createTask is not implemented yet.', taskInput);
  return null;
}

/**
 * Update an existing task by ID.
 * TODO: Find task by ID, merge updated fields, save updated list, and return the updated task.
 */
export function updateTask(taskId, updates) {
  console.warn('TODO: updateTask is not implemented yet.', { taskId, updates });
  return null;
}

/**
 * Delete a task by ID.
 * TODO: Filter out the task with taskId and call saveTasks().
 */
export function deleteTask(taskId) {
  console.warn('TODO: deleteTask is not implemented yet.', taskId);
  return false;
}

/**
 * Toggle task status between 'pending' and 'completed'.
 * TODO: Flip status for the matching taskId and persist the change.
 */
export function toggleTaskStatus(taskId) {
  console.warn('TODO: toggleTaskStatus is not implemented yet.', taskId);
  return null;
}
