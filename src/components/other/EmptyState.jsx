import React from 'react'

const EmptyState = ({
    icon = "📭",
    title = "No Tasks Assigned",
    message = "You currently have no tasks on your list. Sit back, relax, or ask your admin for new assignments!"
}) => {
    return (
        <div className='w-full h-full flex flex-col items-center justify-center text-center p-10 mt-10 rounded-xl bg-[#1c1c1c] border border-gray-800 shadow-lg'>
            <div className="text-6xl mb-4">{icon}</div>
            <h2 className='text-2xl font-bold text-gray-200 mb-2'>{title}</h2>
            <p className='text-gray-400 text-sm max-w-sm'>
                {message}
            </p>
        </div>
    )
}

export default EmptyState
