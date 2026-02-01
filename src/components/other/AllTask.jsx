import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'
import EditTaskModal from './EditTaskModal'

const AllTask = () => {

  const { userData, setUserData } = useContext(AuthContext)
  const [expanded, setExpanded] = useState(null)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTask, setCurrentTask] = useState(null)
  const [currentEmployeeId, setCurrentEmployeeId] = useState(null)
  const [currentTaskIndex, setCurrentTaskIndex] = useState(null)


  const toggleExpand = (idx) => {
    setExpanded(expanded === idx ? null : idx)
  }

  const deleteTask = (employeeId, taskIndex) => {
    const data = [...userData]

    // Find employee
    const employee = data.find(e => e.id === employeeId)
    if (!employee) return

    // Remove task
    const removedTask = employee.tasks.splice(taskIndex, 1)[0]

    // Update counts
    if (removedTask.active) employee.taskCounts.active--
    if (removedTask.newTask) employee.taskCounts.newTask--
    if (removedTask.completed) employee.taskCounts.completed--
    if (removedTask.failed) employee.taskCounts.failed--

    setUserData(data)
    localStorage.setItem('employees', JSON.stringify(data))
    toast.info("Task Deleted 🗑️")
  }

  const openEditModal = (employeeId, taskIndex, task) => {
    setCurrentEmployeeId(employeeId)
    setCurrentTaskIndex(taskIndex)
    setCurrentTask(task)
    setIsModalOpen(true)
  }

  const handleUpdateTask = (updatedTaskDetails, newEmployeeId) => {
    const data = [...userData]
    const oldEmployee = data.find(e => e.id === currentEmployeeId)

    // 1. If assigned to the SAME employee
    if (currentEmployeeId === newEmployeeId) {
      // Just update details
      const task = oldEmployee.tasks[currentTaskIndex]
      Object.assign(task, updatedTaskDetails) // Merge updates
      toast.success("Task Updated Successfully! ✅")
    }
    // 2. If reassigned to a DIFFERENT employee
    else {
      // Remove from old employee
      const [taskToMove] = oldEmployee.tasks.splice(currentTaskIndex, 1)

      // Update old employee counts
      if (taskToMove.active) oldEmployee.taskCounts.active--
      if (taskToMove.newTask) oldEmployee.taskCounts.newTask--
      if (taskToMove.completed) oldEmployee.taskCounts.completed--
      if (taskToMove.failed) oldEmployee.taskCounts.failed--

      // Update task details
      Object.assign(taskToMove, updatedTaskDetails)

      // Reset status for the new employee? 
      // Logic: If reassigned, it should probably be treated as a "New Task" for the new person 
      // to ensure they see it and accept it. 
      // OR we typically keep the status. 
      // Let's reset to "New Task" to be safe and logical 
      // (Changing assignee usually means a fresh start on that task for them).
      taskToMove.newTask = true
      taskToMove.active = false
      taskToMove.completed = false
      taskToMove.failed = false

      // Add to new employee
      const newEmployee = data.find(e => e.id === newEmployeeId)
      newEmployee.tasks.push(taskToMove)

      // Update new employee counts
      newEmployee.taskCounts.newTask++

      toast.success(`Task Reassigned to ${newEmployee.firstName} ➡️`)
    }

    setUserData(data)
    localStorage.setItem('employees', JSON.stringify(data))
  }

  return (
    <div className='bg-[#1c1c1c] p-6 rounded-lg shadow-lg mt-5'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-2xl font-semibold text-white'>Task List</h2>
      </div>

      {/* Header Row */}
      <div className='bg-[#2c2c2c] py-3 px-4 flex justify-between rounded-t-lg mb-1 border-b border-gray-700'>
        <h2 className='text-sm font-semibold uppercase tracking-wider text-gray-400 w-1/5'>Employee</h2>
        <h3 className='text-sm font-semibold uppercase tracking-wider text-blue-400 w-1/5'>New Task</h3>
        <h5 className='text-sm font-semibold uppercase tracking-wider text-yellow-400 w-1/5'>Active</h5>
        <h5 className='text-sm font-semibold uppercase tracking-wider text-emerald-400 w-1/5'>Completed</h5>
        <h5 className='text-sm font-semibold uppercase tracking-wider text-red-400 w-1/5'>Failed</h5>
      </div>

      {/* List */}
      <div className='flex flex-col gap-2'>
        {userData && userData.map(function (elem, idx) {
          return (
            <div key={idx} className='border border-gray-700 rounded-lg overflow-hidden bg-[#222] hover:border-emerald-500 transition-all duration-300'>

              {/* Main Row */}
              <div
                onClick={() => toggleExpand(idx)}
                className='py-3 px-4 flex justify-between cursor-pointer hover:bg-[#2a2a2a] items-center transition-colors'
              >
                <h2 className='text-base font-medium w-1/5 text-white capitalize'>{elem.firstName}</h2>
                <h3 className='text-base font-bold w-1/5 text-blue-500'>{elem.taskCounts.newTask}</h3>
                <h5 className='text-base font-bold w-1/5 text-yellow-500'>{elem.taskCounts.active}</h5>
                <h5 className='text-base font-bold w-1/5 text-emerald-500'>{elem.taskCounts.completed}</h5>
                <h5 className='text-base font-bold w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
              </div>

              {/* Expanded Details */}
              {expanded === idx && (
                <div className='bg-[#1a1a1a] p-4 border-t border-gray-700 animate-fadeIn'>
                  <h4 className='text-sm text-gray-400 mb-3 flex items-center gap-2'>
                    <span className='w-2 h-2 rounded-full bg-emerald-500'></span>
                    Assigned Tasks
                  </h4>
                  {elem.tasks.length === 0 ? (
                    <p className='text-gray-500 text-sm italic'>No tasks assigned.</p>
                  ) : (
                    <div className='grid gap-3'>
                      {elem.tasks.map((task, tIdx) => (
                        <div key={tIdx} className='flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#2c2c2c] p-3 rounded-md border border-gray-700 hover:border-gray-600 transition-colors'>
                          <div className='w-full sm:w-2/3 mb-2 sm:mb-0'>
                            <div className='flex items-center gap-3 mb-1'>
                              <h5 className='text-white font-medium text-sm'>{task.taskTitle}</h5>
                              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${task.completed ? 'bg-emerald-500/20 text-emerald-500' :
                                task.failed ? 'bg-red-500/20 text-red-500' :
                                  task.active ? 'bg-yellow-500/20 text-yellow-500' : 'bg-blue-500/20 text-blue-500'
                                }`}>
                                {task.completed ? 'Completed' : task.failed ? 'Failed' : task.active ? 'Active' : 'New'}
                              </span>
                            </div>
                            <p className='text-xs text-gray-500'>{task.taskDate}</p>
                          </div>

                          <div className='flex gap-2'>
                            <button
                              onClick={() => openEditModal(elem.id, tIdx, task)}
                              className='bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded transition-colors'
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to delete this task?')) {
                                  deleteTask(elem.id, tIdx)
                                }
                              }}
                              className='bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded transition-colors'
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <EditTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={currentTask}
        employees={userData}
        currentEmployeeId={currentEmployeeId}
        onSave={handleUpdateTask}
      />
    </div>
  )
}

export default AllTask