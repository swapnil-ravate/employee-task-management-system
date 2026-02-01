import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'

const CreateTask = (props) => {

    const { userData, setUserData } = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        if (!taskTitle || !taskDate || !asignTo || !category || !taskDescription) {
            toast.warn("Please fill all fields! ⚠️")
            return
        }

        const newTask = { taskTitle, taskDescription, taskDate, category, active: false, newTask: true, failed: false, completed: false }

        const data = [...userData]

        let found = false
        data.forEach(function (elem) {
            // Check matching first name - strictly ideally we should use ID but limiting scope of change
            if (asignTo == elem.firstName) {
                // ADDED: Inject Team and AssignedBy metadata
                // We use the employee's current team for the task.
                newTask.team = elem.team || 'Unassigned'
                newTask.assignedBy = 'Admin'

                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
                found = true
            }
        })

        if (found) {
            setUserData(data)
            localStorage.setItem('employees', JSON.stringify(data))
            toast.success("Task Created Successfully! ✅")

            setTaskTitle('')
            setCategory('')
            setAsignTo('')
            setTaskDate('')
            setTaskDescription('')

            if (props.closeModal) {
                props.closeModal()
            }
        } else {
            toast.error("Employee not found! ❌")
        }
    }

    return (
        <div className='p-6 bg-[#1c1c1c] mt-5 rounded-lg shadow-lg'>
            <h2 className='text-2xl font-semibold mb-6 text-gray-100'>Create New Task</h2>
            <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between gap-y-4'>

                {/* Left Column */}
                <div className='w-full md:w-[48%] flex flex-col gap-4'>
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Task Title</label>
                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                            type="text"
                            placeholder='e.g., Make a UI design'
                        />
                    </div>
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Date</label>
                        <input
                            value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                            type="date"
                        />
                    </div>
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Assign to</label>
                        <select
                            value={asignTo}
                            onChange={(e) => setAsignTo(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500 cursor-pointer'
                        >
                            <option value="" disabled>Select Employee</option>
                            {userData && userData.map((e) => (
                                <option key={e.id} value={e.firstName}>{e.firstName} {e.team ? `(${e.team})` : ''} - {e.email}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Category</label>
                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                            type="text"
                            placeholder='e.g., Design, Dev, Marketing'
                        />
                    </div>
                </div>

                {/* Right Column */}
                <div className='w-full md:w-[48%] flex flex-col gap-4'>
                    <div className='flex flex-col h-full'>
                        <label className='text-sm text-gray-300 mb-1 block'>Description</label>
                        <textarea
                            value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                            className='w-full flex-grow min-h-[180px] text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500 resize-none'
                            placeholder='Detailed description of the task...'
                        ></textarea>
                    </div>
                    <button className='bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 px-5 rounded transition-all duration-200 shadow-md hover:shadow-lg mt-auto'>
                        Create Task
                    </button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask