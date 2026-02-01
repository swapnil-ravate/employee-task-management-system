import React, { useState, useEffect } from 'react'

const EditTaskModal = ({ isOpen, onClose, task, employees, currentEmployeeId, onSave }) => {
    const [editedTask, setEditedTask] = useState({
        taskTitle: '',
        taskDescription: '',
        taskDate: '',
        category: ''
    })
    const [assignedTo, setAssignedTo] = useState('')

    useEffect(() => {
        if (task) {
            setEditedTask({
                taskTitle: task.taskTitle,
                taskDescription: task.taskDescription,
                taskDate: task.taskDate,
                category: task.category
            })
            setAssignedTo(currentEmployeeId)
        }
    }, [task, currentEmployeeId])

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(editedTask, assignedTo)
        onClose()
    }

    return (
        <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
            <div className='bg-[#1c1c1c] p-7 rounded-xl w-[90%] max-w-lg border border-emerald-500 shadow-2xl relative'>
                <button
                    onClick={onClose}
                    className='absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold'
                >
                    &times;
                </button>
                <h2 className='text-2xl font-bold text-white mb-6'>Edit Task</h2>

                <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Task Title</label>
                        <input
                            value={editedTask.taskTitle}
                            onChange={(e) => setEditedTask({ ...editedTask, taskTitle: e.target.value })}
                            className='w-full text-sm py-2 px-3 rounded bg-[#2c2c2c] border border-gray-600 text-white focus:border-emerald-500 outline-none'
                            type="text"
                            required
                        />
                    </div>

                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Description</label>
                        <textarea
                            value={editedTask.taskDescription}
                            onChange={(e) => setEditedTask({ ...editedTask, taskDescription: e.target.value })}
                            className='w-full text-sm py-2 px-3 rounded bg-[#2c2c2c] border border-gray-600 text-white focus:border-emerald-500 outline-none resize-none h-24'
                            required
                        ></textarea>
                    </div>

                    <div className='flex gap-4'>
                        <div className='w-1/2'>
                            <label className='text-sm text-gray-300 mb-1 block'>Date</label>
                            <input
                                value={editedTask.taskDate}
                                onChange={(e) => setEditedTask({ ...editedTask, taskDate: e.target.value })}
                                className='w-full text-sm py-2 px-3 rounded bg-[#2c2c2c] border border-gray-600 text-white focus:border-emerald-500 outline-none'
                                type="date"
                                required
                            />
                        </div>
                        <div className='w-1/2'>
                            <label className='text-sm text-gray-300 mb-1 block'>Category</label>
                            <input
                                value={editedTask.category}
                                onChange={(e) => setEditedTask({ ...editedTask, category: e.target.value })}
                                className='w-full text-sm py-2 px-3 rounded bg-[#2c2c2c] border border-gray-600 text-white focus:border-emerald-500 outline-none'
                                type="text"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Assign To</label>
                        <select
                            value={assignedTo}
                            onChange={(e) => setAssignedTo(Number(e.target.value))}
                            className='w-full text-sm py-2 px-3 rounded bg-[#2c2c2c] border border-gray-600 text-white focus:border-emerald-500 outline-none'
                        >
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.firstName}</option>
                            ))}
                        </select>
                    </div>

                    <button className='bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded mt-4 transition-colors'>
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    )
}

export default EditTaskModal
