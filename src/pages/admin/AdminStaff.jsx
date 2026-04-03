import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Plus, 
    Search, 
    Filter, 
    MoreHorizontal, 
    Mail, 
    Activity, 
    Shield, 
    Zap, 
    TrendingUp, 
    Briefcase,
    Share2,
    ChevronRight,
    Activity as Rating
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';
import { Link } from 'react-router-dom';

const StaffStatCard = ({ title, value, icon: Icon, trend }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white p-5 rounded-3xl border border-neutral-border/10 shadow-sm relative overflow-hidden"
    >
        <div className="flex justify-between items-center mb-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-brand-primary">
                <Icon className="w-4 h-4" />
            </div>
            {trend && (
                <span className="text-[9px] font-black text-brand-primary bg-indigo-50 px-2 py-0.5 rounded-full italic tracking-widest">
                    {trend}
                </span>
            )}
        </div>
        <p className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-[0.2em] mb-0.5">{title}</p>
        <h3 className="text-2xl font-black text-neutral-dark tracking-tighter">{value}</h3>
    </motion.div>
);

const ArtisanCard = ({ member }) => {
    // Generate simulated workload if not provided
    const workload = member.load || Math.floor(Math.random() * 60) + 20;
    
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl border border-neutral-border/10 shadow-sm overflow-hidden group flex flex-col h-full"
        >
            {/* Upper Profile Section */}
            <div className="p-6 pb-3 relative">
                <div className="absolute top-6 right-6">
                    <button className="p-1.5 hover:bg-neutral-bg rounded-lg text-neutral-dark/20 hover:text-neutral-dark transition-all">
                        <MoreHorizontal className="w-3.5 h-3.5" />
                    </button>
                </div>
                
                <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4">
                        <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden ring-1 ring-neutral-border/10">
                            <img 
                                src={member.img || "/Aryan_Varma.png"} 
                                alt={member.name} 
                                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" 
                            />
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-7 h-7 bg-brand-primary rounded-full border-2 border-white flex items-center justify-center text-white shadow-md">
                            <Rating className="w-2.5 h-2.5 fill-white" />
                        </div>
                    </div>
                    
                    <h3 className="text-lg font-black text-neutral-dark tracking-tighter mb-0.5">{member.name}</h3>
                    <p className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em] italic mb-3">{member.role}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                        <button className="w-8 h-8 rounded-lg bg-neutral-bg/50 flex items-center justify-center text-neutral-dark/30 hover:bg-brand-primary hover:text-white transition-all">
                            <Activity className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-8 h-8 rounded-lg bg-neutral-bg/50 flex items-center justify-center text-neutral-dark/30 hover:bg-brand-primary hover:text-white transition-all">
                            <Mail className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Workload & Capabilities */}
            <div className="px-6 pb-6 flex-grow">
                <div className="pt-4 border-t border-neutral-border/5">
                    <div className="flex justify-between items-end mb-2">
                        <p className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-widest">Bandwidth</p>
                        <p className="text-[12px] font-black text-neutral-dark italic">{workload}%</p>
                    </div>
                    <div className="h-1 w-full bg-neutral-bg rounded-full overflow-hidden mb-4">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${workload}%` }}
                            className={`h-full rounded-full ${workload > 80 ? 'bg-rose-500' : 'bg-brand-primary'}`}
                        />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {['Systems', 'Logic', 'Vision'].map((skill, index) => (
                            <span key={index} className="px-2 py-1 bg-neutral-bg text-[8px] font-black text-neutral-dark/40 uppercase tracking-widest rounded-md">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Action */}
            <button className="w-full py-4 bg-neutral-bg/20 hover:bg-brand-primary/5 text-[9px] font-black text-neutral-dark/20 hover:text-brand-primary uppercase tracking-[0.3em] transition-all border-t border-neutral-border/5 group-hover:border-brand-primary/10">
                View Protocol <ChevronRight className="w-2.5 h-2.5 inline-block ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>
    );
};

const AdminStaff = () => {
    const [staff, setStaff] = useState([]);
    const [stats, setStats] = useState({ total: '00', active: '00', load: '0%', missions: '00' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Staff
                const { data: staffData, error: staffError } = await supabase
                    .from('team_members')
                    .select('*')
                    .order('name');
                if (staffError) throw staffError;

                // Fetch Open Missions Count
                const { count: missionCount, error: missionError } = await supabase
                    .from('admin_projects')
                    .select('*', { count: 'exact', head: true })
                    .neq('status', 'live')
                    .neq('status', 'archived');
                if (missionError) throw missionError;

                const currentStaff = staffData || [];
                setStaff(currentStaff);

                // Calculate Stats
                const totalLoad = currentStaff.reduce((acc, m) => acc + (m.load || 0), 0);
                const avgLoad = currentStaff.length > 0 ? Math.round(totalLoad / currentStaff.length) : 0;
                const activeUnits = currentStaff.filter(m => (m.load || 0) > 0).length;

                const formatNum = (num) => num.toString().padStart(2, '0');

                setStats({
                    total: formatNum(currentStaff.length),
                    active: formatNum(activeUnits),
                    load: `${avgLoad}%`,
                    missions: formatNum(missionCount || 0)
                });

            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">Management</span>
                                <ChevronRight className="w-2.5 h-2.5 text-neutral-dark/20" />
                                <span className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Elite Artisans</span>
                            </div>
                            <div className="flex items-center gap-6">
                                <h2 className="text-4xl font-black text-neutral-dark tracking-tighter">Staff <span className="text-brand-primary">Collective</span></h2>
                                <Link to="/admin/staff/new">
                                    <motion.button 
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="bg-brand-primary text-white px-6 py-3 rounded-2xl flex items-center gap-2.5 shadow-xl shadow-brand-primary/20 group"
                                    >
                                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                                        <span className="text-[11px] font-black uppercase tracking-widest">Add Artisan</span>
                                    </motion.button>
                                </Link>
                            </div>
                        </div>
                        <p className="text-neutral-dark/40 text-[13px] font-medium max-w-sm leading-tight text-right">
                            Curating the world's most specialized digital alchemists. Monitor workloads and facilitate high-trust collaboration.
                        </p>
                    </div>

                    {/* Stats Dashboard */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                        <StaffStatCard title="Total Artisans" value={stats.total} icon={Activity} trend="OPTIMAL" />
                        <StaffStatCard title="Active Units" value={stats.active} icon={Activity} trend="+2 THIS MONTH" />
                        <StaffStatCard title="Avg. Workload" value={stats.load} icon={TrendingUp} trend="STABLE" />
                        <StaffStatCard title="Open Missions" value={stats.missions} icon={Briefcase} trend="SCALING" />
                    </div>

                    {/* Filter Bar */}
                    <div className="flex justify-between items-center mb-10">
                        <div className="flex items-center gap-3">
                            <button className="px-6 py-3 bg-[#0F172A] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-900/10">All Roles</button>
                            <button className="px-6 py-3 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-xl text-[10px] font-black uppercase tracking-widest border border-neutral-border/10">Engineering</button>
                            <button className="px-6 py-3 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-xl text-[10px] font-black uppercase tracking-widest border border-neutral-border/10">Design</button>
                            <button className="px-4 py-3 bg-white text-neutral-dark/40 hover:text-brand-primary transition-all rounded-xl border border-neutral-border/10 flex items-center gap-3 group">
                                <Filter className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Filters</span>
                            </button>
                        </div>
                        <div className="relative group w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-dark/20 group-focus-within:text-brand-primary transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Locate artisan..." 
                                className="w-full bg-white border border-neutral-border/10 rounded-xl pl-11 pr-6 py-3 text-[10px] uppercase font-black tracking-widest placeholder:text-neutral-dark/20 focus:ring-2 focus:ring-brand-primary/10 transition-all outline-none"
                            />
                        </div>
                    </div>

                    {/* Staff Grid */}
                    {loading ? (
                        <div className="flex justify-center items-center py-40">
                            <div className="w-8 h-8 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin"></div>
                        </div>
                    ) : staff.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
                            {staff.map((member) => (
                                <ArtisanCard key={member.id} member={member} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-40 text-neutral-dark/60">
                            <p className="text-lg font-black">No staff members found.</p>
                            <p className="text-sm">Add new staff using the "Add Artisan" button above.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminStaff;
