import React from 'react';

const ErrorState = ({ message = "Something went wrong.", onReset }) => {
    const handleReset = () => {
        if (onReset) {
            onReset();
        } else {
            // Default fallback handling if no handler passed
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#1c1c1c] text-white p-4">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-3xl font-bold mb-2">Oops! Error Detected</h2>
            <p className="text-gray-400 mb-8 text-center max-w-md">
                {message} It seems like there is an issue with your local data.
            </p>
            <button
                onClick={handleReset}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
            >
                Reset Application Data
            </button>
        </div>
    );
};

export default ErrorState;
