import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Edit, Tag, Trash2 } from 'lucide-react';
import TaskForm from '../components/TaskForm';
import { getTaskById } from '../services/taskStorage';

function TaskDetails() {
  const { id } = useParams();
  const task = getTaskById(id);
  const [isEditing, setIsEditing] = useState(false);

  if (!task) {
    return (
      <div className="page-container">
        <h1>Task Not Found</h1>
        <p>No task found with ID: {id}</p>
        <Link to="/tasks">Return to All Tasks</Link>
      </div>
    );
  }

  const handleToggleStatus = () => {
    // TODO: Implement completion status toggle and save to LocalStorage
    alert(`TODO: Toggle status for "${task.title}".`);
  };

  const handleDelete = () => {
    // TODO: Implement task deletion and navigate back to /tasks
    alert(`TODO: Delete task "${task.title}".`);
  };

  return (
    <div className="page-container">
      <div className="back-link-row">
        <Link to="/tasks">&larr; Back to All Tasks</Link>
      </div>

      <h1>{task.title}</h1>

      <div className="details-box">
        <p>
          <strong>Status:</strong> {task.status}
        </p>
        <p>
          <strong>
            <Tag size={14} /> Category:
          </strong>{' '}
          {task.category}
        </p>
        <p>
          <strong>
            <Calendar size={14} /> Due Date:
          </strong>{' '}
          {task.dueDate}
        </p>
        <p>
          <strong>Description:</strong>
          <br />
          {task.description}
        </p>
        <p>
          <strong>Notes:</strong>
          <br />
          {task.notes || 'No notes provided.'}
        </p>

        <div className="task-actions">
          <button type="button" onClick={handleToggleStatus} className="btn-basic">
            {task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="btn-basic"
          >
            <Edit size={14} /> {isEditing ? 'Cancel Edit' : 'Edit Task'}
          </button>
          <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
            <Trash2 size={14} /> Delete Task
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-section">
          <h2>Edit Task (TODO: Wire Save Handler)</h2>
          <TaskForm initialValues={task} submitLabel="Update Task" />
        </div>
      )}
    </div>
  );
}

export default TaskDetails;
