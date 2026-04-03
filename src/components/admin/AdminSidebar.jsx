import React from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Briefcase,
    Users,
    Beaker,
    Settings,
    Plus, 
    HelpCircle, 
    LogOut,
    Activity
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { supabase } from '../../lib/supabase';

const AdminSidebar = () => {
    const location = useLocation();
    const [admin, setAdmin] = React.useState(null);

    React.useEffect(() => {
        const fetchAdmin = async () => {
            const { data } = await supabase
                .from('team_members')
                .select('*')
                .eq('name', 'Aryan Varma')
                .single();
            if (data) setAdmin(data);
        };
        fetchAdmin();
    }, []);

    const menuItems = [
        { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
        { id: 'projects', name: 'Projects', icon: Briefcase, path: '/admin/projects' },
        { id: 'leads', name: 'Leads', icon: Users, path: '/admin/leads' },
        { id: 'staff', name: 'Staff', icon: Activity, path: '/admin/staff' },
        { id: 'the-lab', name: 'The Lab', icon: Beaker, path: '/admin/the-lab' },
        { id: 'settings', name: 'Settings', icon: Settings, path: '/admin/settings' },
    ];

    return (
        <aside className="w-72 bg-white border-r border-neutral-border/50 h-screen sticky top-0 flex flex-col p-8 font-['Plus_Jakarta_Sans'] shrink-0 z-50">
            {/* Logo */}
            <div className="mb-8">
                <Link to="/admin" className="block group">
                    <h1 className="text-xl font-black text-brand-primary tracking-tighter transition-all group-hover:scale-105">DevLabs</h1>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-dark/30 italic">ADMIN PORTAL</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-grow space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.id}
                        to={item.path}
                        className={`flex items-center gap-4 px-6 py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all duration-300
                            ${location.pathname === item.path
                                ? 'bg-[#F0F5FF] text-brand-primary shadow-sm border border-brand-primary/10'
                                : 'text-neutral-dark/40 hover:bg-neutral-bg hover:text-neutral-dark'}
                        `}
                    >
                        <item.icon className="w-4 h-4" />
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="pt-8 border-t border-neutral-border/30">
                {/* Profile Identity */}
                <Link to="/admin/profile" className="block transition-all hover:scale-[1.02] active:scale-[0.98]">
                    <div className="mt-8 flex items-center gap-4 p-3 bg-neutral-bg/50 rounded-2xl border border-neutral-border/20 overflow-hidden">
                        <img src={admin?.img || "/Aryan_Varma.png"} alt={admin?.name || "Admin"} className="w-10 h-10 rounded-full object-cover" />
                        <div className="min-w-0">
                            <p className="text-[11px] font-black text-neutral-dark uppercase tracking-tight truncate">{admin?.name || "Aryan Varma"}</p>
                            <p className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-widest italic truncate">{admin?.role || "Head of Product"}</p>
                        </div>
                    </div>
                </Link>
            </div>
        </aside>
    );
};

export default AdminSidebar;
