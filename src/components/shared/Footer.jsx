import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-[#1c1c1c] border-t border-gray-800 text-gray-400 py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                    {/* Platform Info */}
                    <div className="text-center md:text-left">
                        <h3 className="text-sm font-semibold text-emerald-500">TaskMaster</h3>
                        <p className="text-xs mt-1">
                            &copy; {new Date().getFullYear()} All rights reserved.
                        </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="text-center md:text-right">
                        <p className="text-xs font-medium">
                            Built with <span className="text-emerald-400">React</span> & <span className="text-sky-400">Tailwind</span>
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
