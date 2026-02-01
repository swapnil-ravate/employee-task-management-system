import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AdminStats = () => {
    const { userData } = useContext(AuthContext)

    const totalNew = userData ? userData.reduce((acc, curr) => acc + curr.taskCounts.newTask, 0) : 0
    const totalActive = userData ? userData.reduce((acc, curr) => acc + curr.taskCounts.active, 0) : 0
    const totalCompleted = userData ? userData.reduce((acc, curr) => acc + curr.taskCounts.completed, 0) : 0
    const totalFailed = userData ? userData.reduce((acc, curr) => acc + curr.taskCounts.failed, 0) : 0

    return (
        <div className='flex flex-wrap justify-between gap-5 my-5'>
            <div className='rounded-xl w-full sm:w-[45%] lg:w-[22%] py-6 px-9 bg-[#1c1c1c] border-l-4 border-blue-500 shadow-lg hover:shadow-blue-500/20 transition-all'>
                <h2 className='text-3xl font-bold text-blue-500'>{totalNew}</h2>
                <h3 className='text-xl font-medium text-gray-400 mt-1'>New Tasks</h3>
            </div>
            <div className='rounded-xl w-full sm:w-[45%] lg:w-[22%] py-6 px-9 bg-[#1c1c1c] border-l-4 border-yellow-500 shadow-lg hover:shadow-yellow-500/20 transition-all'>
                <h2 className='text-3xl font-bold text-yellow-500'>{totalActive}</h2>
                <h3 className='text-xl font-medium text-gray-400 mt-1'>Active Tasks</h3>
            </div>
            <div className='rounded-xl w-full sm:w-[45%] lg:w-[22%] py-6 px-9 bg-[#1c1c1c] border-l-4 border-emerald-500 shadow-lg hover:shadow-emerald-500/20 transition-all'>
                <h2 className='text-3xl font-bold text-emerald-500'>{totalCompleted}</h2>
                <h3 className='text-xl font-medium text-gray-400 mt-1'>Completed</h3>
            </div>
            <div className='rounded-xl w-full sm:w-[45%] lg:w-[22%] py-6 px-9 bg-[#1c1c1c] border-l-4 border-red-500 shadow-lg hover:shadow-red-500/20 transition-all'>
                <h2 className='text-3xl font-bold text-red-500'>{totalFailed}</h2>
                <h3 className='text-xl font-medium text-gray-400 mt-1'>Failed</h3>
            </div>
        </div>
    )
}

export default AdminStats
