import React from 'react'

const AcceptTask = ({ data, index, updateTaskStatus }) => {
    return (
        <div className='flex-shrink-0 h-full w-[340px] p-6 bg-[#2c2c2c] rounded-xl border border-gray-700 flex flex-col justify-between shadow-lg relative overflow-hidden group hover:border-yellow-500/50 transition-all'>

            {/* Status Line */}
            <div className='absolute top-0 left-0 w-full h-1 bg-yellow-500'></div>

            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='px-3 py-1 text-xs font-semibold bg-yellow-500/20 text-yellow-500 rounded-full border border-yellow-500/30'>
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

                <div className='flex gap-3'>
                    <button
                        onClick={() => updateTaskStatus(index, 'completed')}
                        className='flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded-lg text-xs transition-colors'
                    >
                        Mark Completed
                    </button>
                    <button
                        onClick={() => updateTaskStatus(index, 'failed')}
                        className='flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg text-xs transition-colors'
                    >
                        Mark Failed
                    </button>
                </div>
            </div>
        </div>
    )
}

export default React.memo(AcceptTask)