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
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

const StaffStatCard = ({ title, value, icon: Icon, trend }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden"
    >
        <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-brand-primary">
                <Icon className="w-5 h-5" />
            </div>
            {trend && (
                <span className="text-[10px] font-black text-brand-primary bg-indigo-50 px-2 py-1 rounded-full italic tracking-widest">
                    {trend}
                </span>
            )}
        </div>
        <p className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] mb-1">{title}</p>
        <h3 className="text-3xl font-black text-neutral-dark tracking-tighter">{value}</h3>
    </motion.div>
);

const ArtisanCard = ({ member }) => {
    // Generate simulated workload if not provided
    const workload = member.load || Math.floor(Math.random() * 60) + 20;
    
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-[2.5rem] border border-neutral-border/20 shadow-sm overflow-hidden group flex flex-col h-full"
        >
            {/* Upper Profile Section */}
            <div className="p-8 pb-4 relative">
                <div className="absolute top-8 right-8">
                    <button className="p-2 hover:bg-neutral-bg rounded-xl text-neutral-dark/20 hover:text-neutral-dark transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                </div>
                
                <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                        <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden ring-1 ring-neutral-border/20">
                            <img 
                                src={member.img || "/Aryan_Varma.png"} 
                                alt={member.name} 
                                className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" 
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-primary rounded-full border-4 border-white flex items-center justify-center text-white shadow-lg">
                            <Rating className="w-3 h-3 fill-white" />
                        </div>
                    </div>
                    
                    <h3 className="text-xl font-black text-neutral-dark tracking-tighter mb-1">{member.name}</h3>
                    <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] italic mb-4">{member.role}</p>
                    
                    <div className="flex items-center gap-3 mb-6">
                        <button className="w-9 h-9 rounded-xl bg-neutral-bg/50 flex items-center justify-center text-neutral-dark/30 hover:bg-brand-primary hover:text-white transition-all shadow-xs">
                            <Activity className="w-4 h-4" />
                        </button>
                        <button className="w-9 h-9 rounded-xl bg-neutral-bg/50 flex items-center justify-center text-neutral-dark/30 hover:bg-brand-primary hover:text-white transition-all shadow-xs">
                            <Mail className="w-4 h-4" />
                        </button>
                        <button className="w-9 h-9 rounded-xl bg-neutral-bg/50 flex items-center justify-center text-neutral-dark/30 hover:bg-brand-primary hover:text-white transition-all shadow-xs">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Workload & Capabilities */}
            <div className="px-8 pb-8 flex-grow">
                <div className="pt-6 border-t border-neutral-border/10">
                    <div className="flex justify-between items-end mb-3">
                        <p className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest">Active Bandwidth</p>
                        <p className="text-[14px] font-black text-neutral-dark italic">{workload}%</p>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden mb-6">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${workload}%` }}
                            className={`h-full rounded-full ${workload > 80 ? 'bg-rose-500' : 'bg-brand-primary'}`}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {['Systems', 'Logic', 'Vision'].map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-neutral-bg text-[9px] font-black text-neutral-dark/40 uppercase tracking-widest rounded-lg">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Action */}
            <button className="w-full py-5 bg-neutral-bg/30 hover:bg-brand-primary/5 text-[10px] font-black text-neutral-dark/20 hover:text-brand-primary uppercase tracking-[0.4em] transition-all border-t border-neutral-border/10 group-hover:border-brand-primary/10">
                View Protocol <ChevronRight className="w-3 h-3 inline-block ml-1 group-hover:translate-x-1 transition-transform" />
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
                    .from('staff')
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
        <div className="flex min-h-screen bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col">
                <AdminHeader />
                
                <main className="p-8 overflow-y-auto">
                    {/* Header */}
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Management</span>
                                <ChevronRight className="w-3 h-3 text-neutral-dark/20" />
                                <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Elite Artisans</span>
                            </div>
                            <h2 className="text-5xl font-black text-neutral-dark tracking-tighter mb-4">Staff <span className="text-brand-primary">Collective</span></h2>
                            <p className="text-neutral-dark/40 text-[14px] font-medium max-w-2xl leading-relaxed">
                                Curating the world's most specialized digital alchemists. Monitor workloads, facilitate high-trust collaboration, and scale the collective intelligence.
                            </p>
                        </div>
                        <Link to="/admin/staff/new">
                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-brand-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 group"
                            >
                                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                <span className="text-[12px] font-black uppercase tracking-widest">Add Artisan</span>
                            </motion.button>
                        </Link>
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
                        <div className="flex items-center gap-4">
                            <button className="px-8 py-3.5 bg-[#0F172A] text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-indigo-900/10">All Roles</button>
                            <button className="px-8 py-3.5 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-xl text-[11px] font-black uppercase tracking-widest border border-neutral-border/20">Engineering</button>
                            <button className="px-8 py-3.5 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-xl text-[11px] font-black uppercase tracking-widest border border-neutral-border/20">Design</button>
                            <button className="p-3.5 bg-white text-neutral-dark/40 hover:text-brand-primary transition-all rounded-xl border border-neutral-border/20 flex items-center gap-3 group">
                                <Filter className="w-4 h-4" />
                                <span className="text-[11px] font-black uppercase tracking-widest">Filters</span>
                            </button>
                        </div>
                        <div className="relative group w-72">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 group-focus-within:text-brand-primary transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Locate artisan..." 
                                className="w-full bg-white border border-neutral-border/20 rounded-xl pl-12 pr-6 py-3.5 text-[11px] uppercase font-black tracking-widest placeholder:text-neutral-dark/20 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                            />
                        </div>
                    </div>

                    {/* Staff Grid */}
                    {loading ? (
                        <div className="flex justify-center items-center py-40">
                            <div className="w-8 h-8 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin"></div>
                        </div>
                    ) : staff.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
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
