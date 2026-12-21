import { sampleTasks } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

// Allowed priority values
const VALID_PRIORITIES = ['High', 'Medium', 'Low'];

// Get all tasks from LocalStorage
export function getTasks() {
  const storedTasks = localStorage.getItem(STORAGE_KEY);

  if (storedTasks === null) {
    const initialTasks = sampleTasks.map((task) => ({
      ...task,
      priority: VALID_PRIORITIES.includes(task.priority)
        ? task.priority
        : 'Medium',
    }));

    saveTasks(initialTasks);
    return initialTasks;
  }

  try {
    const tasks = JSON.parse(storedTasks);

    return tasks.map((task) => ({
      ...task,
      priority: VALID_PRIORITIES.includes(task.priority)
        ? task.priority
        : 'Medium',
    }));
  } catch (error) {
    console.error('Error reading tasks:', error);
    saveTasks(sampleTasks);
    return sampleTasks;
  }
}

// Save tasks to LocalStorage
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Find a task using its ID
export function getTaskById(taskId) {
  const tasks = getTasks();

  return tasks.find((task) => task.id === taskId) || null;
}

// Create a new task
export function createTask(taskInput) {
  const tasks = getTasks();

  const newTask = {
    ...taskInput,
    id: crypto.randomUUID(),
    status: 'pending',
    priority: VALID_PRIORITIES.includes(taskInput.priority)
      ? taskInput.priority
      : 'Medium',
    createdAt: new Date().toISOString(),
  };

  const updatedTasks = [...tasks, newTask];

  saveTasks(updatedTasks);

  return newTask;
}

// Update an existing task
export function updateTask(taskId, updates) {
  const tasks = getTasks();

  let updatedTask = null;

  const updatedTasks = tasks.map((task) => {
    if (task.id === taskId) {
      updatedTask = {
        ...task,
        ...updates,
        priority: VALID_PRIORITIES.includes(updates.priority)
          ? updates.priority
          : updates.priority === undefined
            ? task.priority
            : 'Medium',
      };

      return updatedTask;
    }

    return task;
  });

  if (updatedTask) {
    saveTasks(updatedTasks);
  }

  return updatedTask;
}

// Delete a task
export function deleteTask(taskId) {
  const tasks = getTasks();

  const updatedTasks = tasks.filter((task) => task.id !== taskId);

  if (updatedTasks.length === tasks.length) {
    return false;
  }

  saveTasks(updatedTasks);

  return true;
}

// Change task status
export function toggleTaskStatus(taskId) {
  const tasks = getTasks();

  let updatedTask = null;

  const updatedTasks = tasks.map((task) => {
    if (task.id === taskId) {
      updatedTask = {
        ...task,
        status: task.status === 'completed' ? 'pending' : 'completed',
      };

      return updatedTask;
    }

    return task;
  });

  if (updatedTask) {
    saveTasks(updatedTasks);
  }

  return updatedTask;
}