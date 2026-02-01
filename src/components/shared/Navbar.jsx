import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, CheckSquare, ListTodo, User, LogOut, PlusSquare, Home, Users, Briefcase } from 'lucide-react';

const Navbar = ({ userRole, userData, handleLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const toggleMenu = () => setIsOpen(!isOpen);

    const getNavLinks = () => {
        if (userRole === 'admin') {
            return [
                { name: 'Home', path: '/home', icon: <Home size={20} /> },
                { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
                { name: 'Employees', path: '/employees', icon: <Users size={20} /> },
                { name: 'Teams', path: '/teams', icon: <Briefcase size={20} /> },
                { name: 'Create Task', path: '/create-task', icon: <PlusSquare size={20} /> },
                // { name: 'All Tasks', path: '/all-tasks', icon: <ListTodo size={20} /> }, // Can be accessed via Dashboard
            ];
        } else {
            return [
                { name: 'Home', path: '/home', icon: <Home size={20} /> },
                { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
                { name: 'My Tasks', path: '/mytasks', icon: <CheckSquare size={20} /> },
                { name: 'Profile', path: '/profile', icon: <User size={20} /> },
            ];
        }
    };

    const onLogout = () => {
        handleLogout();
        navigate('/');
    };

    const links = getNavLinks();

    return (
        <nav className="bg-[#1c1c1c] border-b border-gray-800 text-white sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Left Side: Brand */}
                    <div className="flex-shrink-0 cursor-pointer" onClick={() => navigate('/dashboard')}>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                            TaskMaster
                        </h1>
                        <p className="text-xs text-gray-400">Corporate Edition</p>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {links.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                            ? 'bg-emerald-600 text-white'
                                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                        }`
                                    }
                                >
                                    {link.icon}
                                    {link.name}
                                </NavLink>
                            ))}
                            <button
                                onClick={onLogout}
                                className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
                            >
                                <LogOut size={20} />
                                Logout
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-[#1c1c1c] border-t border-gray-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {links.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-2 block px-3 py-2 rounded-md text-base font-medium ${isActive
                                        ? 'bg-emerald-600 text-white'
                                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                                    }`
                                }
                            >
                                {link.icon}
                                {link.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={onLogout}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-500/10 text-left"
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
