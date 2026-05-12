import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { tasksAPI } from '../services/api'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import Header from '../components/Header'
import '../styles/Dashboard.css'

const Dashboard = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const response = await tasksAPI.getAllTasks()
      setTasks(response.data)
      setError('')
    } catch (err) {
      setError('Failed to load tasks')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTask = async (taskData) => {
    try {
      const response = await tasksAPI.createTask(
        taskData.title,
        taskData.description,
        taskData.priority,
        taskData.dueDate
      )
      setTasks([response.data, ...tasks])
      setError('')
    } catch (err) {
      setError('Failed to create task')
      console.error(err)
    }
  }

  const handleUpdateTask = async (id, updatedData) => {
    try {
      const response = await tasksAPI.updateTask(id, updatedData)
      setTasks(tasks.map(task => task._id === id ? response.data : task))
      setError('')
    } catch (err) {
      setError('Failed to update task')
      console.error(err)
    }
  }

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.deleteTask(id)
        setTasks(tasks.filter(task => task._id !== id))
        setError('')
      } catch (err) {
        setError('Failed to delete task')
        console.error(err)
      }
    }
  }

  const handleToggleComplete = async (task) => {
    await handleUpdateTask(task._id, { completed: !task.completed })
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed
    if (filter === 'active') return !task.completed
    if (filter === 'high') return task.priority === 'high'
    if (filter === 'medium') return task.priority === 'medium'
    if (filter === 'low') return task.priority === 'low'
    return true
  })

  return (
    <div className="dashboard">
      <Header user={user} onNavigate={() => navigate('/login')} />

      <div className="dashboard-container">
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1>My Tasks</h1>
            <p className="task-count">{filteredTasks.length} tasks</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="dashboard-layout">
            <div className="task-form-section">
              <h2>Add New Task</h2>
              <TaskForm onAddTask={handleAddTask} />
            </div>

            <div className="task-list-section">
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  All ({tasks.length})
                </button>
                <button
                  className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  Active ({tasks.filter(t => !t.completed).length})
                </button>
                <button
                  className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed ({tasks.filter(t => t.completed).length})
                </button>
                <button
                  className={`filter-btn ${filter === 'high' ? 'active' : ''}`}
                  onClick={() => setFilter('high')}
                >
                  High Priority
                </button>
              </div>

              <h2>Task List</h2>
              {loading ? (
                <p className="loading">Loading tasks...</p>
              ) : filteredTasks.length > 0 ? (
                <TaskList
                  tasks={filteredTasks}
                  onToggle={handleToggleComplete}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              ) : (
                <p className="empty-state">No tasks found. Create one to get started!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
