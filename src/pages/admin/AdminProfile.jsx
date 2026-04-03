import React from 'react';
import { motion } from 'framer-motion';
import { 
    Shield, 
    Zap, 
    Activity, 
    CheckCircle2, 
    ArrowUpRight, 
    ChevronRight, 
    Database, 
    Cloud, 
    GitBranch, 
    Layout, 
    Layers, 
    MoreHorizontal,
    Search,
    Bell,
    Settings,
    User,
    Globe,
    Lock,
    Command,
    ExternalLink,
    Clock,
    Target,
    Plus
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';

const Badge = ({ children, color }) => (
    <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${color}`}>
        {children}
    </span>
);

const MetricCard = ({ label, value, sub, progress, icon: Icon, color }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-neutral-border/10 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-10">
            <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-widest italic">{label}</span>
        </div>
        <div>
            <h3 className="text-4xl font-black text-neutral-dark tracking-tighter mb-2">{value}</h3>
            {progress !== undefined ? (
                <div className="space-y-3">
                   <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-linear-to-r from-brand-primary to-brand-purple rounded-full shadow-sm"
                        />
                   </div>
                   <p className="text-[10px] font-black text-neutral-dark/40 uppercase tracking-widest italic">{progress}% Goal Velocity</p>
                </div>
            ) : (
                <p className="text-[10px] font-black text-green-600 uppercase tracking-widest italic flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> {sub}
                </p>
            )}
        </div>
    </div>
);

const ActionRow = ({ title, sub, time, hash, icon: Icon, color }) => (
    <div className="flex items-center justify-between py-6 border-b border-neutral-bg/50 last:border-0 group cursor-pointer">
        <div className="flex items-center gap-6">
            <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4" />
            </div>
            <div>
                <h5 className="text-[14px] font-black text-neutral-dark tracking-tight leading-none mb-2 group-hover:text-brand-primary transition-colors">{title}</h5>
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-medium text-neutral-dark/30 italic">{time}</span>
                    <div className="w-1 h-1 bg-neutral-border/50 rounded-full" />
                    <span className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-widest flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> {hash}
                    </span>
                </div>
            </div>
        </div>
        <ChevronRight className="w-5 h-5 text-neutral-dark/10 group-hover:translate-x-1 transition-transform" />
    </div>
);

const SecurityModule = ({ title, status, desc, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-[1.8rem] border border-neutral-border/10 shadow-sm group hover:shadow-md transition-all">
        <div className="flex items-center gap-4 mb-4">
            <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-white`}>
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h5 className="text-[12px] font-black text-neutral-dark tracking-tight uppercase leading-none mb-1">{title}</h5>
                <p className={`text-[8px] font-black uppercase tracking-[0.2em] italic ${status === 'ACTIVE' || status === 'FULL CONTROL' ? 'text-green-500' : 'text-brand-primary'}`}>
                    STATUS: {status}
                </p>
            </div>
        </div>
        <p className="text-[10px] text-neutral-dark/40 font-medium italic leading-relaxed">
            {desc}
        </p>
    </div>
);

const AdminProfile = () => {
    const [admin, setAdmin] = React.useState(null);
    const [stats, setStats] = React.useState({
        managed_value: '$0M',
        success_rate: 0,
        active_initiatives: 0
    });
    const [actions, setActions] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProfileData = async () => {
            try {
                // Fetch Admin
                const { data: adminData } = await supabase
                    .from('team_members')
                    .select('*')
                    .eq('name', 'Aryan Varma')
                    .single();
                if (adminData) setAdmin(adminData);

                // Fetch Stats
                const { data: statsData } = await supabase
                    .from('executive_stats')
                    .select('*')
                    .single();
                
                if (statsData) setStats(statsData);

                // Fetch "Strategic Actions" (Recent Projects)
                const { data: actionsData } = await supabase
                    .from('admin_projects')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(3);
                
                if (actionsData) setActions(actionsData);
            } catch (error) {
                console.error('Error fetching profile data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, []);
    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Executive Hero */}
                    <section className="relative h-[320px] bg-linear-to-br from-[#0F172A] to-[#1E293B] overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/grain.png')] opacity-10 mix-blend-overlay"></div>
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-brand-primary/10 to-transparent"></div>
                        
                        <div className="max-w-6xl mx-auto px-12 h-full flex items-end pb-12 relative z-10">
                            <div className="flex items-center gap-12">
                                <div className="relative">
                                    <div className="w-40 h-40 rounded-[2.5rem] border-4 border-white/10 p-1.5 shadow-2xl backdrop-blur-md bg-white/5 overflow-hidden">
                                        <img src={admin?.img || "/Aryan_Varma.png"} className="w-full h-full rounded-[2rem] object-cover border-4 border-white" alt={admin?.name || "Admin"} />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center border-4 border-[#0F172A] shadow-xl">
                                        <CheckCircle2 className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <span className="text-brand-primary text-[10px] font-black uppercase tracking-[0.4em] italic">Executive Curator</span>
                                        <h1 className="text-6xl font-black text-white tracking-tighter">{admin?.name || "Aryan Varma"}</h1>
                                        <p className="text-white/40 text-[18px] font-medium tracking-tight">{admin?.role || "Founding Director & Chief Curator"}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Badge color="bg-blue-500/10 text-blue-400 border border-blue-500/20">Network Lead</Badge>
                                        <Badge color="bg-purple-500/10 text-purple-400 border border-purple-500/20">Design Authority</Badge>
                                        <Badge color="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Strategy Visionary</Badge>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Internal Navigation */}
                    <div className="bg-white border-b border-neutral-border/10 px-12">
                        <div className="max-w-6xl mx-auto flex items-center gap-10">
                            {['DevLabs Portal', 'Projects', 'Analytics', 'Team', 'Settings'].map((tab, i) => (
                                <button 
                                    key={tab}
                                    className={`py-6 text-[11px] font-black uppercase tracking-widest transition-all relative
                                        ${i === 0 ? 'text-brand-primary' : 'text-neutral-dark/30 hover:text-neutral-dark'}
                                    `}
                                >
                                    {tab}
                                    {i === 0 && <motion.div layoutId="tab-active-profile" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-primary rounded-t-full" />}
                                </button>
                            ))}
                            <div className="ml-auto relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-dark/20 group-focus-within:text-brand-primary transition-all" />
                                <input type="text" placeholder="Search resources..." className="bg-neutral-bg/50 border-none rounded-xl pl-10 pr-6 py-2.5 text-[9px] font-black uppercase tracking-widest outline-none w-48 focus:w-64 transition-all shadow-inner" />
                            </div>
                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto px-12 py-12 space-y-12">
                        {/* Metrics Row */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <MetricCard label="Total Managed Value" value={stats.managed_value} sub="12% vs last quarter" icon={Database} color="bg-[#0F172A]" />
                            <MetricCard label="Success Rate" value={`${stats.success_rate}%`} progress={stats.success_rate} icon={Zap} color="bg-brand-primary" />
                            <MetricCard label="Active Initiatives" value={stats.active_initiatives.toString()} icon={Layers} color="bg-brand-purple" />
                        </section>

                        <div className="grid grid-cols-12 gap-12">
                            {/* Strategic Actions */}
                            <section className="col-span-12 lg:col-span-8">
                                <div className="flex justify-between items-end mb-8 border-l-4 border-indigo-900 pl-6">
                                    <div>
                                        <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic mb-1 block">Governance</span>
                                        <h2 className="text-3xl font-black text-neutral-dark tracking-tighter">Strategic Actions</h2>
                                    </div>
                                    <button className="text-[11px] font-black text-brand-primary uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform italic">
                                        View Full Audit Trail <Activity className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="bg-white p-4 px-10 rounded-[2.5rem] border border-neutral-border/10 shadow-sm">
                                    {actions.map((action, i) => (
                                        <ActionRow 
                                            key={i}
                                            title={action.name} 
                                            time={new Date(action.created_at).toLocaleDateString()} 
                                            hash={`ID: ${action.id.substring(0, 8)}...`} 
                                            icon={action.status === 'live' ? CheckCircle2 : action.status === 'active' ? Plus : Shield} 
                                            color={action.status === 'live' ? 'bg-indigo-900' : action.status === 'active' ? 'bg-brand-primary' : 'bg-rose-500'} 
                                        />
                                    ))}
                                    {actions.length === 0 && !loading && (
                                        <p className="py-8 text-center text-neutral-dark/30 italic">No recent strategic actions recorded.</p>
                                    )}
                                    <button className="w-full py-6 text-[11px] font-black text-neutral-dark/30 hover:text-brand-primary uppercase tracking-widest transition-colors italic">
                                        View Details
                                    </button>
                                </div>
                            </section>

                            {/* Security & Protocol */}
                            <section className="col-span-12 lg:col-span-4 space-y-6">
                                <div className="border-l-4 border-rose-500 pl-6 mb-8">
                                    <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic mb-1 block">Protocol</span>
                                    <h2 className="text-2xl font-black text-neutral-dark tracking-tighter">Security</h2>
                                </div>
                                <SecurityModule 
                                    title="Biometric Authentication" 
                                    status="ACTIVE" 
                                    desc="Identity confirmed via multi-spectrum retinal and dermal scans at last login." 
                                    icon={Activity} 
                                    color="bg-green-500" 
                                />
                                <SecurityModule 
                                    title="Admin Level: L10" 
                                    status="FULL CONTROL" 
                                    desc="God-mode privileges active for all repository clusters and financial assets." 
                                    icon={Lock} 
                                    color="bg-[#0F172A]" 
                                />
                                <SecurityModule 
                                    title="Last Security Audit" 
                                    status="JAN 2026" 
                                    desc="No vulnerabilities detected in latest penetration test cycle." 
                                    icon={CheckCircle2} 
                                    color="bg-neutral-bg" 
                                />
                            </section>
                        </div>

                        {/* Technical Stack */}
                        <section>
                             <div className="border-l-4 border-neutral-border pl-6 mb-10">
                                <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic mb-1 block">Curation Tools</span>
                                <h2 className="text-3xl font-black text-neutral-dark tracking-tighter">Technical Stack</h2>
                            </div>
                            <div className="bg-white/50 backdrop-blur-md p-10 rounded-[3rem] border border-neutral-border/10 grid grid-cols-2 lg:grid-cols-6 gap-12">
                                {[
                                    { name: 'FIGMA', icon: Layout },
                                    { name: 'GITHUB', icon: GitBranch },
                                    { name: 'AWS', icon: Cloud },
                                    { name: 'TABLEAU', icon: Activity },
                                    { name: 'VERCEL', icon: Globe },
                                    { name: 'OKTA', icon: Shield }
                                ].map((tool) => (
                                    <div key={tool.name} className="flex flex-col items-center gap-4 group cursor-pointer">
                                        <div className="w-16 h-16 bg-white rounded-[1.5rem] shadow-sm border border-neutral-border/5 flex items-center justify-center group-hover:scale-110 group-hover:shadow-xl transition-all duration-500">
                                            <tool.icon className="w-6 h-6 text-neutral-dark/20 group-hover:text-brand-primary transition-colors" />
                                        </div>
                                        <span className="text-[10px] font-black text-neutral-dark/40 tracking-[0.2em] group-hover:text-neutral-dark transition-colors">{tool.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Footer */}
                         <footer className="pt-20 border-t border-neutral-border/20 flex justify-between items-center text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest opacity-50">
                            <p>© 2024 DevLabs Executive Core. All rights reserved.</p>
                            <div className="flex gap-8">
                                <button className="hover:text-brand-primary transition-colors">Digital Ethics Policy</button>
                                <button className="hover:text-brand-primary transition-colors">Laboratory Protocol</button>
                            </div>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminProfile;
