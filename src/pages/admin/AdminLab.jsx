import React from 'react';
import { motion } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Beaker,
    Users,
    GitFork,
    DollarSign,
    Globe,
    Lock,
    Box,
    Zap,
    Atom,
    ChevronRight,
    ArrowUpRight,
    Activity,
    Settings
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';
import * as LucideIcons from 'lucide-react';

const LabStatCard = ({ title, value, sub, icon: Icon, colorClass }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-[1.25rem] border border-neutral-border/20 shadow-sm relative overflow-hidden group"
    >
        <div className="flex justify-between items-start mb-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass} transition-all group-hover:scale-110 shadow-sm`}>
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.2em] italic">{sub}</span>
        </div>
        <p className="text-[11px] font-black text-neutral-dark/40 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-3xl font-black text-neutral-dark tracking-tighter">{value}</h3>
    </motion.div>
);

const ExperimentRow = ({ name, description, status, visibility, lastUpdated, icon: Icon, color }) => (
    <tr className="group hover:bg-neutral-bg/30 transition-colors">
        <td className="py-8 pl-8">
            <div className="flex items-center gap-5">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-[16px] font-black text-neutral-dark tracking-tight">{name}</h4>
                    <p className="text-[11px] text-neutral-dark/40 font-medium tracking-tight max-w-[160px] leading-relaxed italic">{description}</p>
                </div>
            </div>
        </td>
        <td>
            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest
                ${status === 'Beta' ? 'bg-purple-50 text-purple-600' : status === 'Live' ? 'bg-green-50 text-green-500' : 'bg-neutral-bg text-neutral-dark/40'}
            `}>
                {status}
            </span>
        </td>
        <td>
            <div className="flex items-center gap-2 text-neutral-dark/60">
                {visibility === 'Public' ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                <span className="text-[11px] font-black uppercase tracking-widest">{visibility}</span>
            </div>
        </td>
        <td>
            <p className="text-[11px] font-black text-neutral-dark/30 tracking-tight leading-relaxed">
                {lastUpdated}
            </p>
        </td>
        <td className="text-right pr-8">
            <button className="p-3 bg-white hover:bg-neutral-bg/50 rounded-xl text-neutral-dark/20 hover:text-brand-primary transition-all shadow-xs">
                <MoreHorizontal className="w-4 h-4" />
            </button>
        </td>
    </tr>
);

const RoadmapItem = ({ quarter, title, description, status }) => (
    <div className="flex gap-6 relative group">
        <div className="flex flex-col items-center">
            <div className={`w-6 h-6 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 
                ${status === 'current' ? 'bg-brand-primary' : 'bg-neutral-border/40'} transition-colors duration-500`}>
                {status === 'current' ? <div className="w-1.5 h-1.5 bg-white rounded-full"></div> : null}
            </div>
            <div className="w-0.5 h-full bg-neutral-bg absolute top-6 bottom-0"></div>
        </div>
        <div className="pb-10">
            <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest block mb-2">{quarter}</span>
            <h4 className="text-[13px] font-black text-neutral-dark tracking-tight mb-1 group-hover:text-brand-primary transition-colors">{title}</h4>
            <p className="text-[10px] text-neutral-dark/40 font-medium leading-relaxed italic">{description}</p>
        </div>
    </div>
);

const ResourceGauge = ({ label, percentage, color }) => (
    <div className="space-y-3">
        <div className="flex justify-between items-end">
            <p className="text-[11px] font-black text-neutral-dark uppercase tracking-widest">{label}</p>
            <p className="text-[11px] font-black text-neutral-dark">{percentage}%</p>
        </div>
        <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`h-full ${color} rounded-full opacity-80 shadow-md`}
            ></motion.div>
        </div>
    </div>
);

const AdminLab = () => {
    const [experiments, setExperiments] = React.useState([]);
    const [stats, setStats] = React.useState({
        active: 0,
        betaUsers: "0",
        forks: "0",
        budget: "$0",
        lastUpdated: null
    });
    const [roadmap, setRoadmap] = React.useState([]);
    const [resources, setResources] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchLabData = async () => {
            try {
                // Fetch Experiments
                const { data: experimentsData, count: eCount } = await supabase
                    .from('experiments')
                    .select('*', { count: 'exact' })
                    .order('created_at', { ascending: false });

                // Fetch Stats
                const { data: execData } = await supabase
                    .from('executive_stats')
                    .select('*')
                    .maybeSingle();

                // Fetch Roadmap
                const { data: roadmapData } = await supabase
                    .from('milestones')
                    .select('*')
                    .order('created_at', { ascending: true });

                // Fetch Resources
                const { data: resourcesData } = await supabase
                    .from('lab_resources')
                    .select('*')
                    .order('name', { ascending: true });

                if (experimentsData) setExperiments(experimentsData);
                if (roadmapData) setRoadmap(roadmapData);
                if (resourcesData) setResources(resourcesData);
                
                if (execData) {
                    setStats({
                        active: eCount || 0,
                        betaUsers: Number(execData.beta_users).toLocaleString(),
                        forks: Number(execData.github_forks).toLocaleString(),
                        budget: execData.research_budget,
                        lastUpdated: execData.last_updated
                    });
                }
            } catch (error) {
                console.error('Error fetching lab data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLabData();
    }, []);
    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Header Section */}
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-3 block italic">Curation Hub</span>
                            <h2 className="text-4xl font-black text-neutral-dark tracking-tighter mb-4">The Lab: R&D Management</h2>
                            <p className="text-neutral-dark/40 text-[14px] font-medium max-w-2xl leading-relaxed">
                                Orchestrate and monitor high-end digital experiments. Curate technical breakthroughs for the public gallery.
                            </p>
                        </div>
                        <Link to="/admin/the-lab/new">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-brand-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all group"
                            >
                                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                <span className="text-[12px] font-black uppercase tracking-widest">Create New Experiment</span>
                            </motion.button>
                        </Link>
                    </div>

                    {/* KPI Stats Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        <LabStatCard title="Active Experiments" value={stats.active.toString().padStart(2, '0')} sub="+2 this mo" icon={Beaker} colorClass="bg-blue-50 text-blue-600" />
                        <LabStatCard title="Beta Users" value={stats.betaUsers} sub="8.4k total" icon={Users} colorClass="bg-purple-50 text-purple-600" />
                        <LabStatCard title="GitHub Forks" value={stats.forks} sub="+12% growth" icon={GitFork} colorClass="bg-rose-50 text-rose-600" />
                        <LabStatCard title="Research Budget" value={stats.budget} sub="Q4 Forecast" icon={DollarSign} colorClass="bg-neutral-bg text-neutral-dark/60" />
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                        {/* Experiments Table (9 columns) */}
                        <div className="col-span-12 lg:col-span-8">
                            <section className="bg-white rounded-[1.5rem] border border-neutral-border/20 shadow-sm overflow-hidden flex flex-col">
                                <div className="p-6 border-b border-neutral-bg flex justify-between items-center bg-neutral-bg/10">
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Managed Experiments</h3>
                                    <div className="flex items-center gap-4">
                                        <button className="p-3 bg-white border border-neutral-border/20 rounded-xl text-neutral-dark/20 hover:text-neutral-dark transition-all shadow-xs"><Search className="w-4 h-4" /></button>
                                        <button className="p-3 bg-white border border-neutral-border/20 rounded-xl text-neutral-dark/20 hover:text-neutral-dark transition-all shadow-xs"><Filter className="w-4 h-4" /></button>
                                    </div>
                                </div>
                                <div className="overflow-x-auto flex-grow">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-dark/20 border-b border-neutral-bg bg-neutral-bg/5">
                                                <th className="py-6 pl-8">Experiment Name</th>
                                                <th className="py-6">Status</th>
                                                <th className="py-6">Visibility</th>
                                                <th className="py-6">Last Updated</th>
                                                <th className="py-6 text-right pr-8">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-bg/50">
                                            {experiments.map((exp, i) => {
                                                const IconComponent = LucideIcons[exp.icon_name] || LucideIcons.Box;
                                                return (
                                                    <ExperimentRow
                                                        key={exp.id}
                                                        name={exp.name} 
                                                        description={exp.description} 
                                                        status={exp.status} 
                                                        visibility={exp.visibility} 
                                                        lastUpdated={new Date(exp.last_updated).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })} 
                                                        icon={IconComponent} 
                                                        color={exp.color_class}
                                                    />
                                                );
                                            })}
                                            {experiments.length === 0 && !loading && (
                                                <tr>
                                                    <td colSpan="5" className="py-12 text-center text-neutral-dark/30 italic">No experiments found in the laboratory.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="p-6 bg-white flex justify-center border-t border-neutral-bg/50">
                                    <button className="text-[11px] font-black text-brand-primary uppercase tracking-[0.3em] hover:scale-105 transition-transform italic">View All {experiments.length} Experiments</button>
                                </div>
                            </section>
                        </div>

                        {/* Roadmap & Resources (3 columns) */}
                        <div className="col-span-12 lg:col-span-4 space-y-8 flex flex-col">
                            {/* R&D Roadmap */}
                            <section className="bg-white p-8 rounded-[1.5rem] border border-neutral-border/20 shadow-sm overflow-hidden flex flex-col">
                                <h3 className="text-lg font-black text-neutral-dark tracking-tight mb-10">R&D Roadmap</h3>
                                <div className="flex-grow space-y-4">
                                    {roadmap.map((item) => (
                                        <RoadmapItem 
                                            key={item.id}
                                            quarter={item.type || "Upcoming"} 
                                            title={item.title} 
                                            description={item.description} 
                                            status={item.status} 
                                        />
                                    ))}
                                    {roadmap.length === 0 && (
                                        <p className="text-[11px] text-neutral-dark/30 italic">No roadmap items scheduled.</p>
                                    )}
                                </div>
                            </section>

                            {/* Lab Resources */}
                            <section className="bg-white p-6 rounded-[1.25rem] border border-neutral-border/20 shadow-sm">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-lg font-black text-neutral-dark tracking-tight">Lab Resources</h3>
                                    <Activity className="w-5 h-5 text-brand-primary" />
                                </div>
                                <div className="space-y-8 mb-10">
                                    {resources.map((res) => (
                                        <ResourceGauge 
                                            key={res.id}
                                            label={res.name} 
                                            percentage={res.percentage} 
                                            color={res.color_class} 
                                        />
                                    ))}
                                    {resources.length === 0 && (
                                        <p className="text-[11px] text-neutral-dark/30 italic">Metrics offline...</p>
                                    )}
                                </div>
                                <button className="w-full py-4 border border-brand-primary/10 hover:border-brand-primary bg-neutral-bg transition-all rounded-2xl group flex items-center justify-center gap-3">
                                    <Settings className="w-4 h-4 text-brand-primary group-hover:rotate-90 transition-transform" />
                                    <span className="text-[11px] font-black uppercase tracking-widest text-brand-primary">Scale Infrastructure</span>
                                </button>
                            </section>
                        </div>

                        {/* Research Velocity section (Wide footer) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="col-span-12 bg-white/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-neutral-border/20 shadow-sm relative overflow-hidden group"
                        >
                            <div className="relative z-10 flex flex-wrap lg:flex-nowrap items-end gap-12">
                                <div className="max-w-md">
                                    <h3 className="text-3xl font-black text-neutral-dark tracking-tighter mb-4">Research Velocity</h3>
                                    <p className="text-neutral-dark/40 text-[14px] font-medium leading-relaxed italic mb-10">
                                        Real-time throughput of the Lab's CI/CD pipelines across all active experiments.
                                    </p>
                                    <div className="flex gap-4">
                                        <div className="bg-white p-4 rounded-2xl flex-grow border border-neutral-border/10 shadow-xs">
                                            <p className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-widest mb-1">Avg Commits</p>
                                            <p className="text-xl font-black text-neutral-dark tracking-tight">142/day</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-2xl flex-grow border border-neutral-border/10 shadow-xs">
                                            <p className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-widest mb-1">Uptime</p>
                                            <p className="text-xl font-black text-neutral-dark tracking-tight">99.98%</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Bar Chart Simulation */}
                                <div className="flex-grow h-48 flex items-end gap-4 overflow-hidden">
                                    {[20, 45, 10, 80, 55, 30, 95, 75, 40, 85, 25, 78, 60].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ duration: 1.5, delay: i * 0.05, ease: "easeOut" }}
                                            className={`flex-grow rounded-full transition-all duration-500
                                                ${i === 6 ? 'bg-indigo-600 shadow-xl shadow-indigo-600/30' : 'bg-[#0F172A]/10 group-hover:bg-[#0F172A]/20'}
                                            `}
                                        ></motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Stylized background glow */}
                            <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-brand-primary/5 blur-[100px] rounded-full"></div>
                        </motion.div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLab;
