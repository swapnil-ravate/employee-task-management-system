import React from 'react'

const FailedTask = ({ data }) => {
    return (
        <div className='flex-shrink-0 h-full w-[340px] p-6 bg-[#2c2c2c] rounded-xl border border-gray-700 flex flex-col justify-between shadow-lg relative overflow-hidden opacity-90 hover:opacity-100 transition-opacity'>

            {/* Status Line */}
            <div className='absolute top-0 left-0 w-full h-1 bg-red-500'></div>

            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='px-3 py-1 text-xs font-semibold bg-red-500/20 text-red-500 rounded-full border border-red-500/30'>
                        {data.category}
                    </span>
                    <span className='text-xs text-gray-400 font-medium'>{data.taskDate}</span>
                </div>

                <h2 className='text-xl font-bold text-white mb-2 leading-tight'>{data.taskTitle}</h2>
                <p className='text-sm text-gray-500 line-clamp-4 leading-relaxed'>
                    {data.taskDescription}
                </p>
            </div>

            <div className='mt-6 pt-4 border-t border-gray-700'>
                <div className='flex justify-between items-center text-xs text-gray-500 mb-2'>
                    <span>By: {data.assignedBy || 'Admin'}</span>
                    <span>Team: {data.team || 'Unassigned'}</span>
                </div>
                <div className='w-full bg-red-500/10 text-red-500 py-2 rounded-lg text-center text-sm font-bold border border-red-500/20'>
                    Failed
                </div>
            </div>
        </div>
    )
}

export default React.memo(FailedTask)