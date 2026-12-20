import TaskCard from './TaskCard';

function TaskList({ tasks, title }) {
  return (
    <section className="task-list-section">
      {title && <h2>{title}</h2>}

      {/* TODO: Add a proper empty state component when tasks.length === 0 */}
      {tasks.length === 0 ? (
        <p className="placeholder-text">No tasks found.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
