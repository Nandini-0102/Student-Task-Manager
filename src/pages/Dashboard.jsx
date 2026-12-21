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

  // Display recent tasks
  const recentTasks = tasks.slice(0, 5);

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

      {/* Statistics Section */}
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

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-header">
          <h2>Task Progress</h2>
          <span>{progressPercentage}% Completed</span>
        </div>

        <div className="progress-bar">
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

          <Link to="/add-task" className="btn-basic">
            + Create New Task
          </Link>

          <Link to="/completed" className="btn-basic">
            ✓ View Completed Tasks
          </Link>
        </div>
      </div>

      {/* Recent Tasks */}
      <TaskList
        tasks={recentTasks}
        title="Recent Tasks"
      />

    </div>
  );
}

export default Dashboard;