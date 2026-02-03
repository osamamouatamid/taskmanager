import React from 'react'
import './index.css'
import {  Routes, Route, BrowserRouter} from 'react-router-dom' 
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import PrivateRoute from './routes/PrivateRoute'
import Dashboard from './pages/Admin/Dashboard'
import ManageTasks from './pages/Admin/ManageTasks'
import CreateTask from './pages/Admin/CreateTask'
import ManageUsers from './pages/Admin/ManageUsers'
import MyTasks from './pages/User/MyTasks'
import ViewTaskDetails from './pages/User/ViewTaskDetails'
import UserDashboard from './pages/User/UserDashboard'
function App() {


  return (
<>
<h1>Task Manager</h1>
      <BrowserRouter>
      <Routes>
      
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/tasks" element={<ManageTasks />} />
        <Route path="/admin/create-task" element={<CreateTask />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        </Route>
        
        <Route element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/my-tasks" element={<MyTasks />} />
        <Route path="/user/my-tasks/:id" element={<ViewTaskDetails />} />
        </Route>
      </Routes>
      </BrowserRouter>

</>
  )


}

export default App
