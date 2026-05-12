const USERS_STORAGE_KEY = 'todo_app_users_v1'
const TASKS_STORAGE_KEY = 'todo_app_tasks_v1'

const createApiError = (message, status = 400) => {
  const error = new Error(message)
  error.response = { data: { error: message }, status }
  return error
}

const getUsers = () => {
  const stored = localStorage.getItem(USERS_STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

const setUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

const getTasks = () => {
  const stored = localStorage.getItem(TASKS_STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

const setTasks = (tasks) => {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
}

const generateId = () => {
  return window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

const createAuthResponse = (user) => ({
  data: {
    token: user.token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  }
})

export const authAPI = {
  register: (name, email, password) => {
    return new Promise((resolve, reject) => {
      const users = getUsers()
      const normalizedEmail = email.trim().toLowerCase()

      if (!name || !normalizedEmail || !password) {
        return reject(createApiError('Name, email, and password are required'))
      }

      if (password.length < 6) {
        return reject(createApiError('Password must be at least 6 characters'))
      }

      if (users.some((user) => user.email === normalizedEmail)) {
        return reject(createApiError('Email already registered', 409))
      }

      const user = {
        id: generateId(),
        name: name.trim(),
        email: normalizedEmail,
        password,
        token: generateId()
      }

      users.push(user)
      setUsers(users)
      resolve(createAuthResponse(user))
    })
  },

  login: (email, password) => {
    return new Promise((resolve, reject) => {
      const normalizedEmail = email.trim().toLowerCase()
      const users = getUsers()
      const user = users.find((u) => u.email === normalizedEmail)

      if (!user || user.password !== password) {
        return reject(createApiError('Invalid email or password', 401))
      }

      user.token = user.token || generateId()
      setUsers(users)
      resolve(createAuthResponse(user))
    })
  }
}

export const tasksAPI = {
  getAllTasks: () => {
    return new Promise((resolve) => {
      resolve({ data: getTasks() })
    })
  },

  getTaskById: (id) => {
    return new Promise((resolve, reject) => {
      const task = getTasks().find((t) => t._id === id)
      if (!task) {
        return reject(createApiError('Task not found', 404))
      }
      resolve({ data: task })
    })
  },

  createTask: (title, description, priority, dueDate) => {
    return new Promise((resolve) => {
      const tasks = getTasks()
      const task = {
        _id: generateId(),
        title,
        description,
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toISOString()
      }
      tasks.unshift(task)
      setTasks(tasks)
      resolve({ data: task })
    })
  },

  updateTask: (id, data) => {
    return new Promise((resolve, reject) => {
      const tasks = getTasks()
      const taskIndex = tasks.findIndex((t) => t._id === id)
      if (taskIndex === -1) {
        return reject(createApiError('Task not found', 404))
      }
      tasks[taskIndex] = { ...tasks[taskIndex], ...data }
      setTasks(tasks)
      resolve({ data: tasks[taskIndex] })
    })
  },

  deleteTask: (id) => {
    return new Promise((resolve, reject) => {
      const tasks = getTasks()
      const updatedTasks = tasks.filter((t) => t._id !== id)
      if (updatedTasks.length === tasks.length) {
        return reject(createApiError('Task not found', 404))
      }
      setTasks(updatedTasks)
      resolve({ data: {} })
    })
  }
}
