import React from 'react'
import { Link, Navigate } from 'react-router-dom'

const Home = ({ user }) => {

    if (user) {
        return <Navigate to="/dashboard" />
    }

    return (
        <div className="min-h-screen bg-[#111] text-white font-sans selection:bg-emerald-500/30">
            {/* Navbar Placeholder - specific to Home if needed, or just let the main one handle it (but main one is auth only per user request constraints). 
                User asked for "The Home page must be public". 
                We will build a simple transparent header or just let the content speak.
            */}
            <header className="fixed w-full top-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-[#111] to-transparent pointer-events-none">
                <div className="pointer-events-auto">
                    <h1 className="text-2xl font-bold tracking-tighter text-emerald-500">EMS</h1>
                </div>
                <div className="pointer-events-auto">
                    <Link to="/login" className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium transition-all shadow-[0_0_15px_rgba(5,150,105,0.4)]">
                        Login
                    </Link>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#111] to-[#111] -z-10"></div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    Employee Task Management
                </h1>
                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                    Streamline workflow, track progress, and boost productivity with our role-based management system.
                </p>
                <Link to="/login" className="group relative px-8 py-4 bg-emerald-600 rounded-lg font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(5,150,105,0.3)]">
                    <span className="relative z-10 text-white">Login to Dashboard</span>
                </Link>
            </section>

            {/* How It Works */}
            <section className="py-20 px-6 bg-[#18181b]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald-400">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: "01", title: "Assign Tasks", desc: "Admins create and assign specific tasks to employees with deadlines." },
                            { step: "02", title: "Work & Update", desc: "Employees see their tasks, mark them as active, completed, or failed." },
                            { step: "03", title: "Track Progress", desc: "Real-time dashboard updates allow for seamless monitoring of all activities." }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-[#27272a] p-8 rounded-xl border border-gray-800 hover:border-emerald-500/50 transition-colors">
                                <span className="text-5xl font-bold text-emerald-800/20 mb-4 block">{item.step}</span>
                                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Role Overview */}
            <section className="py-20 px-6 bg-[#111]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-emerald-400">Role Capabilities</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1c1c1c] to-[#111] border border-gray-800">
                            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
                                <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span> Admin
                            </h3>
                            <ul className="space-y-4 text-gray-400">
                                <li>• Create and assign new tasks</li>
                                <li>• Overview of all employee performance</li>
                                <li>• Manage total task counts (New, Active, Completed, Failed)</li>
                                <li>• Global dashboard view</li>
                            </ul>
                        </div>
                        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1c1c1c] to-[#111] border border-gray-800">
                            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
                                <span className="w-3 h-3 bg-emerald-500 rounded-full mr-3"></span> Employee
                            </h3>
                            <ul className="space-y-4 text-gray-400">
                                <li>• View personal task list</li>
                                <li>• Update task status (Accept, Queue, Optimize)</li>
                                <li>• Track individual performance metrics</li>
                                <li>• Secure unique login access</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Highlights */}
            <section className="py-20 px-6 bg-[#18181b]">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-emerald-400">Why Choose EMS?</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {["Real-time Updates", "Responsive Design", "Secure Authentication", "Simple Interface", "Task History"].map((feat, idx) => (
                            <span key={idx} className="px-6 py-3 bg-[#27272a] rounded-full text-gray-300 font-medium border border-gray-700">
                                {feat}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Demo Credentials */}
            <section className="py-20 px-6 bg-[#111] border-t border-gray-900">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-2xl font-bold mb-8 text-white">Try It Out</h2>
                    <div className="inline-flex flex-col md:flex-row gap-8 bg-[#27272a] p-8 rounded-xl border border-dashed border-gray-700">
                        <div className="text-left">
                            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Admin Access</p>
                            <p className="text-white font-mono bg-black/30 px-3 py-1 rounded">admin@me.com</p>
                            <p className="text-white font-mono bg-black/30 px-3 py-1 rounded mt-2">123</p>
                        </div>
                        <div className="hidden md:block w-px bg-gray-700"></div>
                        <div className="text-left">
                            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Employee Access</p>
                            <p className="text-white font-mono bg-black/30 px-3 py-1 rounded">employee1@example.com</p>
                            <p className="text-white font-mono bg-black/30 px-3 py-1 rounded mt-2">123</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="py-8 text-center text-gray-600 text-sm bg-black">
                <p>&copy; {new Date().getFullYear()} Employee Task Management System. Built with React & Tailwind.</p>
            </footer>
        </div>
    )
}

export default Home
