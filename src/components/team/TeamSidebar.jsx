import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, 
    Rocket, 
    Clock, 
    Users2, 
    Settings, 
    Plus, 
    HelpCircle, 
    LogOut 
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/team' },
    { name: 'Production', icon: Rocket, path: '/team/production' },
    { name: 'Time Tracking', icon: Clock, path: '/team/time-tracking' },
    { name: 'Collab Hub', icon: Users2, path: '/team/collab-hub' },
    { name: 'Settings', icon: Settings, path: '/team/settings' },
];

const TeamSidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            if (authUser) {
                const { data } = await supabase
                    .from('team_members')
                    .select('name, role, img')
                    .eq('email', authUser.email)
                    .single();
                if (data) setUser(data);
            }
        };
        fetchUser();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/signin');
    };

    return (
        <aside className="w-[220px] h-screen sticky top-0 bg-white border-r border-neutral-dark/5 flex flex-col font-['Plus_Jakarta_Sans'] shrink-0 z-50">
            {/* Brand */}
            <div className="p-6 pb-4">
                <Link to="/team" className="block">
                    <h1 className="text-lg font-black text-neutral-dark tracking-tight">DevLabs</h1>
                    <p className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-[0.25em]">Production Unit</p>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-grow px-3 mt-2">
                <ul className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200
                                        ${isActive 
                                            ? 'bg-brand-primary/8 text-brand-primary font-bold' 
                                            : 'text-neutral-dark/50 hover:bg-neutral-bg hover:text-neutral-dark'
                                        }
                                    `}
                                >
                                    <item.icon className={`w-[18px] h-[18px] ${isActive ? 'text-brand-primary' : ''}`} />
                                    {item.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="team-active-indicator"
                                            className="absolute left-0 w-[3px] h-6 bg-brand-primary rounded-r-full"
                                        />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Bottom links */}
            <div className="border-t border-neutral-dark/5 px-4 py-4 space-y-1">
                <button className="flex items-center gap-3 px-4 py-2 text-[12px] font-semibold text-neutral-dark/40 hover:text-brand-primary transition-colors w-full">
                    <HelpCircle className="w-4 h-4" />
                    Support
                </button>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 text-[12px] font-semibold text-neutral-dark/40 hover:text-red-500 transition-colors w-full"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default TeamSidebar;
