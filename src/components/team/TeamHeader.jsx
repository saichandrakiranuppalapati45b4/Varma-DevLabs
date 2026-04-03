import React, { useState, useEffect } from 'react';
import { Bell, HelpCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const TeamHeader = () => {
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

    return (
        <header className="h-14 bg-white border-b border-neutral-dark/5 flex items-center justify-between px-6 font-['Plus_Jakarta_Sans'] shrink-0">
            {/* Left — Brand */}
            <div className="flex items-center gap-8">
                <span className="text-[13px] font-black text-brand-primary tracking-tight">DevLabs Portal</span>
            </div>

            {/* Right — Actions */}
            <div className="flex items-center gap-4">
                <button className="w-8 h-8 rounded-full bg-neutral-bg flex items-center justify-center text-neutral-dark/40 hover:text-neutral-dark transition-colors relative">
                    <Bell className="w-4 h-4" />
                    <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
                </button>
                <button className="w-8 h-8 rounded-full bg-neutral-bg flex items-center justify-center text-neutral-dark/40 hover:text-neutral-dark transition-colors">
                    <HelpCircle className="w-4 h-4" />
                </button>
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-brand-primary/20">
                    <img 
                        src={user?.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=0057BD&color=fff&size=64`} 
                        alt={user?.name || 'User'} 
                        className="w-full h-full object-cover" 
                    />
                </div>
            </div>
        </header>
    );
};

export default TeamHeader;
