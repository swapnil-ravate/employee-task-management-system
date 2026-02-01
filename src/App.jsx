import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/shared/Navbar';
import CreateTask from './components/other/CreateTask';
import AllTask from './components/other/AllTask';
import Employees from './components/other/Employees';
import Teams from './components/other/Teams';
import TaskList from './components/TaskList/TaskList';
import Footer from './components/shared/Footer';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import UserProfile from './components/other/UserProfile';
import LoadingSkeleton from './components/shared/LoadingSkeleton';
import ErrorState from './components/other/ErrorState';
import Home from './components/Home';
import AuthHome from './components/AuthHome';

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const { userData, setUserData } = useContext(AuthContext)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      const loggedInUser = localStorage.getItem('loggedInUser')

      if (loggedInUser) {
        const userData = JSON.parse(loggedInUser)
        if (userData) {
          setUser(userData.role)
          setLoggedInUserData(userData.data)
        } else {
          localStorage.removeItem('loggedInUser')
        }
      }
    } catch (err) {
      console.error("Critical: Corrupted user data");
      setError("User data is corrupted.")
    } finally {
      setTimeout(() => setLoading(false), 500)
    }

  }, [])

  if (loading) {
    return <LoadingSkeleton type="page" />
  }

  if (error) {
    return <ErrorState message={error} onReset={() => { localStorage.clear(); window.location.reload() }} />
  }


  const handleLogin = (email, password) => {
    if (email == 'admin@me.com' && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
      toast.success("Welcome back, Admin! 👋")
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        toast.success(`Welcome back, ${employee.firstName}! 👋`)
      } else {
        toast.error("Invalid Credentials ❌")
      }
    }
    else {
      toast.error("Invalid Credentials ❌")
    }
  }

  const handleLogout = () => {
    setUser(null)
    setLoggedInUserData(null)
    localStorage.removeItem('loggedInUser')
    toast.info("Logged out successfully")
  }

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={!user ? <Login handleLogin={handleLogin} /> : <Navigate to="/home" />} />

        {/* Protected Routes Layout */}
        <Route element={
          user ? (
            <div className="flex flex-col min-h-screen bg-[#1c1c1c]">
              <Navbar userRole={user} userData={loggedInUserData} handleLogout={handleLogout} />
              <div className="flex-grow">
                <Outlet />
              </div>
              <Footer />
            </div>
          ) : <Navigate to="/login" />
        }>
          {/* Authenticated Home */}
          <Route path="/home" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin', 'employee']}>
              <AuthHome userRole={user} loggedInUserData={loggedInUserData} />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin', 'employee']}>
              {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />}
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/create-task" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin']}>
              <div className='w-full p-7'><CreateTask /></div>
            </ProtectedRoute>
          } />
          <Route path="/all-tasks" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin']}>
              <div className='w-full p-7'><AllTask /></div>
            </ProtectedRoute>
          } />

          <Route path="/employees" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin']}>
              <Employees />
            </ProtectedRoute>
          } />

          <Route path="/teams" element={
            <ProtectedRoute userRole={user} allowedRoles={['admin']}>
              <Teams />
            </ProtectedRoute>
          } />

          {/* Employee Routes */}
          <Route path="/mytasks" element={
            <ProtectedRoute userRole={user} allowedRoles={['employee']}>
              <div className='p-10 bg-[#1C1C1C]'><TaskList data={loggedInUserData} /></div>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute userRole={user} allowedRoles={['employee']}>
              <UserProfile userData={loggedInUserData} userRole={user} />
            </ProtectedRoute>
          } />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  )
}

export default App