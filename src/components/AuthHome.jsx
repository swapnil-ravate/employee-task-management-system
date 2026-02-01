import React, { useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';
import { LayoutDashboard, CheckSquare, ListTodo, User, PlusSquare } from 'lucide-react';

const AuthHome = ({ userRole, loggedInUserData }) => {
    const navigate = useNavigate();
    const { userData: authData } = useContext(AuthContext); // Access full data for Admin stats

    // Compute Stats
    const stats = useMemo(() => {
        if (userRole === 'admin') {
            // Aggregate stats from all employees in authData
            if (!authData) return { active: 0, completed: 0, failed: 0, new: 0, total: 0 };
            return authData.reduce((acc, emp) => {
                acc.active += emp.taskCounts.active;
                acc.completed += emp.taskCounts.completed;
                acc.failed += emp.taskCounts.failed;
                acc.new += emp.taskCounts.newTask;
                acc.total += (emp.tasks?.length || 0);
                return acc;
            }, { active: 0, completed: 0, failed: 0, new: 0, total: 0 });
        } else {
            // Use loggedInUserData for employee
            return {
                active: loggedInUserData?.taskCounts?.active || 0,
                completed: loggedInUserData?.taskCounts?.completed || 0,
                failed: loggedInUserData?.taskCounts?.failed || 0,
                new: loggedInUserData?.taskCounts?.newTask || 0,
                total: loggedInUserData?.tasks?.length || 0
            };
        }
    }, [userRole, loggedInUserData, authData]);

    const userName = userRole === 'admin' ? 'Admin' : loggedInUserData?.firstName || 'User';

    return (
        <div className="p-8 max-w-7xl mx-auto text-white">
            {/* Welcome Section */}
            <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-2">
                        Welcome back, <span className="text-emerald-500">{userName}</span>! 👋
                    </h1>
                    <p className="text-gray-400">Here's what's happening today.</p>
                </div>
                <div className="px-4 py-2 bg-[#2c2c2c] rounded-full border border-gray-700 text-sm font-medium capitalize flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${userRole === 'admin' ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                    {userRole}
                </div>
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {[
                    { label: "Total Tasks", value: stats.total, color: "text-blue-400", border: "border-blue-500/20", bg: "bg-blue-500/10" },
                    { label: "Active", value: stats.active, color: "text-yellow-400", border: "border-yellow-500/20", bg: "bg-yellow-500/10" },
                    { label: "Completed", value: stats.completed, color: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
                    { label: "Failed", value: stats.failed, color: "text-red-400", border: "border-red-500/20", bg: "bg-red-500/10" }
                ].map((stat, idx) => (
                    <div key={idx} className={`p-6 rounded-xl border ${stat.border} ${stat.bg} transition-all hover:scale-105`}>
                        <h3 className={`text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</h3>
                        <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Action & Navigation Grid */}
            <h2 className="text-xl font-bold mb-6 text-gray-200">Quick Actions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Dashboard Card - Common */}
                <div
                    onClick={() => navigate('/dashboard')}
                    className="group cursor-pointer p-6 bg-[#1c1c1c] rounded-xl border border-gray-800 hover:border-emerald-500/50 hover:bg-[#27272a] transition-all"
                >
                    <div className="w-12 h-12 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <LayoutDashboard size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Main Dashboard</h3>
                    <p className="text-sm text-gray-400">View detailed analytics and full task lists.</p>
                </div>

                {/* Role Specific Actions */}
                {userRole === 'admin' ? (
                    <>
                        <div
                            onClick={() => navigate('/create-task')}
                            className="group cursor-pointer p-6 bg-[#1c1c1c] rounded-xl border border-gray-800 hover:border-emerald-500/50 hover:bg-[#27272a] transition-all"
                        >
                            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <PlusSquare size={24} />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Create Task</h3>
                            <p className="text-sm text-gray-400">Assign new work to employees.</p>
                        </div>
                        <div
                            onClick={() => navigate('/all-tasks')}
                            className="group cursor-pointer p-6 bg-[#1c1c1c] rounded-xl border border-gray-800 hover:border-emerald-500/50 hover:bg-[#27272a] transition-all"
                        >
                            <div className="w-12 h-12 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <ListTodo size={24} />
                            </div>
                            <h3 className="text-lg font-bold mb-2">View All Tasks</h3>
                            <p className="text-sm text-gray-400">Manage and monitor all assignments.</p>
                        </div>
                    </>
                ) : (
                    <>
                        <div
                            onClick={() => navigate('/mytasks')}
                            className="group cursor-pointer p-6 bg-[#1c1c1c] rounded-xl border border-gray-800 hover:border-emerald-500/50 hover:bg-[#27272a] transition-all"
                        >
                            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <CheckSquare size={24} />
                            </div>
                            <h3 className="text-lg font-bold mb-2">My Tasks</h3>
                            <p className="text-sm text-gray-400">Check your pending and active work.</p>
                        </div>
                        <div
                            onClick={() => navigate('/profile')}
                            className="group cursor-pointer p-6 bg-[#1c1c1c] rounded-xl border border-gray-800 hover:border-emerald-500/50 hover:bg-[#27272a] transition-all"
                        >
                            <div className="w-12 h-12 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <User size={24} />
                            </div>
                            <h3 className="text-lg font-bold mb-2">My Profile</h3>
                            <p className="text-sm text-gray-400">View your stats and account info.</p>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
};

export default AuthHome;
