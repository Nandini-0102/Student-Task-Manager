import TaskCard from './TaskCard';

function TaskList({
  tasks,
  title,
  emptyMessage = 'No tasks found.'
}) {

  return (
    <section className="task-list-section">

      {title && <h2>{title}</h2>}

      {tasks.length === 0 ? (

        <p className="placeholder-text">
          {emptyMessage}
        </p>

      ) : (

        <div className="task-list">

          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default TaskList;