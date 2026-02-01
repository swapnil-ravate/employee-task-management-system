import React from 'react';

const LoadingSkeleton = ({ type = 'page' }) => {
    if (type === 'task') {
        return (
            <div className="flex-shrink-0 h-[300px] w-[300px] bg-[#2c2c2c] rounded-xl p-5 animate-pulse">
                <div className="flex justify-between items-center mb-6">
                    <div className="h-6 w-20 bg-gray-700 rounded"></div>
                    <div className="h-4 w-16 bg-gray-700 rounded"></div>
                </div>
                <div className="h-8 w-3/4 bg-gray-700 rounded mb-4"></div>
                <div className="h-4 w-full bg-gray-700 rounded mb-2"></div>
                <div className="h-4 w-5/6 bg-gray-700 rounded mb-8"></div>
                <div className="mt-auto">
                    <div className="h-10 w-24 bg-gray-700 rounded"></div>
                </div>
            </div>
        );
    }

    // Dashboard/Page Skeleton
    return (
        <div className="w-full min-h-screen bg-[#1c1c1c] p-6 animate-pulse">
            {/* Navbar Skeleton */}
            <div className="w-full h-16 bg-[#2c2c2c] rounded-md mb-8 flex items-center px-6 justify-between">
                <div className="h-8 w-32 bg-gray-700 rounded"></div>
                <div className="h-8 w-24 bg-gray-700 rounded"></div>
            </div>

            {/* Header/Stats Skeleton */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-32 bg-[#2c2c2c] rounded-xl"></div>
                ))}
            </div>

            {/* Task List Header */}
            <div className='h-8 w-48 bg-gray-700 rounded mb-6'></div>

            {/* Task List Skeleton */}
            <div className="flex gap-5 overflow-hidden">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex-shrink-0 h-[300px] w-[300px] bg-[#2c2c2c] rounded-xl p-5">
                        <div className="flex justify-between items-center mb-6">
                            <div className="h-6 w-20 bg-gray-700 rounded"></div>
                            <div className="h-4 w-16 bg-gray-700 rounded"></div>
                        </div>
                        <div className="h-8 w-3/4 bg-gray-700 rounded mb-4"></div>
                        <div className="h-4 w-full bg-gray-700 rounded mb-2"></div>
                        <div className="h-4 w-1/2 bg-gray-700 rounded"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LoadingSkeleton;
