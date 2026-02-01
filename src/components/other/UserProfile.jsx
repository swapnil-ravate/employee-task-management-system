import React from 'react';

const UserProfile = ({ userData, userRole }) => {
    // Safe destructuring with default values
    const { firstName = 'User', email = '', taskCounts = {} } = userData || {};
    const { active = 0, newTask = 0, completed = 0, failed = 0 } = taskCounts;

    const totalTasks = active + newTask + completed + failed;

    return (
        <div className='p-10 bg-[#1C1C1C] text-white min-h-screen'>
            <div className='max-w-2xl mx-auto bg-[#1c1c1c] p-8 rounded-xl border border-gray-800 shadow-xl'>
                <h2 className='text-3xl font-bold mb-6 text-emerald-500'>Profile</h2>

                {/* User Details */}
                <div className='space-y-4 mb-8'>
                    <div className='flex items-center gap-4 bg-[#2c2c2c] p-4 rounded-lg'>
                        <div className='text-gray-400 w-24'>Name</div>
                        <div className='text-xl font-medium'>{firstName}</div>
                    </div>
                    <div className='flex items-center gap-4 bg-[#2c2c2c] p-4 rounded-lg'>
                        <div className='text-gray-400 w-24'>Email</div>
                        <div className='text-xl font-medium'>{email}</div>
                    </div>
                    <div className='flex items-center gap-4 bg-[#2c2c2c] p-4 rounded-lg'>
                        <div className='text-gray-400 w-24'>Role</div>
                        <div className='text-xl font-medium capitalize'>{userRole}</div>
                    </div>
                    {userRole === 'employee' && (
                        <div className='flex items-center gap-4 bg-[#2c2c2c] p-4 rounded-lg'>
                            <div className='text-gray-400 w-24'>Team</div>
                            <div className='text-xl font-medium'>{userData.team || 'Unassigned'}</div>
                        </div>
                    )}
                </div>

                {/* Task Statistics */}
                <div className='grid grid-cols-2 gap-4'>
                    <div className='bg-[#2c2c2c] p-4 rounded-lg text-center border border-gray-700'>
                        <h3 className='text-gray-400 text-sm uppercase tracking-wider'>Total Tasks</h3>
                        <p className='text-3xl font-bold text-white mt-2'>{totalTasks}</p>
                    </div>
                    <div className='bg-[#2c2c2c] p-4 rounded-lg text-center border-l-4 border-blue-500'>
                        <h3 className='text-gray-400 text-sm uppercase tracking-wider'>New</h3>
                        <p className='text-3xl font-bold text-blue-500 mt-2'>{newTask}</p>
                    </div>
                    <div className='bg-[#2c2c2c] p-4 rounded-lg text-center border-l-4 border-yellow-500'>
                        <h3 className='text-gray-400 text-sm uppercase tracking-wider'>Active</h3>
                        <p className='text-3xl font-bold text-yellow-500 mt-2'>{active}</p>
                    </div>
                    <div className='bg-[#2c2c2c] p-4 rounded-lg text-center border-l-4 border-green-500'>
                        <h3 className='text-gray-400 text-sm uppercase tracking-wider'>Completed</h3>
                        <p className='text-3xl font-bold text-green-500 mt-2'>{completed}</p>
                    </div>
                    <div className='bg-[#2c2c2c] p-4 rounded-lg text-center border-l-4 border-red-500'>
                        <h3 className='text-gray-400 text-sm uppercase tracking-wider'>Failed</h3>
                        <p className='text-3xl font-bold text-red-500 mt-2'>{failed}</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserProfile;
