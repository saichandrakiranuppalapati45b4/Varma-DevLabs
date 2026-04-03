import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    Search, 
    Bell, 
    Grid, 
    User, 
    ChevronDown 
} from 'lucide-react';

import { supabase } from '../../lib/supabase';

const AdminHeader = () => {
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

    return (
        <header className="flex justify-between items-center px-8 py-4 bg-white/50 backdrop-blur-md sticky top-0 z-30 border-b border-neutral-border/20 font-['Plus_Jakarta_Sans']">
            {/* Breadcrumb / Project Name */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-dark/30 italic">DevLabs Core</span>
                    <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></div>
                </div>
                <div className="h-6 w-px bg-neutral-border/50"></div>
                <nav className="flex items-center gap-6">
                    <button className="text-[11px] font-black text-brand-primary uppercase tracking-widest border-b-2 border-brand-primary pb-1 transition-all">Overview</button>
                    <button className="text-[11px] font-black text-neutral-dark/30 hover:text-neutral-dark uppercase tracking-widest transition-all">Analytics</button>
                    <button className="text-[11px] font-black text-neutral-dark/30 hover:text-neutral-dark uppercase tracking-widest transition-all">Messages</button>
                </nav>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6">
                {/* Search Bar */}
                <div className="relative group w-72">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-dark/20 group-focus-within:text-brand-primary transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search experiments..." 
                        className="w-full bg-[#F3F4F6] border-none rounded-xl pl-11 pr-6 py-2.5 text-[9px] uppercase font-black tracking-widest placeholder:text-neutral-dark/20 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-hidden"
                    />
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4 border-l border-neutral-border/30 pl-6">
                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-dark/40 hover:text-brand-primary transition-all relative"
                    >
                        <Bell className="w-4 h-4" />
                        <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white"></div>
                    </motion.button>
                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-neutral-dark/40 hover:text-brand-primary transition-all"
                    >
                        <Grid className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Profile */}
                <Link to="/admin/profile">
                    <motion.div 
                        whileHover={{ x: 2 }}
                        className="flex items-center gap-3 cursor-pointer group"
                    >
                        <div className="w-9 h-9 rounded-full border-2 border-brand-primary/20 p-0.5 group-hover:border-brand-primary transition-all overflow-hidden flex items-center justify-center">
                            <img src={admin?.img || "/Aryan_Varma.png"} alt={admin?.name || "Admin"} className="w-full h-full rounded-full object-cover" />
                        </div>
                        <ChevronDown className="w-4 h-4 text-neutral-dark/20 group-hover:text-neutral-dark transition-all" />
                    </motion.div>
                </Link>
            </div>
        </header>
    );
};

export default AdminHeader;
