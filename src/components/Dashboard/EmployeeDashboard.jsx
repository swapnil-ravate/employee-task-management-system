import React, { useContext, useState, useEffect } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'

const EmployeeDashboard = (props) => {

  const { userData, setUserData } = useContext(AuthContext)
  const [currentEmployee, setCurrentEmployee] = useState(props.data)

  useEffect(() => {
    if (userData) {
      const employee = userData.find(emp => emp.id === props.data.id)
      if (employee) {
        setCurrentEmployee(employee)
      }
    }
  }, [userData, props.data.id])

  const updateTaskStatus = React.useCallback((taskIndex, status) => {
    setUserData(prevData => {
      const data = [...prevData]
      // Find current logged in user in the main data array
      const currentUserIndex = data.findIndex(emp => emp.id === props.data.id)

      if (currentUserIndex === -1) return prevData

      const currentEmployeeData = data[currentUserIndex]
      const task = currentEmployeeData.tasks[taskIndex]

      // Update task status
      if (status === 'active') {
        task.active = true
        task.newTask = false
        task.completed = false
        task.failed = false
        currentEmployeeData.taskCounts.active++
        currentEmployeeData.taskCounts.newTask--
        toast.success("Task Accepted! Let's get to work! 🚀")
      } else if (status === 'completed') {
        task.completed = true
        task.active = false
        task.newTask = false
        task.failed = false
        currentEmployeeData.taskCounts.completed++
        currentEmployeeData.taskCounts.active--
        toast.success("Task Completed! Great job! 🎉")
      } else if (status === 'failed') {
        task.failed = true
        task.active = false
        task.newTask = false
        task.completed = false
        currentEmployeeData.taskCounts.failed++
        currentEmployeeData.taskCounts.active--
        toast.info("Task Marked as Failed ⚠️")
      }

      // Update local storage for persistence across reloads
      localStorage.setItem('employees', JSON.stringify(data))

      return data
    })
  }, [props.data.id, setUserData])

  return (
    <div className='p-10 bg-[#1C1C1C] h-full min-h-screen'>
      <Header data={currentEmployee} />

      {/* Team Banner */}
      <div className='mt-6 p-6 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 flex justify-between items-center shadow-lg'>
        <div>
          <h2 className='text-gray-400 text-sm font-medium uppercase tracking-wider'>Your Department</h2>
          <h1 className='text-3xl font-bold text-white mt-1'>{currentEmployee.team || 'Unassigned'}</h1>
        </div>
        <div className='h-12 w-12 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-xl border border-blue-500/30'>
          {currentEmployee.team ? currentEmployee.team.charAt(0) : 'U'}
        </div>
      </div>

      <TaskListNumbers data={currentEmployee} />
      <TaskList data={currentEmployee} updateTaskStatus={updateTaskStatus} />
    </div>
  )
}

export default EmployeeDashboard