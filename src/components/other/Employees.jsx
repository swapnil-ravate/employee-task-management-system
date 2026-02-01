import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'
import { UserPlus, User, Briefcase, Mail, Lock } from 'lucide-react'

const Employees = () => {
    const { userData, setUserData, teams } = useContext(AuthContext)
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Form State
    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [selectedTeam, setSelectedTeam] = useState('')

    const handleAddEmployee = (e) => {
        e.preventDefault()

        if (!firstName || !email || !password) {
            toast.warn("Please fill all required fields!")
            return
        }

        // Check if email already exists
        const exists = userData.some(emp => emp.email === email)
        if (exists) {
            toast.error("Employee with this email already exists!")
            return
        }

        const newEmployee = {
            id: new Date().getTime(), // Simple ID generation
            firstName,
            email,
            password,
            team: selectedTeam || '',
            taskCounts: {
                active: 0,
                newTask: 0,
                completed: 0,
                failed: 0
            },
            tasks: []
        }

        const updatedEmployees = [...userData, newEmployee]
        setUserData(updatedEmployees)

        toast.success("Employee Added Successfully! 🎉")
        setIsModalOpen(false)

        // Reset Form
        setFirstName('')
        setEmail('')
        setPassword('')
        setSelectedTeam('')
    }

    return (
        <div className='p-8 bg-[#1c1c1c] min-h-screen text-white'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='flex justify-between items-center mb-8'>
                    <div>
                        <h1 className='text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent'>
                            Employee Management
                        </h1>
                        <p className='text-gray-400 mt-1'>Manage your workforce and team assignments</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className='bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all hover:scale-105'
                    >
                        <UserPlus size={20} />
                        Add Employee
                    </button>
                </div>

                {/* Employees Table */}
                <div className='bg-[#2c2c2c] rounded-xl border border-gray-700 overflow-hidden shadow-2xl'>
                    <div className='grid grid-cols-12 bg-[#222] p-4 border-b border-gray-700 text-gray-400 font-semibold uppercase text-sm tracking-wider'>
                        <div className='col-span-3 flex items-center gap-2'><User size={16} /> Name</div>
                        <div className='col-span-4 flex items-center gap-2'><Mail size={16} /> Email</div>
                        <div className='col-span-3 flex items-center gap-2'><Briefcase size={16} /> Team</div>
                        <div className='col-span-2 text-center'>Total Tasks</div>
                    </div>

                    <div className='divide-y divide-gray-700'>
                        {userData && userData.length > 0 ? (
                            userData.map((emp) => (
                                <div key={emp.id} className='grid grid-cols-12 p-4 items-center hover:bg-[#333] transition-colors'>
                                    <div className='col-span-3 font-medium text-white flex items-center gap-3'>
                                        <div className='w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold'>
                                            {emp.firstName.charAt(0).toUpperCase()}
                                        </div>
                                        {emp.firstName}
                                    </div>
                                    <div className='col-span-4 text-gray-300'>{emp.email}</div>
                                    <div className='col-span-3'>
                                        {emp.team ? (
                                            <span className='px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30'>
                                                {emp.team}
                                            </span>
                                        ) : (
                                            <span className='text-gray-500 text-sm italic'>Unassigned</span>
                                        )}
                                    </div>
                                    <div className='col-span-2 text-center font-bold text-emerald-500 text-lg'>
                                        {emp.tasks?.length || 0}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className='p-8 text-center text-gray-500'>
                                No employees found. Click "Add Employee" to get started.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Employee Modal */}
            {isModalOpen && (
                <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn'>
                    <div className='bg-[#1c1c1c] w-full max-w-md rounded-xl border border-gray-700 shadow-2xl overflow-hidden'>
                        <div className='p-6 border-b border-gray-700 flex justify-between items-center'>
                            <h2 className='text-xl font-bold text-white'>Add New Employee</h2>
                            <button onClick={() => setIsModalOpen(false)} className='text-gray-400 hover:text-white'>✕</button>
                        </div>

                        <form onSubmit={handleAddEmployee} className='p-6 space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-gray-400 mb-1'>Full Name</label>
                                <div className='relative'>
                                    <User className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
                                    <input
                                        type="text"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all'
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-gray-400 mb-1'>Email Address</label>
                                <div className='relative'>
                                    <Mail className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all'
                                        placeholder="john@company.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-gray-400 mb-1'>Password</label>
                                <div className='relative'>
                                    <Lock className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
                                    <input
                                        type="text"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all'
                                        placeholder="Temporary Password"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-gray-400 mb-1'>Assign Team (Optional)</label>
                                <div className='relative'>
                                    <Briefcase className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
                                    <select
                                        value={selectedTeam}
                                        onChange={(e) => setSelectedTeam(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none appearance-none cursor-pointer'
                                    >
                                        <option value="">No Team</option>
                                        {teams && teams.map(team => (
                                            <option key={team.id} value={team.name}>{team.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className='w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg shadow-lg mt-4 transition-all hover:shadow-emerald-500/25'
                            >
                                Create Employee Account
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Employees
