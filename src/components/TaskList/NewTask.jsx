import React from 'react'

const NewTask = ({ data, index, updateTaskStatus }) => {
    return (
        <div className='flex-shrink-0 h-full w-[340px] p-6 bg-[#2c2c2c] rounded-xl border border-gray-700 flex flex-col justify-between shadow-lg relative overflow-hidden group hover:border-blue-500/50 transition-all'>

            {/* Status Line */}
            <div className='absolute top-0 left-0 w-full h-1 bg-blue-500'></div>

            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='px-3 py-1 text-xs font-semibold bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30'>
                        {data.category}
                    </span>
                    <span className='text-xs text-gray-400 font-medium'>{data.taskDate}</span>
                </div>

                <h2 className='text-xl font-bold text-white mb-2 leading-tight'>{data.taskTitle}</h2>
                <p className='text-sm text-gray-400 line-clamp-4 leading-relaxed'>
                    {data.taskDescription}
                </p>
            </div>

            <div className='mt-6 pt-4 border-t border-gray-700'>
                <div className='flex justify-between items-center text-xs text-gray-500 mb-4'>
                    <span>By: {data.assignedBy || 'Admin'}</span>
                    <span>Team: {data.team || 'Unassigned'}</span>
                </div>

                <button
                    onClick={() => updateTaskStatus(index, 'active')}
                    className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2'
                >
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default React.memo(NewTask)