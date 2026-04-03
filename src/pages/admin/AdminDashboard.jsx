import React from 'react';
import { motion } from 'framer-motion';
import { 
    Rocket, 
    Users, 
    Zap, 
    TrendingUp, 
    MoreHorizontal, 
    ArrowRight, 
    Search, 
    Filter, 
    Mail, 
    UserPlus, 
    Activity,
    Beaker
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <motion.div 
        whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}
        className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm transition-all text-center lg:text-left"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-4 h-4" />
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${trend.startsWith('+') ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500'}`}>
                {trend}
            </div>
        </div>
        <h3 className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-[0.2em] mb-1">{title}</h3>
        <p className="text-2xl font-black text-neutral-dark tracking-tighter">{value}</p>
    </motion.div>
);

const ProjectCard = ({ name, type, progress, phase, due, avatars }) => (
    <div className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm relative group hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <Zap className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="text-sm font-black text-neutral-dark tracking-tight">{name}</h4>
                    <p className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest">{type}</p>
                </div>
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">{phase}</span>
        </div>
        
        <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-neutral-dark/40">
                <span>Progress</span>
                <span>{progress}%</span>
            </div>
            <div className="h-2 w-full bg-neutral-bg rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-indigo-500 rounded-full"
                ></motion.div>
            </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-neutral-bg">
            <div className="flex -space-x-3">
                {avatars.map((a, i) => (
                    <img key={i} src={a} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-neutral-bg flex items-center justify-center text-[10px] font-black text-neutral-dark/30">+2</div>
            </div>
            <span className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-widest">{due}</span>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [leads, setLeads] = React.useState([]);
    const [projects, setProjects] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [admin, setAdmin] = React.useState(null);

    const [counts, setCounts] = React.useState({
        projects: 0,
        leads: 0,
        experiments: 0,
        growth: 0,
        efficiency: "94",
        managedValue: "$0M",
        initiatives: 0,
        leadsTrend: "+0 this week",
        projectsTrend: "+0 this month",
        managedValueTrend: "Stable",
        chartData: [10, 10, 10, 10, 10, 10]
    });
    const [labExperiments, setLabExperiments] = React.useState([]);

    React.useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                let adminData = null;
                let leadsData = null;
                let projectsData = null;
                let labData = null;
                let pCount = 0;
                let lCount = 0;
                let eCount = 0;

                // Fetch Admin
                const { data } = await supabase
                    .from('team_members')
                    .select('*')
                    .eq('name', 'Aryan Varma')
                    .single();
                adminData = data;

                // Fetch Leads List
                const { data: lListData } = await supabase
                    .from('leads')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(3);
                leadsData = lListData;
                
                // Fetch Projects List
                const { data: pListData } = await supabase
                    .from('admin_projects')
                    .select('*')
                    .eq('status', 'active')
                    .limit(2);
                projectsData = pListData;

                // Fetch counts & stats
                const { count: pc } = await supabase.from('admin_projects').select('*', { count: 'exact', head: true }).eq('status', 'active');
                const { count: lc } = await supabase.from('leads').select('*', { count: 'exact', head: true });
                const { count: ec } = await supabase.from('experiments').select('*', { count: 'exact', head: true });
                pCount = pc;
                lCount = lc;
                eCount = ec;
                
                // Fetch Lab Experiments Sidebar
                const { data: lbData } = await supabase
                    .from('experiments')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(2);
                labData = lbData;

                // Fetch Executive Stats
                const { data: execData } = await supabase
                    .from('executive_stats')
                    .select('*')
                    .maybeSingle();

                const totalLeadValue = (await supabase.from('leads').select('value')).data?.reduce((acc, l) => acc + (l.value || 0), 0) || 0;

                if (leadsData) setLeads(leadsData);
                if (projectsData) setProjects(projectsData);
                if (labData) setLabExperiments(labData);
                if (adminData) setAdmin(adminData);
                
                // Calculate Trends & Chart
                const sevenDaysAgo = new Date();
                sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
                const weeklyLeadsCount = leadsData?.filter(l => new Date(l.created_at) > sevenDaysAgo).length || 0;
                
                const thirtyDaysAgo = new Date();
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                const { count: recentProjectsCount } = await supabase.from('admin_projects').select('*', { count: 'exact', head: true }).gt('created_at', thirtyDaysAgo.toISOString());

                const dailyCounts = [];
                for (let i = 5; i >= 0; i--) {
                    const d = new Date();
                    d.setDate(d.getDate() - i);
                    const count = leadsData?.filter(l => new Date(l.created_at).toDateString() === d.toDateString()).length || 0;
                    dailyCounts.push(count);
                }
                const maxCount = Math.max(...dailyCounts, 1);
                const chartBars = dailyCounts.map(c => Math.max((c / maxCount) * 100, 10));

                const mvTrend = execData?.last_updated ? `Update ${new Date(execData.last_updated).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}` : "Stable";

                setCounts({
                    projects: pCount || 0,
                    leads: lCount || 0,
                    experiments: eCount || 0,
                    growth: totalLeadValue,
                    efficiency: execData?.success_rate || "94",
                    managedValue: execData?.managed_value || "$0M",
                    initiatives: execData?.active_initiatives || 0,
                    leadsTrend: `+${weeklyLeadsCount} this week`,
                    projectsTrend: `+${recentProjectsCount || 0} this month`,
                    managedValueTrend: mvTrend,
                    chartData: chartBars
                });

            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Welcome Greeting */}
                    <div className="mb-12">
                        <motion.h2 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl font-black text-neutral-dark tracking-tighter mb-3"
                        >
                            Welcome back, {admin?.name?.split(' ')[0] || "Aryan"}.
                        </motion.h2>
                        <p className="text-neutral-dark/40 text-[13px] font-medium tracking-tight">
                            The laboratory is running at <span className="text-brand-primary font-black">{counts.efficiency}% efficiency</span>. You have <span className="text-brand-primary font-black">{counts.leads} total leads</span> and across <span className="text-brand-primary font-black">{counts.projects} active projects</span>.
                        </p>
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                        {/* Main Stream (9 Columns) */}
                        <div className="col-span-12 xl:col-span-9 space-y-12">
                            
                            {/* Stats Grid */}
                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                <StatCard title="Active Initiatives" value={counts.initiatives.toString().padStart(2, '0')} icon={Rocket} trend={counts.projectsTrend} color="bg-blue-50 text-blue-600" />
                                <StatCard title="Total Leads" value={counts.leads.toString().padStart(2, '0')} icon={Users} trend={counts.leadsTrend} color="bg-purple-50 text-purple-600" />
                                <StatCard title="Lab Experiments" value={counts.experiments.toString().padStart(2, '0')} icon={Activity} trend="Steady" color="bg-brand-accent/10 text-brand-accent" />
                                <StatCard title="Managed Value" value={counts.managedValue} icon={TrendingUp} trend={counts.managedValueTrend} color="bg-orange-50 text-orange-600" />
                            </div>

                            {/* Active Projects Header */}
                            <section>
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Active Projects</h3>
                                    <button className="text-[10px] font-black text-brand-primary uppercase tracking-widest hover:translate-x-1 transition-all">View All</button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {projects.map((project, i) => (
                                        <ProjectCard 
                                            key={i}
                                            name={project.name} 
                                            type={project.type} 
                                            progress={project.progress || 0}
                                            phase={project.phase} 
                                            due={(() => {
                                                const diff = new Date(project.due_date) - new Date();
                                                const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
                                                return days > 0 ? `Due in ${days} days` : days === 0 ? 'Due Today' : `${Math.abs(days)} days overdue`;
                                            })()}
                                            avatars={project.avatars || []}
                                        />
                                    ))}
                                    {projects.length === 0 && !loading && (
                                        <p className="text-neutral-dark/30 text-xs italic">No active projects found.</p>
                                    )}
                                </div>
                            </section>

                            {/* Recent Leads Table */}
                            <section className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Recent Leads</h3>
                                    <button className="p-3 bg-neutral-bg rounded-xl hover:bg-neutral-border/20 transition-all">
                                        <Filter className="w-4 h-4 text-neutral-dark/40" />
                                    </button>
                                </div>
                                
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="text-[9px] font-black uppercase tracking-[0.3em] text-neutral-dark/20 border-b border-neutral-bg">
                                                <th className="pb-4 pl-4">Client / Lead</th>
                                                <th className="pb-4">Category</th>
                                                <th className="pb-4">Status</th>
                                                <th className="pb-4">Est. Value</th>
                                                <th className="pb-4 text-right pr-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-bg">
                                            {leads.map((lead, i) => (
                                                <tr key={i} className="group hover:bg-neutral-bg/30 transition-colors">
                                                    <td className="py-4 pl-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-[9px] font-black text-indigo-600">
                                                                {lead.name.substring(0, 2).toUpperCase()}
                                                            </div>
                                                            <div>
                                                                <p className="text-[13px] font-black text-neutral-dark">{lead.name}</p>
                                                                <p className="text-[9px] font-medium text-neutral-dark/30 tracking-tight">{lead.curator || lead.contact_person}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="text-[10px] font-black text-neutral-dark/50 uppercase tracking-widest">{lead.category}</td>
                                                    <td>
                                                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest
                                                            ${lead.status === 'NEW INQUIRY' ? 'bg-[#F0F5FF] text-brand-primary' : lead.status === 'CONTACTED' ? 'bg-orange-50 text-orange-500' : lead.status === 'IN NEGOTIATION' ? 'bg-purple-50 text-purple-500' : 'bg-green-50 text-green-500'}
                                                        `}>
                                                            {lead.status}
                                                        </span>
                                                    </td>
                                                    <td className="text-[13px] font-black text-neutral-dark">${lead.value?.toLocaleString()}</td>
                                                    <td className="text-right pr-4">
                                                        <button className="text-neutral-dark/20 hover:text-neutral-dark transition-colors">
                                                            <MoreHorizontal className="w-4 h-4" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </div>

                        {/* Side Widgets (3 Columns) */}
                        <div className="col-span-12 xl:col-span-3 space-y-10">
                            
                            {/* Lab Experiments */}
                            <section className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm">
                                <div className="flex items-center gap-3 mb-10">
                                    <Beaker className="w-5 h-5 text-brand-purple" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Lab Experiments</h3>
                                </div>
                                 <div className="space-y-8 mb-10">
                                    {labExperiments.map((exp, i) => (
                                        <div key={exp.id} className={`relative pl-6 border-l-2 ${i === 0 ? 'border-indigo-500' : 'border-orange-200'}`}>
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="text-[11px] font-black text-neutral-dark uppercase tracking-widest">{exp.name}</h4>
                                                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${exp.status === 'Live' ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'}`}>
                                                    {exp.status === 'Live' ? 'Stable' : 'Experimental'}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-neutral-dark/40 font-medium leading-relaxed italic line-clamp-2">{exp.description}</p>
                                            <div className="flex items-center gap-2 mt-2 text-[8px] font-black text-brand-primary italic uppercase tracking-widest">
                                                <div className={`w-1 h-1 rounded-full ${exp.status === 'Live' ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
                                                {exp.status === 'Live' ? 'Active Production' : exp.status === 'Beta' ? 'Optimization Phase' : 'Concept Development'}
                                            </div>
                                        </div>
                                    ))}
                                    {labExperiments.length === 0 && !loading && (
                                        <p className="text-neutral-dark/30 text-[10px] italic">No lab data yet.</p>
                                    )}
                                </div>
                                <button className="w-full py-4 bg-neutral-bg hover:bg-neutral-border/20 transition-all rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest text-neutral-dark/80 group">
                                    Access Lab Portal <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </section>

                            {/* Growth Forecast */}
                            <section className="bg-brand-primary p-6 rounded-[1.5rem] shadow-xl shadow-brand-primary/20 text-white relative overflow-hidden">
                                <div className="relative z-10">
                                    <h3 className="text-xl font-black tracking-tight mb-2">Growth Forecast</h3>
                                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest italic mb-10">Based on current lead velocity</p>
                                    
                                    {/* Visual Chart Placeholder */}
                                    <div className="flex items-end gap-3 h-40 mb-10">
                                        {counts.chartData.map((h, i) => (
                                            <motion.div 
                                                key={i}
                                                initial={{ height: 0 }}
                                                animate={{ height: `${h}%` }}
                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                className={`flex-grow rounded-full ${i === counts.chartData.length - 1 ? 'bg-white' : 'bg-white/20'}`}
                                            ></motion.div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between pt-10 border-t border-white/10">
                                        <div>
                                            <span className="text-[9px] font-black text-white/40 uppercase tracking-widest block mb-1">Estimated Rev.</span>
                                            <span className="text-2xl font-black tracking-tighter">${(counts.growth / 1000).toFixed(1)}k</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-black text-white/40 uppercase tracking-widest block mb-1">Confidence</span>
                                            <span className="text-2xl font-black tracking-tighter">92%</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-white/10 blur-[100px] rounded-full"></div>
                            </section>

                            {/* Quick Actions */}
                            <section className="grid grid-cols-2 gap-4">
                                <button className="flex flex-col items-center gap-4 p-6 bg-white rounded-2xl border border-neutral-border/20 group hover:border-brand-primary transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-dark/40 group-hover:text-neutral-dark transition-colors">Send Report</span>
                                </button>
                                <button className="flex flex-col items-center gap-4 p-6 bg-white rounded-2xl border border-neutral-border/20 group hover:border-brand-primary transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                                        <UserPlus className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-dark/40 group-hover:text-neutral-dark transition-colors">Add Staff</span>
                                </button>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
