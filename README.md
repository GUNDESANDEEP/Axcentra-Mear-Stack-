# Full Stack To-Do Application

A complete full-stack to-do application built with React frontend and localStorage for data persistence. Features user authentication, CRUD operations, task filtering, and a responsive UI.

## Features

✅ **User Authentication**
- Registration and login with localStorage
- Password validation
- Protected routes

✅ **CRUD Operations**
- Create new tasks
- Read/view all tasks
- Update task details (title, description, priority)
- Delete tasks
- Mark tasks as complete/incomplete

✅ **Advanced Features**
- Filter tasks by status (All, Active, Completed)
- Filter by priority (High, Medium, Low)
- Set due dates for tasks
- Responsive design for mobile and desktop
- Real-time task management

✅ **Tech Stack**
- **Frontend:** React 18, Vite, React Router, Axios
- **Storage:** Browser localStorage (no backend required)
- **Styling:** CSS3 with modern gradients and animations

## Prerequisites

- Node.js (v14 or higher)

## Installation & Setup

### 1. Install Dependencies

```bash
cd "Full Stack To-Do Application"
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The React app will run on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

## Deployment to GitHub Pages

This app is configured for easy deployment to GitHub Pages:

### Automatic Deployment (Recommended)

1. Push your code to GitHub (main branch)
2. Go to your repository Settings → Pages
3. Set source to "GitHub Actions"
4. The workflow will automatically build and deploy on every push

### Manual Deployment

```bash
npm run build
npm run preview  # Test locally first
```

Then upload the `dist/` folder contents to your GitHub Pages branch.

## Project Structure

```
Full Stack To-Do Application/
├── index.html                  # Entry HTML file
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
├── .github/workflows/          # GitHub Actions for deployment
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Main app component
│   ├── index.css               # Global styles
│   ├── App.css                 # App styles
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   └── Dashboard.jsx       # Main dashboard
│   ├── components/
│   │   ├── Header.jsx          # Header component
│   │   ├── TaskForm.jsx        # Add task form
│   │   ├── TaskList.jsx        # List of tasks
│   │   └── TaskItem.jsx        # Individual task item
│   ├── context/
│   │   └── AuthContext.jsx     # Auth state management
│   ├── services/
│   │   └── api.js              # localStorage API service
│   └── styles/
│       ├── Auth.css            # Auth pages styles
│       ├── Dashboard.css       # Dashboard styles
│       ├── TaskForm.css        # Form styles
│       ├── TaskList.css        # List styles
│       ├── TaskItem.css        # Task item styles
│       └── Header.css          # Header styles
└── README.md                   # This file
```

## How to Use

### 1. Register a New Account

- Click "Create one" on the login page
- Enter your name, email, and password
- Submit the form
- You'll be automatically logged in and redirected to dashboard

### 2. Create Tasks

- In the dashboard, fill out the task form:
  - **Task Title** (required)
  - **Description** (optional)
  - **Priority** (Low, Medium, High)
  - **Due Date** (optional)
- Click "Add Task"

### 3. Manage Tasks

- **Complete Task:** Click the checkbox to mark complete/incomplete
- **Edit Task:** Click the ✎ button to edit task details
- **Delete Task:** Click the ✕ button to delete (with confirmation)

### 4. Filter Tasks

Use the filter buttons to view:
- **All Tasks** - Display all tasks
- **Active** - Show only incomplete tasks
- **Completed** - Show only completed tasks
- **High Priority** - Show high priority tasks

### 5. Logout

Click the "Logout" button in the header to sign out

## Data Storage

This app uses browser localStorage for data persistence:
- User accounts are stored locally
- Tasks are stored locally
- Data persists between browser sessions
- No external database required

## Styling & UI

- **Color Scheme:** Purple gradient (#667eea to #764ba2)
- **Responsive:** Mobile-first design with breakpoints at 900px and 600px
- **Animations:** Smooth transitions and hover effects
- **Accessibility:** Semantic HTML and ARIA labels

## Error Handling

- Form validation for required fields
- User-friendly error messages
- Graceful loading states

## Features Overview

### Task Item
- Checkbox to toggle completion
- Title with strikethrough when complete
- Priority badge with color coding
- Due date display
- Edit and delete buttons

### Priority Colors
- 🔴 **High:** #ff6b6b (Red)
- 🟠 **Medium:** #ffa94d (Orange)
- 🟢 **Low:** #69db7c (Green)

### Responsive Design

**Desktop:**
- Left sidebar with form
- Right section with task list
- Full filter buttons

**Mobile:**
- Single column layout
- Form on top
- Tasks below
- Condensed buttons

## State Management

- **AuthContext:** Manages user login state and JWT token
- **Component State:** React hooks for form and task management

## Security

- JWT tokens stored securely in localStorage
- Tokens sent in Authorization header
- Protected routes prevent unauthorized access
- Password validation on registration

## Performance

- Vite for fast development and builds
- Lazy loading with React Router
- Optimized CSS with critical path rendering
- Efficient API calls with axios

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### "Cannot connect to API"
- Check if backend API is running on port 5005
- Verify MongoDB connection
- Check CORS settings in backend

### "Login page keeps reloading"
- Clear localStorage: Open DevTools → Application → Clear All
- Refresh the page
- Try registering a new account

### "Tasks not loading"
- Check if To-Do List REST API is running
- Verify JWT token is valid
- Check network tab in DevTools

## Future Enhancements

- Add note sharing with other users
- Collaborative task editing
- Task categories/projects
- Recurring tasks
- Task notifications/reminders
- Export tasks to PDF
- Dark mode
- Multi-language support
- Voice commands
- Integration with calendar apps

## Running All Services Together

### Terminal 1: To-Do List API
```bash
cd "To-Do List REST API"
npm run dev
# Runs on http://localhost:5005
```

### Terminal 2: User Authentication API
```bash
cd "User Authentication API"
npm run dev
# Runs on http://localhost:5001
```

### Terminal 3: React Frontend
```bash
cd "Full Stack To-Do Application"
npm run dev
# Runs on http://localhost:3000
```

## API Configuration

The frontend communicates with the backend at:
- **Base URL:** http://localhost:5005/api
- **Auth endpoints:** Uses User Authentication API when needed

To change the API URL, edit `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://your-api-url/api'
```

## Contributors

Created as part of MEAN Stack learning project

## License

MIT License - feel free to use this project for learning and personal projects

## Support

For issues or questions, check:
1. Backend API documentation
2. Browser console for errors
3. Network tab for API issues
4. README in backend API folders
