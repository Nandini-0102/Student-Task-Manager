import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function CompletedTasks() {
  const tasks = getTasks();

  // TODO: Read completed tasks dynamically from LocalStorage-backed state
  // TODO: Render a dedicated empty state when no completed tasks exist
  const completedTasks = tasks.filter((task) => task.status === 'completed');

  return (
    <div className="page-container">
      <h1>Completed Tasks</h1>
      <p className="page-subtitle">Tasks currently marked as completed.</p>

      <TaskList tasks={completedTasks} />
    </div>
  );
}

export default CompletedTasks;
