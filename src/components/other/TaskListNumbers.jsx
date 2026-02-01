import React from 'react'

const TaskListNumbers = ({ data }) => {
    return (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 mt-10'>

            <div className='rounded-xl p-5 bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 shadow-lg backdrop-blur-sm'>
                <h2 className='text-4xl font-bold text-blue-400'>{data.taskCounts.newTask}</h2>
                <h3 className='text-lg mt-2 font-medium text-gray-300'>New Tasks</h3>
            </div>

            <div className='rounded-xl p-5 bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border border-yellow-500/20 shadow-lg backdrop-blur-sm'>
                <h2 className='text-4xl font-bold text-yellow-400'>{data.taskCounts.active}</h2>
                <h3 className='text-lg mt-2 font-medium text-gray-300'>Active</h3>
            </div>

            <div className='rounded-xl p-5 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 shadow-lg backdrop-blur-sm'>
                <h2 className='text-4xl font-bold text-emerald-400'>{data.taskCounts.completed}</h2>
                <h3 className='text-lg mt-2 font-medium text-gray-300'>Completed</h3>
            </div>

            <div className='rounded-xl p-5 bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/20 shadow-lg backdrop-blur-sm'>
                <h2 className='text-4xl font-bold text-red-400'>{data.taskCounts.failed}</h2>
                <h3 className='text-lg mt-2 font-medium text-gray-300'>Failed</h3>
            </div>
        </div>
    )
}

export default React.memo(TaskListNumbers)