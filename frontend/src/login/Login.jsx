import React from 'react'
import { NavLink , useNavigate} from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [reserr, setReserr] = useState();
    const navigate = useNavigate(); 
    
    const submit = async (e) => {
        e.preventDefault();
        const data = {
            email: email,
            password: password
        }

        axios.post("http://localhost:3000/employeematch", data, {
            headers: {
                'Content-Type': 'application/json'
            },
            withCredentials: true
        })
        .then((res) => {
            setReserr({ message: res.data.message, color: res.data.color });
            if(res.data.color === "green"){
               navigate("/welcome");
            } else {
                setReserr({ message: res.data.message, color: res.data.color });
            }
        })
        .catch((err) => {
           console.log(err);
        })
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto w-full max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-slate-950">
                    Sign in to your account
                </h2>
                <p className="mt-2 text-center text-sm text-slate-600">
                    New to the platform?{' '}
                    <NavLink to="/register" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                        Create an account
                    </NavLink>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto w-full max-w-md">
                <div className="bg-white py-8 px-4 shadow-md shadow-slate-200/50 border border-slate-200/60 sm:rounded-2xl sm:px-10">
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <p style={{ color: reserr?.color }}>{reserr?.message}</p> 
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
                                Email address
                            </label>
                            <div className="mt-1.5">
                                <input onChange={(e) => setEmail(e.target.value)}
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    placeholder="name@company.com"
                                    className="appearance-none block w-full px-3 py-2.5 border border-slate-200 rounded-xl placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
                                    Password
                                </label>
                            </div>
                            <div className="mt-1.5">
                                <input onChange={(e) => setPassword(e.target.value)}
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    placeholder="••••••••"
                                    className="appearance-none block w-full px-3 py-2.5 border border-slate-200 rounded-xl placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                                Remember me for 30 days
                            </label>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-950"
                            >
                                Sign In
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
