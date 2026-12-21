import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';
import './Dashboard.css';

function Dashboard() {
  const tasks = getTasks();

  // Calculate task statistics
  const totalTasksCount = tasks.length;

  const completedTasksCount = tasks.filter(
    (task) => task.status === 'completed'
  ).length;

  const pendingTasksCount = tasks.filter(
    (task) => task.status === 'pending'
  ).length;

  // Calculate completion percentage
  const progressPercentage =
    totalTasksCount === 0
      ? 0
      : Math.round((completedTasksCount / totalTasksCount) * 100);

  // Calculate priority statistics
  const highPriorityCount = tasks.filter(
    (task) => task.priority === 'High'
  ).length;

  const mediumPriorityCount = tasks.filter(
    (task) => task.priority === 'Medium'
  ).length;

  const lowPriorityCount = tasks.filter(
    (task) => task.priority === 'Low'
  ).length;

  // Display the 5 newest tasks
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="page-container dashboard-page">

      {/* Welcome Section */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome to Your Dashboard!</h1>
          <p className="page-subtitle">
            Stay organised, manage your tasks and achieve your goals.
          </p>
        </div>

        <Link to="/add-task" className="btn-primary">
          + Add New Task
        </Link>
      </div>

      {/* Productivity Statistics */}
      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All tasks created"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="Tasks waiting to be completed"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="Tasks successfully completed"
        />
      </div>

      {/* Priority Overview */}
      <div className="priority-overview">
        <h2>Priority Overview</h2>
        <p className="page-subtitle">
          Track your tasks according to their priority.
        </p>

        <div className="stats-grid">
          <StatCard
            label="High Priority"
            value={highPriorityCount}
            helperText="Important tasks"
          />

          <StatCard
            label="Medium Priority"
            value={mediumPriorityCount}
            helperText="Moderately important tasks"
          />

          <StatCard
            label="Low Priority"
            value={lowPriorityCount}
            helperText="Less urgent tasks"
          />
        </div>
      </div>

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-header">
          <h2>Task Progress</h2>
          <span>{progressPercentage}% Completed</span>
        </div>

        <div
          className="progress-bar"
          role="progressbar"
          aria-label="Task completion"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>

        <p>
          You have completed {completedTasksCount} out of {totalTasksCount} tasks.
        </p>
      </div>

      {/* Quick Navigation */}
      <div className="quick-nav">
        <h2>Quick Actions</h2>

        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-basic">
            View All Tasks →
          </Link>

          <Link to="/completed" className="btn-basic">
            ✓ View Completed Tasks
          </Link>
        </div>
      </div>

      {/* Recent Tasks */}
      {totalTasksCount === 0 ? (
        <p>
          No tasks yet. <Link to="/add-task">Add your first task</Link>
        </p>
      ) : (
        <TaskList tasks={recentTasks} title="Recent Tasks" />
      )}

    </div>
  );
}

export default Dashboard;