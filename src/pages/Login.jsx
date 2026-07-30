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
    <div className="flex w-full h-dvh bg-slate-900 text-slate-200">
        {/* Image side */}
        <div className="hidden lg:flex w-1/2 bg-slate-800 flex-col justify-end relative overflow-hidden p-12 pb-16">
            <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10"></div>
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10"></div>
            <img src="3.png" alt="Login Background" className="object-cover w-full h-full absolute inset-0" />
            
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