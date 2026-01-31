import {useForm} from "react-hook-form";
import {useNavigate} from 'react-router-dom';
import { useAuth } from "../../auth/AuthContext";
import { useState } from "react";
import { LockClosedIcon, ShoppingCartIcon, UserIcon } from "@heroicons/react/24/solid";

function Login(){

    const navigate = useNavigate();
    const {login} = useAuth();
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError("");

        try {
            await login(data.username, data.password);
            navigate("/pos");
        } catch (err) {
            console.error("Login failed", err);
            setError("Invalid username or password. please try again.");
        }
        finally {setIsLoading(false);}
    };

    return (
        <div className="min-h-screen bg-slate-50 flex 
            items-center justify-center p-4-[radial-gradient(#e5e7ebpx, transparetn_1px)]
            [background-size_16px_16px]">
            <div className="max-w-md w-full animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center
                        w-16 h-16 rounded-2xl bg-indigo-600 text-white
                        shadow-lg mb-4 transform hover:rotate-3 transition-transform">
                        <ShoppingCartIcon />
                    </div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
                    <p className="text-slate-500 mt-2 font-medium">Please enter your Credentials to continue</p>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60
                    p-10 border border-slate-100">
                    {error && (
                        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-100
                            text-red-600 text-sm font-bold flex items-center gap-3
                            animate-in slide-in-form-top-2">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-600"></span>
                            {error}
                        </div>
                    )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700 ml-1">Username</label>
                        <div className="relative group">
                            <div className="absolute insert-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <UserIcon className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                            </div>
                            <input 
                                {...register("username", {required: "username is required"})}
                                className={`block w-full pl-12 pr-4 bg-slate-50 border rounded-2xl
                                    text-slate-900 text-sm transition-all outline-none
                                    ${errors.username ? 'border-red-300 focus:ring-4 focus:ring-red-50'
                                        : 'border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50'
                                    }`}
                                placeholder="your_username"
                                autoComplete="username"
                            />
                        </div>
                        {errors.username && (<p className="mt-1 text-xs font-bold text-red-500 ml-1">{errors.username.message}</p>)}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700 ml-1">Password</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <LockClosedIcon className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors"/>
                            </div>
                            <input 
                                type="password"
                                {...register("password", {required: 'password is required'})}
                                className={`block w-full pl-12 pr-4 bg-slate-50 border rounded-2xl
                                    text-slate-900 text-sm transition-all outline-none
                                    ${errors.username ? 'border-red-300 focus:ring-4 focus:ring-red-50'
                                        : 'border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50'
                                    }`}
                                placeholder="*********"
                                autoComplete="current-password"
                            />
                        </div>
                        {errors.password && (<p className="mt-1 text-xs font-bold text-red-500 ml-1">{errors.password.message}</p>)}
                    </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`group relative w-full py-4 px-6 rounded-2xl text-white font-black
                        text-sm shadow-xl shadow-indigo-100 transition-all active:scale-[0.97]
                        overflow-hidden ${isLoading ? 'bg-indigo-400 cursor-wait':
                            'bg-indigo-600 hover:bg-indigo-700 hover_shadow-indigo-200'
                        }`}
                    >
                        <div className="relative z-10 flex items-center justify-center gap-3">
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                        <path className="opacity-75" fill="currentColor" 
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962
                                            7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.93813-2.647z"></path>
                                    </svg>
                                    Authenticating.......
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-
                                        transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 517 7m0 01-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </div>
                    </button>   
                </form>
            </div>
            <p className="text-center mt-10 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                Enterprise Store Managment System &bull; v2.0
            </p>
        </div>
    </div>
            

            
        
    );
}

export default Login;
