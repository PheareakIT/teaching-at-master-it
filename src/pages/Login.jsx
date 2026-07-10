import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import userData from '../data/users'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    
    const user = userData.find(u => u.email === email && u.password === password)
    
    if (user) {
      toast.success('Login successful!')
      navigate('/') // Change to your desired protected route
    } else {
      toast.error('Invalid email or password')
    }
  }

  return (
    <div className="flex w-full min-h-screen bg-slate-900 text-slate-200">
        {/* Image side */}
        <div className="hidden lg:flex w-1/2 bg-slate-800 flex-col justify-end relative overflow-hidden p-12 pb-16">
            <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10"></div>
            <img src="3.png" alt="Login Background" className="object-cover w-full h-full absolute inset-0" />
            <div className="relative z-20 text-center p-8 backdrop-blur-md bg-slate-900/40 rounded-2xl border border-slate-700/50 shadow-2xl w-full max-w-lg mx-auto">
                <h2 className="text-3xl font-bold text-white mb-3">Welcome to <span className="text-cyan-400">Pheareak</span>Dev</h2>
                <p className="text-slate-300 text-sm">Access your dashboard, manage your courses, and connect with other members of the community.</p>
            </div>
        </div>
        
        {/* Form side */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8 lg:p-24 bg-slate-900">
            <div className="w-full max-w-md animate-fade-in-up">
                <div className="mb-10 text-center lg:text-left">
                    <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-white">Welcome Back</h1>
                    <p className="text-slate-400 text-lg">Please enter your details to sign in.</p>
                </div>
                
                <form className="space-y-6" onSubmit={handleLogin}>
                    <div className="form-control w-full space-y-2">
                        <label className="label font-medium text-slate-300 px-1 block">
                            Email
                        </label>
                        <input 
                            type="email" 
                            placeholder="email@example.com" 
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    
                    <div className="form-control w-full space-y-2">
                        <div className="flex justify-between items-center px-1">
                            <label className="label font-medium text-slate-300 block">
                                Password
                            </label>
                            <a href="#" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium">Forgot password?</a>
                        </div>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    
                    <div className="form-control flex items-center mt-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-cyan-400 focus:ring-cyan-400 focus:ring-offset-slate-900" />
                            <span className="text-slate-300 text-sm">Remember me for 30 days</span>
                        </label>
                    </div>
                    
                    <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-4 rounded-lg shadow-lg shadow-cyan-500/20 transition-all duration-300 mt-6 cursor-pointer">
                        Sign In
                    </button>
                </form>
                
                <div className="flex items-center my-8 text-slate-500 text-sm">
                    <div className="flex-1 border-t border-slate-700"></div>
                    <span className="px-4">OR CONTINUE WITH</span>
                    <div className="flex-1 border-t border-slate-700"></div>
                </div>
                
                <button className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                        <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z" />
                        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
                    </svg>
                    Google
                </button>
                
                <p className="text-center mt-10 text-slate-400">
                    Don't have an account? <a href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">Sign up</a>
                </p>
            </div>
        </div>
    </div>
  )
}

export default Login