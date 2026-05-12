# Full Stack To-Do Application - Setup Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas connection string

### Step 1: Ensure Backend APIs are Running

**Terminal 1 - To-Do List REST API:**
```bash
cd "To-Do List REST API"
npm install  # if not already done
npm run dev
# Should see: "✓ Server running on http://localhost:5005"
```

**Terminal 2 - User Authentication API:**
```bash
cd "User Authentication API"
npm install  # if not already done
npm run dev
# Should see: "✓ Server running on http://localhost:5001"
```

### Step 2: Start React Frontend

**Terminal 3 - Frontend:**
```bash
cd "Full Stack To-Do Application"
npm install  # if not already done
npm run dev
# Should see: "VITE v... ready in ... ms"
# Open browser to http://localhost:3000
```

## Testing Workflow

### 1. Register a New User
1. Go to http://localhost:3000
2. Click "Create one"
3. Fill in the registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm: password123
4. Click "Create Account"
5. You should be redirected to Dashboard

### 2. Create Your First Task
1. On Dashboard, fill the "Add New Task" form:
   - Title: "Complete project"
   - Description: "Finish MEAN Stack To-Do app"
   - Priority: "High"
   - Due Date: (pick a date)
2. Click "Add Task"
3. Task appears in the task list below

### 3. Test All CRUD Operations

**Create:** ✓ Done above

**Read:** 
- View all tasks in the list
- Use filter buttons to view different categories

**Update:**
- Click the ✎ (edit) button on any task
- Change title, description, or priority
- Click "Save"

**Delete:**
- Click the ✕ (delete) button on any task
- Confirm the deletion

### 4. Test Authentication
1. Click "Logout" button in header
2. You should be redirected to login page
3. Click "Sign In" 
4. Use the credentials:
   - Email: john@example.com
   - Password: password123
5. Click "Sign In"
6. You should return to Dashboard

## Common Issues & Solutions

### Issue: "Cannot connect to API"
**Solution:**
1. Check if To-Do API is running on port 5005
2. Check MongoDB is connected
3. Open DevTools → Network tab to see actual error
4. Check .env file in To-Do API has correct MONGO_URI

### Issue: "Tasks not loading"
**Solution:**
1. Refresh the page (Ctrl+R)
2. Check browser console (F12) for errors
3. Verify JWT token in localStorage (DevTools → Application)
4. Clear localStorage and login again

### Issue: "Login keeps redirecting"
**Solution:**
1. Open DevTools → Application → Local Storage
2. Clear the "token" entry
3. Refresh page
4. Try logging in again

### Issue: Vite dev server not starting
**Solution:**
```bash
# Kill any process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :3000
kill -9 <PID>

# Then restart:
npm run dev
```

## API Endpoints Being Used

### Frontend → To-Do API (Port 5005)
```
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

### Frontend → Auth API (Port 5001)
```
POST   /api/auth/register
POST   /api/auth/login
```

## File Structure Reference

```
Frontend (React):
- src/pages/ → Login, Register, Dashboard pages
- src/components/ → Reusable UI components
- src/context/ → State management (AuthContext)
- src/services/ → API calls (api.js)
- src/styles/ → CSS for each component

Backend (Node.js):
To-Do API:
- routes/tasks.js → Task endpoints
- models/Task.js → Task schema
- controllers/ → Business logic

Auth API:
- routes/auth.js → Auth endpoints
- models/User.js → User schema
- controllers/authController.js → Auth logic
```

## Development Tips

### Hot Module Replacement (HMR)
- Vite automatically refreshes the page when you save files
- No need to manually refresh

### DevTools Console
- Errors and API responses visible in browser console (F12)
- Use console.log() for debugging

### Network Tab
- Check outgoing API requests
- See response data and status codes
- Useful for debugging API issues

### Local Storage
- JWT token stored in localStorage
- Available in DevTools → Application → Local Storage

## Production Build

To create optimized production build:

```bash
npm run build
# Creates dist/ folder with optimized files
npm run preview
# Preview production build locally
```

## Environment Configuration

No `.env` file needed for development (uses localhost defaults), but if you need custom settings:

### Frontend (create `.env` in project root if needed)
```
VITE_API_URL=http://localhost:5005/api
```

### Update src/services/api.js
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5005/api'
```

## Performance Tips

1. **Network:** Use DevTools Network tab to see API response times
2. **Console:** Check for JavaScript errors
3. **Bundle:** Use `npm run build` to see bundle size
4. **Lighthouse:** Run Lighthouse audit in DevTools

## Next Steps After Setup

1. ✅ Run all three services
2. ✅ Register and create tasks
3. ✅ Test CRUD operations
4. ✅ Try all filters
5. ✅ Check responsive design (resize browser)
6. ✅ Test on mobile (use DevTools device mode)

## Support Resources

- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- React Router: https://reactrouter.com
- Axios: https://axios-http.com
- Backend README files for API details

## Useful Commands

```bash
# Clear all npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check npm version
npm --version

# Update npm
npm install -g npm

# Start fresh development
npm run dev -- --host
# Access from other devices at http://your-ip:3000
```

Happy coding! 🚀
