import React, { useState } from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import AdminStats from './AdminStats'
import CreateEmployee from '../other/CreateEmployee'

const AdminDashboard = (props) => {
    const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)
    const [isCreateEmployeeOpen, setIsCreateEmployeeOpen] = useState(false)

    return (
        <div className='h-full w-full p-7'>
            <Header />
            <AdminStats />

            <div className='flex justify-end mt-4 gap-4'>
                <button
                    onClick={() => setIsCreateEmployeeOpen(true)}
                    className='bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all flex items-center gap-2'
                >
                    <span className='text-xl'>+</span> Create Employee
                </button>
                <button
                    onClick={() => setIsCreateTaskOpen(true)}
                    className='bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition-all flex items-center gap-2'
                >
                    <span className='text-xl'>+</span> Create New Task
                </button>
            </div>

            <div className='w-full mt-5'>
                <AllTask />
            </div>

            {/* Create Task Modal */}
            {isCreateTaskOpen && (
                <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                    <div className='bg-[#1c1c1c] w-full max-w-2xl rounded-xl shadow-2xl border border-gray-700 max-h-[90vh] overflow-y-auto relative'>
                        <button
                            onClick={() => setIsCreateTaskOpen(false)}
                            className='absolute top-4 right-4 text-gray-400 hover:text-white transition-colors'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className='p-2'>
                            <CreateTask closeModal={() => setIsCreateTaskOpen(false)} />
                        </div>
                    </div>
                </div>
            )}

            {/* Create Employee Modal */}
            {isCreateEmployeeOpen && (
                <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                    <div className='bg-[#1c1c1c] w-full max-w-md rounded-xl shadow-2xl border border-gray-700 max-h-[90vh] overflow-y-auto relative'>
                        <button
                            onClick={() => setIsCreateEmployeeOpen(false)}
                            className='absolute top-4 right-4 text-gray-400 hover:text-white transition-colors'
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className='p-2'>
                            <CreateEmployee closeModal={() => setIsCreateEmployeeOpen(false)} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminDashboard