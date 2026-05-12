import React, { useState } from 'react'
import TaskItem from './TaskItem'
import '../styles/TaskList.css'

const TaskList = ({ tasks, onToggle, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  const handleEditClick = (task) => {
    setEditingId(task._id)
    setEditData({
      title: task.title,
      description: task.description,
      priority: task.priority
    })
  }

  const handleSaveEdit = async (id) => {
    await onUpdate(id, editData)
    setEditingId(null)
    setEditData({})
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditData({})
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task._id}
          task={task}
          isEditing={editingId === task._id}
          editData={editData}
          onToggle={() => onToggle(task)}
          onEdit={() => handleEditClick(task)}
          onSaveEdit={() => handleSaveEdit(task._id)}
          onCancelEdit={handleCancelEdit}
          onDelete={() => onDelete(task._id)}
          onEditDataChange={setEditData}
        />
      ))}
    </div>
  )
}

export default TaskList
