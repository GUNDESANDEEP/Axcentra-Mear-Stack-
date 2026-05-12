import React from 'react'
import '../styles/TaskItem.css'

const TaskItem = ({
  task,
  isEditing,
  editData,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onEditDataChange
}) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff6b6b'
      case 'medium':
        return '#ffa94d'
      case 'low':
        return '#69db7c'
      default:
        return '#868e96'
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (isEditing) {
    return (
      <div className="task-item editing">
        <div className="task-edit-form">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => onEditDataChange({ ...editData, title: e.target.value })}
            placeholder="Task title"
            className="edit-input"
          />
          <textarea
            value={editData.description}
            onChange={(e) => onEditDataChange({ ...editData, description: e.target.value })}
            placeholder="Task description"
            className="edit-textarea"
            rows={2}
          ></textarea>
          <select
            value={editData.priority}
            onChange={(e) => onEditDataChange({ ...editData, priority: e.target.value })}
            className="edit-select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="edit-actions">
            <button onClick={onSaveEdit} className="btn-save">Save</button>
            <button onClick={onCancelEdit} className="btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="checkbox"
        />
      </div>

      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">{task.title}</h3>
          <span
            className="task-priority"
            style={{ backgroundColor: getPriorityColor(task.priority) }}
          >
            {task.priority}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        {task.dueDate && (
          <p className="task-due-date">Due: {formatDate(task.dueDate)}</p>
        )}
      </div>

      <div className="task-actions">
        <button onClick={onEdit} className="btn-edit" title="Edit task">
          ✎
        </button>
        <button onClick={onDelete} className="btn-delete" title="Delete task">
          ✕
        </button>
      </div>
    </div>
  )
}

export default TaskItem
