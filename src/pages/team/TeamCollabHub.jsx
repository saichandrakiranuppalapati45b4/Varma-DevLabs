import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, CheckCircle2, Archive, Pen, Image, Smile,
    BarChart3, CheckCircle, FileCode, FileText, FileImage,
    Zap, Menu, X, Hash, Code2, Palette, Megaphone, 
    HelpCircle, Search, Bell, Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import TeamSidebar from '../../components/team/TeamSidebar';
import TeamHeader from '../../components/team/TeamHeader';

/* ─── Chat Message ─── */

/* ─── Chat Message ─── */
const ChatMessage = ({ name, time, avatar, children, isYou, attachment }) => (
    <div className={`flex gap-3 ${isYou ? 'flex-row-reverse' : ''}`}>
        {!isYou && (
            <img src={avatar} alt={name} className="w-9 h-9 rounded-full object-cover shrink-0 mt-1" />
        )}
        <div className={`max-w-[70%] ${isYou ? 'text-right' : ''}`}>
            {!isYou && (
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-bold text-neutral-dark">{name}</span>
                    <span className="text-[10px] text-neutral-dark/25 font-medium">{time}</span>
                </div>
            )}
            {isYou && (
                <div className="flex items-center gap-2 justify-end mb-1">
                    <span className="text-[10px] text-neutral-dark/25 font-medium">{time}</span>
                    <span className="text-[13px] font-bold text-neutral-dark">You</span>
                </div>
            )}
            <div className={`rounded-2xl px-4 py-3 text-[13px] leading-relaxed
                ${isYou
                    ? 'bg-brand-primary text-white rounded-br-md'
                    : 'bg-neutral-bg text-neutral-dark/70 rounded-bl-md'
                }
            `}>
                {children}
            </div>
            {attachment && (
                <div className="mt-2 inline-flex items-center gap-2 bg-white border border-neutral-dark/5 rounded-xl px-3 py-2">
                    <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center">
                        <Palette className="w-4 h-4 text-pink-500" />
                    </div>
                    <div className="text-left">
                        <p className="text-[12px] font-bold text-neutral-dark">{attachment.name}</p>
                        <p className="text-[10px] text-neutral-dark/30">{attachment.meta}</p>
                    </div>
                </div>
            )}
        </div>
        {isYou && (
            <img src={`https://ui-avatars.com/api/?name=You&background=0057BD&color=fff&size=64&bold=true`} alt="You" className="w-9 h-9 rounded-full object-cover shrink-0 mt-1" />
        )}
    </div>
);

/* ─── Member Item ─── */
const MemberItem = ({ name, role, color }) => (
    <div className="flex items-center gap-2.5">
        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${color}&color=fff&size=64&bold=true`} alt={name} className="w-8 h-8 rounded-full" />
        <div>
            <p className="text-[12px] font-bold text-neutral-dark">{name}</p>
            <p className="text-[10px] text-neutral-dark/30">{role}</p>
        </div>
    </div>
);

/* ─── Asset Item ─── */
const AssetItem = ({ icon: Icon, iconBg, name, meta }) => (
    <div className="flex items-center gap-2.5">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg}`}>
            <Icon className="w-4 h-4" />
        </div>
        <div>
            <p className="text-[12px] font-bold text-neutral-dark">{name}</p>
            <p className="text-[10px] text-neutral-dark/30">{meta}</p>
        </div>
    </div>
);

/* ═══════════════════ MAIN PAGE ═══════════════════ */
const TeamCollabHub = () => {
    const [activeChannel, setActiveChannel] = useState('general');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [user, setUser] = useState(null);
    const inputRef = useRef(null);
    const menuRef = useRef(null);

    const channels = [
        { id: 'general', name: 'General', icon: Hash },
        { id: 'engineering', name: 'Engineering', icon: Code2 },
        { id: 'design', name: 'Design', icon: Palette },
        { id: 'marketing', name: 'Marketing', icon: Megaphone },
        { id: 'support', name: 'Support', icon: HelpCircle },
    ];

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            if (authUser) {
                const { data, error } = await supabase.from('team_members').select('*').eq('email', authUser.email).maybeSingle();
                if (data) setUser(data);
                if (error) console.error('Staff fetch error:', error);
            }
        };
        fetchUser();
    }, []);

    const members = [
        { name: 'David Kim', role: 'Engineering Lead', color: '1e3a5f' },
        { name: 'Elena Rossi', role: 'Product Designer', color: '7c3aed' },
        { name: 'Alex Wright', role: 'System Architect', color: '059669' },
    ];

    const assets = [
        { icon: FileCode, iconBg: 'bg-blue-100 text-blue-600', name: 'api-gateway-auth.go', meta: '3h ago by David K.' },
        { icon: FileText, iconBg: 'bg-orange-100 text-orange-500', name: 'Sprint_Review_Deck.pdf', meta: '5h ago by You' },
        { icon: FileImage, iconBg: 'bg-red-100 text-red-500', name: 'Hero_Exploration.png', meta: 'Yesterday by Elena R.' },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            {/* Main Portal Sidebar */}
            <TeamSidebar />

            {/* Main Content Area */}
            <div className="flex-grow flex flex-col h-screen overflow-hidden bg-white">
                <TeamHeader />
                
                {/* Chat Header */}
                <header className="h-14 bg-white border-b border-neutral-dark/5 flex items-center justify-between px-6 shrink-0 relative">
                    <div className="flex items-center gap-4 flex-grow">
                        {/* Sandwich Menu Button */}
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="w-10 h-10 rounded-xl bg-neutral-bg flex items-center justify-center text-neutral-dark hover:bg-brand-primary hover:text-white transition-all shadow-sm"
                        >
                            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>

                        <div className="flex items-center gap-2">
                            <span className="text-[14px] font-black text-neutral-dark uppercase tracking-wider">#{activeChannel}</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        </div>

                        <div className="relative flex-grow max-w-md ml-4">
                            <Search className="w-4 h-4 text-neutral-dark/20 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                placeholder={`Search in #${activeChannel}...`}
                                className="w-full bg-neutral-bg rounded-lg pl-10 pr-4 py-2 text-[12px] font-medium text-neutral-dark outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
                            />
                        </div>
                    </div>

                    {/* Sandwich Menu Dropdown */}
                    <AnimatePresence>
                        {isMenuOpen && (
                            <>
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="fixed inset-0 bg-neutral-dark/20 backdrop-blur-[2px] z-[60]"
                                />
                                <motion.div
                                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    className="absolute top-16 left-6 w-64 bg-white rounded-2xl shadow-2xl border border-neutral-dark/5 z-[70] overflow-hidden p-3"
                                >
                                    <div className="px-3 py-2 mb-2 border-b border-neutral-dark/5">
                                        <p className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.2em]">Select Channel</p>
                                    </div>
                                    <div className="space-y-1">
                                        {channels.map((ch) => (
                                            <button
                                                key={ch.id}
                                                onClick={() => {
                                                    setActiveChannel(ch.id);
                                                    setIsMenuOpen(false);
                                                }}
                                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all
                                                    ${activeChannel === ch.id 
                                                        ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                                                        : 'text-neutral-dark/60 hover:bg-neutral-bg'
                                                    }
                                                `}
                                            >
                                                <ch.icon className="w-4 h-4" />
                                                {ch.name}
                                            </button>
                                        ))}
                                    </div>
                                    
                                    <div className="mt-4 pt-4 border-t border-neutral-dark/5 space-y-1">
                                        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[12px] font-bold text-neutral-dark/40 hover:bg-neutral-bg hover:text-brand-primary transition-all">
                                            <Plus className="w-4 h-4" />
                                            New Channel
                                        </button>
                                        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[12px] font-bold text-neutral-dark/40 hover:bg-neutral-bg hover:text-brand-primary transition-all">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Personal Tasks
                                        </button>
                                        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[12px] font-bold text-neutral-dark/40 hover:bg-neutral-bg hover:text-brand-primary transition-all">
                                            <Archive className="w-4 h-4" />
                                            Archives
                                        </button>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                    <div className="flex items-center gap-3">
                        <button className="w-8 h-8 rounded-full bg-neutral-bg flex items-center justify-center text-neutral-dark/40 hover:text-neutral-dark transition-colors relative">
                            <Bell className="w-4 h-4" />
                            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
                        </button>
                        <button className="w-8 h-8 rounded-full bg-neutral-bg flex items-center justify-center text-neutral-dark/40 hover:text-neutral-dark transition-colors">
                            <Settings className="w-4 h-4" />
                        </button>
                    </div>
                </header>
                
                {/* Scrollable Chat Feed */}
                <main className="flex-grow overflow-y-auto px-6 py-5 space-y-5" data-lenis-prevent>

                    {/* Pinned Update Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl border border-neutral-dark/5 p-5 shadow-sm"
                    >
                        <div className="flex gap-5">
                            <div className="flex-grow">
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap className="w-4 h-4 text-amber-500" />
                                    <h3 className="text-[16px] font-black text-neutral-dark tracking-tight">Nexus Analytics Update</h3>
                                    <span className="ml-auto px-3 py-1 bg-brand-primary text-white rounded-lg text-[9px] font-bold tracking-wider italic">PROJECT SYNC</span>
                                </div>
                                <p className="text-[13px] text-neutral-dark/50 leading-relaxed mb-4">
                                    The Nexus dashboard migration is now 85% complete. We've successfully integrated the real-time data streaming pipeline. Final QA begins at 14:00 UTC.
                                </p>
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2 px-3 py-2 bg-neutral-bg rounded-xl">
                                        <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                                            <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider">Status</p>
                                            <p className="text-[12px] font-bold text-neutral-dark">Ready for Review</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-2 bg-neutral-bg rounded-xl">
                                        <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
                                            <CheckCircle className="w-3.5 h-3.5 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider">Performance</p>
                                            <p className="text-[12px] font-bold text-neutral-dark">+12% Latency</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Chart Thumbnail */}
                            <div className="w-40 h-28 bg-[#1a1d2e] rounded-xl overflow-hidden shrink-0 flex items-end p-3 gap-1">
                                {[35, 50, 40, 65, 55, 70, 60, 75].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 0.5, delay: i * 0.05 }}
                                        className="flex-1 bg-blue-400/70 rounded-t-sm"
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 py-2">
                        <div className="flex-grow h-px bg-neutral-dark/5"></div>
                        <span className="text-[10px] font-bold text-neutral-dark/20 uppercase tracking-[0.3em]">Yesterday</span>
                        <div className="flex-grow h-px bg-neutral-dark/5"></div>
                    </div>

                    {/* Messages */}
                    <ChatMessage
                        name="Marcus Chen"
                        time="10:42 AM"
                        avatar="https://ui-avatars.com/api/?name=Marcus+Chen&background=1e3a5f&color=fff&size=64&bold=true"
                    >
                        Hey team! Just uploaded the final architecture diagram for the GraphQL middleware. Let me know if the schema looks okay for the mobile frontend.
                    </ChatMessage>

                    <ChatMessage
                        name="Sarah Jenkins"
                        time="11:05 AM"
                        avatar="https://ui-avatars.com/api/?name=Sarah+Jenkins&background=7c3aed&color=fff&size=64&bold=true"
                        attachment={{ name: 'LabGlow_Final_V2.fig', meta: 'Figma Design • 14.2 MB' }}
                    >
                        Checking it now. Looks clean. I've attached a quick Figma prototype of how the data will map to the new "Lab Glow-Cards" components.
                    </ChatMessage>

                    <ChatMessage isYou time="11:15 AM">
                        Excellent! I'll get started on the implementation. @Marcus, check the #Engineering channel for the GitHub PR link.
                    </ChatMessage>
                </main>



                {/* Message Input */}
                <div className="border-t border-neutral-dark/5 bg-white p-4">
                    <div className="bg-neutral-bg rounded-2xl px-4 py-3">
                        <input
                            ref={inputRef}
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            placeholder={`Message #${activeChannel}...`}
                            className="w-full bg-transparent text-[13px] font-medium text-neutral-dark outline-none mb-3"
                        />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                {[Plus, Pen, Image, Smile].map((Icon, i) => (
                                    <button key={i} className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-dark/25 hover:text-brand-primary hover:bg-brand-primary/5 transition-colors">
                                        <Icon className="w-4 h-4" />
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-dark/25 hover:text-brand-primary transition-colors">
                                    <Smile className="w-4 h-4" />
                                </button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-xl text-[11px] font-bold shadow-lg shadow-brand-primary/20"
                                >
                                    Send Message
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <aside className="w-[240px] bg-white border-l border-neutral-dark/5 p-5 shrink-0 overflow-y-auto" data-lenis-prevent>
                {/* Active Members */}
                <div className="mb-6">
                    <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-[0.3em] mb-4">Active Members — 12</p>
                    <div className="space-y-4">
                        {members.map((m, i) => <MemberItem key={i} {...m} />)}
                    </div>
                </div>

                {/* Recent Shared Assets */}
                <div className="mb-6">
                    <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-[0.3em] mb-4">Recent Shared Assets</p>
                    <div className="space-y-4">
                        {assets.map((a, i) => <AssetItem key={i} {...a} />)}
                    </div>
                    <button className="mt-4 text-[10px] font-bold text-brand-primary uppercase tracking-wider hover:underline w-full text-center">
                        View All Library
                    </button>
                </div>

                {/* Upgrade CTA */}
                <div className="bg-[#1a1d2e] rounded-2xl p-5 text-center relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl"></div>
                    <h4 className="text-[13px] font-bold text-white mb-1 relative z-10">Upgrade Workspace</h4>
                    <p className="text-[11px] text-white/40 leading-relaxed mb-4 relative z-10">Get 100GB more storage and AI summaries.</p>
                    <button className="w-full py-2.5 bg-white/10 hover:bg-white/15 rounded-xl text-[11px] font-bold text-white/80 transition-colors relative z-10">
                        Upgrade Now
                    </button>
                </div>
            </aside>
        </div>
    );
};

export default TeamCollabHub;
