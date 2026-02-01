import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'

const CreateEmployee = ({ closeModal }) => {

    const { userData, setUserData, teams } = useContext(AuthContext)

    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [selectedTeam, setSelectedTeam] = useState('')

    // UI State
    const [createdCredentials, setCreatedCredentials] = useState(null)

    const generateTempPassword = () => {
        return Math.random().toString(36).slice(-8);
    }

    const submitHandler = (e) => {
        e.preventDefault()

        if (!firstName || !email) {
            toast.warn("Name and Email are required! ⚠️")
            return
        }

        // Check for duplicate email
        if (userData.some(emp => emp.email === email)) {
            toast.error("Email already exists! ❌")
            return
        }

        const finalPassword = password || generateTempPassword()

        const newEmployee = {
            id: Date.now(),
            firstName: firstName,
            email: email,
            password: finalPassword,
            role: "employee",
            team: selectedTeam || "Unassigned",
            taskCounts: {
                active: 0,
                newTask: 0,
                completed: 0,
                failed: 0
            },
            tasks: []
        }

        // Update Context and LocalStorage
        const updatedEmployees = [...userData, newEmployee]
        setUserData(updatedEmployees)
        // Note: setUserData in AuthContext handles localStorage update (see AuthProvider.jsx)

        // Show success state locally
        setCreatedCredentials({
            name: firstName,
            email: email,
            password: finalPassword,
            team: selectedTeam || "Unassigned"
        })

        toast.success("Employee Created Successfully! ✅")

        // Clear form
        setFirstName('')
        setEmail('')
        setPassword('')
        setSelectedTeam('')
    }

    const copyToClipboard = () => {
        if (!createdCredentials) return;
        const text = `Name: ${createdCredentials.name}\nEmail: ${createdCredentials.email}\nPassword: ${createdCredentials.password}\nTeam: ${createdCredentials.team}`;
        navigator.clipboard.writeText(text);
        toast.info("Credentials Copied! 📋");
    }

    if (createdCredentials) {
        return (
            <div className='p-6 bg-[#1f1f1f] rounded-lg shadow-lg text-center flex flex-col items-center animate-fadeIn'>
                <div className='w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className='text-2xl font-bold text-white mb-2'>Employee Account Created!</h2>
                <p className='text-gray-400 mb-6'>Share these temporary credentials with the employee.</p>

                <div className='bg-[#2c2c2c] p-4 rounded border border-gray-700 w-full mb-6 text-left relative group'>
                    <div className='grid grid-cols-[80px_1fr] gap-2 text-sm'>
                        <span className='text-gray-500'>Name:</span>
                        <span className='text-white font-medium'>{createdCredentials.name}</span>

                        <span className='text-gray-500'>Email:</span>
                        <span className='text-white font-medium'>{createdCredentials.email}</span>

                        <span className='text-gray-500'>Password:</span>
                        <span className='text-emerald-400 font-mono font-bold tracking-wide'>{createdCredentials.password}</span>

                        <span className='text-gray-500'>Team:</span>
                        <span className='text-white font-medium'>{createdCredentials.team}</span>
                    </div>
                </div>

                <div className='flex gap-4 w-full'>
                    <button
                        onClick={copyToClipboard}
                        className='flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors flex items-center justify-center gap-2'
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                        </svg>
                        Copy Info
                    </button>
                    <button
                        onClick={() => {
                            setCreatedCredentials(null)
                            if (closeModal) closeModal()
                        }}
                        className='flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded transition-colors'
                    >
                        Close
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className='p-6 bg-[#1c1c1c] rounded-lg shadow-lg'>
            <h2 className='text-2xl font-semibold mb-1 text-gray-100'>Create Employee</h2>
            <p className='text-sm text-gray-400 mb-6'>Add a new user to the system</p>

            <form onSubmit={submitHandler} className='flex flex-col gap-4'>

                <div>
                    <label className='text-sm text-gray-300 mb-1 block'>Full Name</label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                        type="text"
                        placeholder='e.g., John Doe'
                    />
                </div>

                <div>
                    <label className='text-sm text-gray-300 mb-1 block'>Email Address</label>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                        type="email"
                        placeholder='e.g., john@example.com'
                    />
                </div>

                <div className='flex gap-4'>
                    <div className='w-1/2'>
                        <label className='text-sm text-gray-300 mb-1 block'>Team (Optional)</label>
                        <select
                            value={selectedTeam}
                            onChange={(e) => setSelectedTeam(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500 cursor-pointer'
                        >
                            <option value="" disabled>Select Team</option>
                            <option value="">No Team</option>
                            {teams && teams.map(t => (
                                <option key={t.id} value={t.name}>{t.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className='w-1/2'>
                        <label className='text-sm text-gray-300 mb-1 block'>Password (Optional)</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='w-full text-sm py-2 px-3 rounded outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors text-white placeholder-gray-500'
                            type="text"
                            placeholder='Leave empty to auto-gen'
                        />
                    </div>
                </div>

                <button className='bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2.5 px-5 rounded transition-all duration-200 shadow-md hover:shadow-lg mt-4'>
                    Create Account
                </button>

            </form>
        </div>
    )
}

export default CreateEmployee
