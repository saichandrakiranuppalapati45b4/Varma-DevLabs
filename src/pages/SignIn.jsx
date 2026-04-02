import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Users, Shield, ArrowRight, ArrowLeft, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const SignIn = () => {
    const [portal, setPortal] = useState('admin'); // Default to admin for now since that's what we're setting up
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const portals = [
        { id: 'client', name: 'Client', icon: User },
        { id: 'team', name: 'Team', icon: Users },
        { id: 'admin', name: 'Admin', icon: Shield },
    ];

    const handleSignIn = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { data, error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError) throw authError;

            // If sign-in is successful, check if the user is an admin if they're on the admin portal
            if (portal === 'admin') {
                const { data: adminData, error: adminError } = await supabase
                    .from('admin_users')
                    .select('*')
                    .eq('email', email)
                    .single();

                if (adminError || !adminData) {
                    throw new Error('Unauthorized: You do not have admin privileges.');
                }
            }

            // Redirect based on portal
            if (portal === 'admin') {
                navigate('/admin'); // Placeholder for admin dashboard
            } else {
                navigate('/'); // Redirect to home for now
            }
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-6 relative overflow-hidden font-['Plus_Jakarta_Sans']">
            {/* Back Button */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-8 left-8 md:top-12 md:left-12 z-20"
            >
                <Link 
                    to="/" 
                    className="flex items-center gap-2 text-neutral-dark/40 hover:text-brand-primary transition-all group font-black uppercase tracking-widest text-[10px]"
                >
                    <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-all">
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    </div>
                    <span>Back to Website</span>
                </Link>
            </motion.div>

            {/* Background Decorative Gradients */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-purple/5 blur-[120px] rounded-full"></div>
            </div>

            {/* Logo */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 relative z-10"
            >
                <Link to="/">
                    <img src="/Varma DevLabs.png" alt="Varma DevLabs" className="h-10 md:h-12 w-auto mx-auto" />
                </Link>
                <div className="w-12 h-1 bg-brand-purple mx-auto mt-4 rounded-full"></div>
            </motion.div>

            {/* Main Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/5 w-full max-w-xl p-10 relative z-10 border border-neutral-dark/5"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-black text-neutral-dark mb-2 tracking-tighter">Enter the Lab</h1>
                    <p className="text-neutral-dark/40 text-base font-medium tracking-tight italic">Access your curated digital workspace.</p>
                </div>

                {/* Error Pulse */}
                <AnimatePresence>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                            animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                            className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-600 text-sm font-bold overflow-hidden"
                        >
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            <span>{error}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Form */}
                <form onSubmit={handleSignIn} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-neutral-dark/50 uppercase tracking-widest pl-2">Email Address</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="curator@devlabs.com"
                            className="w-full bg-[#F3F4F6] border-none rounded-xl px-6 py-3.5 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark outline-hidden"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-2">
                            <label className="text-xs font-black text-neutral-dark/50 uppercase tracking-widest">Password</label>
                            <button type="button" className="text-xs font-black text-brand-primary hover:text-brand-purple transition-colors uppercase tracking-widest">Forgot Password?</button>
                        </div>
                        <div className="relative">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="••••••••••••"
                                className="w-full bg-[#F3F4F6] border-none rounded-xl px-6 py-3.5 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark outline-hidden pr-12"
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-dark/20 hover:text-brand-primary transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <motion.button 
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.02, boxShadow: loading ? "none" : "0 20px 40px rgba(0,87,189,0.1) " }}
                        whileTap={{ scale: loading ? 1 : 0.98 }}
                        className="w-full bg-linear-to-r from-brand-purple to-brand-primary text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 shadow-xl transition-all disabled:opacity-70"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>Sign In to Workspace <ArrowRight className="w-5 h-5" /></>
                        )}
                    </motion.button>
                </form>

                {/* Portal Switcher */}
                <div className="mt-10 pt-8 border-t border-neutral-dark/5">
                    <p className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.4em] text-center mb-6 italic">SWITCH PORTAL</p>
                    <div className="grid grid-cols-3 gap-4">
                        {portals.map((p) => (
                            <button 
                                key={p.id}
                                onClick={() => setPortal(p.id)}
                                className={`flex flex-col items-center gap-3 p-4 rounded-2xl transition-all duration-500 overflow-hidden relative group
                                    ${portal === p.id ? 'bg-[#F0F5FF] border-2 border-brand-primary/20 shadow-md' : 'bg-[#F9FAFB] hover:bg-neutral-dark/5 border-2 border-transparent'}
                                `}
                            >
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-inner transition-all duration-500
                                    ${portal === p.id ? 'bg-brand-primary text-white scale-110' : 'bg-neutral-dark/5 text-neutral-dark/40 group-hover:bg-neutral-dark/10 group-hover:scale-105'}
                                `}>
                                    <p.icon className="w-4 h-4" />
                                </div>
                                <span className={`text-[9px] font-black uppercase tracking-widest transition-colors
                                    ${portal === p.id ? 'text-brand-primary font-black' : 'text-neutral-dark/40 group-hover:text-neutral-dark'}
                                `}>
                                    {p.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs font-medium text-neutral-dark/40 italic">
                        New to the Lab? <button type="button" className="text-brand-primary font-black not-italic hover:underline ml-1">Request Access</button>
                    </p>
                </div>
            </motion.div>

            {/* Footer Status Bar */}
            <div className="fixed bottom-8 w-full max-w-7xl px-12 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-neutral-dark/30 relative z-10 mt-12">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span>SYSTEMS OPERATIONAL</span>
                </div>
                <div className="flex gap-8 italic">
                    <button className="hover:text-brand-primary transition-colors">SECURITY</button>
                    <button className="hover:text-brand-primary transition-colors">LEGAL</button>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
