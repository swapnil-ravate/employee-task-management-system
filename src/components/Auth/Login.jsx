import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#0a0a0a]'>
            <div className='border border-emerald-500/30 rounded-2xl p-12 shadow-2xl bg-[#1c1c1c] w-full max-w-md'>
                <h1 className='text-3xl font-bold text-center text-emerald-500 mb-10'>Login</h1>
                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col items-center justify-center gap-6'
                >
                    <div className='w-full'>
                        <input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value)
                            }}
                            required
                            className='w-full outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-medium text-base py-3 px-5 rounded-lg text-white placeholder:text-gray-500 transition-all duration-200'
                            type="email"
                            placeholder='Enter your email'
                        />
                    </div>
                    <div className='w-full'>
                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            required
                            className='w-full outline-none bg-[#2c2c2c] border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-medium text-base py-3 px-5 rounded-lg text-white placeholder:text-gray-500 transition-all duration-200'
                            type="password"
                            placeholder='Enter password'
                        />
                    </div>
                    <button className='mt-4 text-white font-semibold bg-emerald-600 hover:bg-emerald-700 transition-colors py-3 px-8 w-full rounded-lg shadow-lg hover:shadow-emerald-500/20'>
                        Log in
                    </button>

                    <div className='mt-4 text-xs text-gray-500 text-center'>
                        <p>Demo Admin: admin@me.com / 123</p>
                        <p>Demo Employee: employee1@example.com / 123</p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login