import React from 'react';
import { motion } from 'framer-motion';
import { 
    Plus, 
    Search, 
    Filter, 
    MoreVertical, 
    Eye, 
    CheckCircle2, 
    ArrowRight, 
    Sparkles, 
    Video,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    MessageSquare,
    Zap,
    Layout,
    Smartphone,
    Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';

const LeadStatCard = ({ title, value, sub, colorClass }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className={`bg-white p-6 rounded-[1.25rem] border border-neutral-border/20 shadow-sm relative overflow-hidden group`}
    >
        <p className="text-[11px] font-black text-neutral-dark/40 uppercase tracking-widest mb-2">{title}</p>
        <div className="flex items-baseline gap-3">
            <h3 className="text-3xl font-black text-neutral-dark tracking-tighter">{value}</h3>
            <span className={`text-[10px] font-black ${sub.includes('+') || sub.includes('required') ? 'text-brand-primary' : 'text-neutral-dark/30'} uppercase tracking-widest italic`}>{sub}</span>
        </div>
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${colorClass} opacity-60`}></div>
    </motion.div>
);

const LeadListRow = ({ name, contact, email, projectType, value, status, initials, color }) => {
    const statusStyles = {
        'NEW INQUIRY': 'bg-[#F0F5FF] text-brand-primary',
        'CONTACTED': 'bg-orange-50 text-orange-500',
        'IN NEGOTIATION': 'bg-purple-50 text-purple-500',
        'CLOSED': 'bg-neutral-bg text-neutral-dark/30',
    };

    const typeIcons = {
        'AI SOLUTION': Zap,
        'WEB PLATFORM': Globe,
        'MOBILE APP': Smartphone,
    };
    
    const Icon = typeIcons[projectType] || Layout;

    return (
        <tr className="group hover:bg-neutral-bg/30 transition-colors">
            <td className="py-6 pl-6">
                <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center text-[11px] font-black text-white shadow-sm ring-4 ring-white`}>
                        {initials}
                    </div>
                    <div>
                        <p className="text-[14px] font-black text-neutral-dark tracking-tight">{name}</p>
                        <p className="text-[10px] font-medium text-neutral-dark/30 tracking-tight">Contact: {contact} • {email}</p>
                    </div>
                </div>
            </td>
            <td>
                <div className="flex items-center gap-2 px-3 py-1 bg-white border border-neutral-border/20 rounded-lg w-fit shadow-xs">
                    <Icon className="w-3 h-3 text-neutral-dark/40" />
                    <span className="text-[9px] font-black text-neutral-dark/60 uppercase tracking-widest">{projectType}</span>
                </div>
            </td>
            <td>
                <div>
                    <p className="text-[13px] font-black text-neutral-dark">${value}</p>
                    <p className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-[0.2em]">Est. Value</p>
                </div>
            </td>
            <td>
                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${statusStyles[status]}`}>
                    {status}
                </span>
            </td>
            <td className="text-right pr-6">
                <div className="flex items-center justify-end gap-2">
                    <button className="p-3 hover:bg-white rounded-xl text-neutral-dark/20 hover:text-brand-primary transition-all shadow-xs group/btn">
                        <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-3 hover:bg-white rounded-xl text-neutral-dark/20 hover:text-neutral-dark transition-all shadow-xs">
                        <MoreVertical className="w-4 h-4" />
                    </button>
                </div>
            </td>
        </tr>
    );
};

const AdminLeads = () => {
    const [leads, setLeads] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [stats, setStats] = React.useState({
        newInquiries: 0,
        totalPipeline: 0,
        conversionRate: 0,
        pendingFollowups: 0
    });

    React.useEffect(() => {
        const fetchLeadsData = async () => {
            try {
                const { data: leadsData } = await supabase
                    .from('leads')
                    .select('*')
                    .order('created_at', { ascending: false });

                if (leadsData) {
                    setLeads(leadsData);
                    
                    // Simple Stats Calculation
                    const totalVal = leadsData.reduce((acc, lead) => acc + (lead.value || 0), 0);
                    const newCount = leadsData.filter(l => l.status === 'NEW INQUIRY').length;
                    
                    setStats({
                        newInquiries: newCount,
                        totalPipeline: totalVal,
                        conversionRate: leadsData.length > 0 ? ((leadsData.filter(l => l.status === 'CLOSED').length / leadsData.length) * 100).toFixed(1) : 0,
                        pendingFollowups: leadsData.filter(l => l.status === 'CONTACTED' || l.status === 'IN NEGOTIATION').length
                    });
                }
            } catch (error) {
                console.error('Error fetching leads:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeadsData();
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
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-3 block">Inquiry Pipeline</span>
                            <h2 className="text-4xl font-black text-neutral-dark tracking-tighter">Incoming Leads</h2>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center bg-white border border-neutral-border/20 rounded-xl p-1 shadow-xs">
                                <button className="px-4 py-2 bg-[#F0F5FF] text-brand-primary rounded-lg text-[10px] font-black uppercase tracking-widest shadow-xs">List View</button>
                                <button className="px-4 py-2 text-neutral-dark/30 hover:text-neutral-dark rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors">Kanban</button>
                            </div>
                            <Link to="/admin/leads/new">
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="bg-brand-primary text-white px-8 py-3.5 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all group"
                                >
                                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                    <span className="text-[12px] font-black uppercase tracking-widest">New Lead</span>
                                </motion.button>
                            </Link>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        <LeadStatCard title="New Inquiries" value={stats.newInquiries} sub="+4 this week" colorClass="bg-blue-500" />
                        <LeadStatCard title="Total Pipeline" value={`$${(stats.totalPipeline / 1000).toFixed(1)}k`} sub="Estimated" colorClass="bg-purple-500" />
                        <LeadStatCard title="Conversion Rate" value={`${stats.conversionRate}%`} sub="Avg. 30d" colorClass="bg-rose-500" />
                        <LeadStatCard title="Pending Follow-ups" value={stats.pendingFollowups.toString().padStart(2, '0')} sub="Action required" colorClass="bg-neutral-dark" />
                    </div>

                    {/* Filter & Table Section */}
                    <section className="bg-white rounded-[1.5rem] border border-neutral-border/20 shadow-sm overflow-hidden mb-12">
                        {/* Table Controls */}
                        <div className="p-6 border-b border-neutral-bg flex justify-between items-center bg-neutral-bg/10">
                            <div className="flex items-center gap-4">
                                <button className="flex items-center gap-2 px-6 py-3 bg-white border border-neutral-border/20 rounded-xl text-[11px] font-black uppercase tracking-widest text-neutral-dark shadow-xs group">
                                    <Filter className="w-4 h-4 text-neutral-dark/30 group-hover:rotate-180 transition-transform" />
                                    Filter By
                                </button>
                                <div className="flex items-center gap-4 text-neutral-dark/30">
                                    <div className="flex items-center gap-2 cursor-pointer hover:text-neutral-dark transition-colors">
                                        <span className="text-[11px] font-black uppercase tracking-widest">All Project Types</span>
                                        <ChevronDown className="w-4 h-4" />
                                    </div>
                                    <div className="w-px h-6 bg-neutral-border/20"></div>
                                    <div className="flex items-center gap-2 cursor-pointer hover:text-neutral-dark transition-colors">
                                        <span className="text-[11px] font-black uppercase tracking-widest">All Statuses</span>
                                        <ChevronDown className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                            <p className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.2em]">Showing {leads.length} active leads</p>
                        </div>

                        {/* Leads Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <tbody className="divide-y divide-neutral-bg">
                                    {leads.map((lead, i) => (
                                        <LeadListRow 
                                            key={lead.id} 
                                            name={lead.name}
                                            contact={lead.contact_person}
                                            email={lead.email}
                                            projectType={lead.category}
                                            value={lead.value?.toLocaleString()}
                                            status={lead.status}
                                            initials={lead.initials}
                                            color={lead.color_class} 
                                        />
                                    ))}
                                    {leads.length === 0 && !loading && (
                                        <tr>
                                            <td colSpan="5" className="py-12 text-center text-neutral-dark/30 italic">No inquiries found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-6 border-t border-neutral-bg flex justify-between items-center bg-neutral-bg/10">
                            <p className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Showing 1-{leads.length} of {leads.length} inquiries</p>
                            <div className="flex items-center gap-2">
                                <button className="w-10 h-10 rounded-xl border border-neutral-border/20 flex items-center justify-center text-neutral-dark/20 hover:text-neutral-dark hover:bg-white transition-all"><ChevronLeft className="w-5 h-5" /></button>
                                <button className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center text-[12px] font-black shadow-lg shadow-brand-primary/20">1</button>
                                <button className="w-10 h-10 rounded-xl border border-neutral-border/20 flex items-center justify-center text-[12px] font-black text-neutral-dark/40 hover:text-neutral-dark hover:bg-white transition-all">2</button>
                                <button className="w-10 h-10 rounded-xl border border-neutral-border/20 flex items-center justify-center text-neutral-dark/20 hover:text-neutral-dark hover:bg-white transition-all"><ChevronRight className="w-5 h-5" /></button>
                            </div>
                        </div>
                    </section>

                    {/* Insights & Social Section */}
                    <div className="grid grid-cols-12 gap-8 mb-12">
                        {/* Proactive Prospecting */}
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="col-span-12 lg:col-span-9 bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm relative overflow-hidden group"
                        >
                            <div className="relative z-10 max-w-lg">
                                <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4 block italic">Proactive Prospecting</span>
                                <h3 className="text-3xl font-black text-neutral-dark tracking-tighter mb-6 group-hover:scale-[1.01] transition-transform origin-left">Unlock Predictive Insights</h3>
                                <p className="text-neutral-dark/40 text-[14px] font-medium leading-relaxed mb-10">
                                    Our AI Lab suggests <span className="text-brand-primary font-black">4 high-value prospects</span> based on your recent project successes in the Fintech sector.
                                </p>
                                <motion.button 
                                    whileHover={{ x: 5 }}
                                    className="px-10 py-4 bg-[#7D1D4D] text-white rounded-2xl text-[12px] font-black uppercase tracking-widest shadow-xl shadow-rose-900/20 flex items-center gap-3"
                                >
                                    View Suggestions <ArrowRight className="w-4 h-4" />
                                </motion.button>
                            </div>

                            {/* Background Pattern */}
                            <div className="absolute right-[-10%] top-[-20%] opacity-[0.03] rotate-12 pointer-events-none group-hover:rotate-6 transition-transform duration-1000">
                                <Sparkles className="w-[600px] h-[600px]" />
                            </div>
                        </motion.div>

                        {/* Daily Standup Sidebar */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="col-span-12 lg:col-span-3 bg-brand-primary p-6 rounded-[1.5rem] shadow-2xl shadow-brand-primary/30 text-white relative flex flex-col justify-between overflow-hidden"
                        >
                            <div>
                                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4 block italic">Team Sync</span>
                                <h3 className="text-2xl font-black tracking-tighter mb-10">Daily Standup</h3>
                                
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex -space-x-3">
                                        {['/team/team_sarah.png', '/team/team_marcus.png', '/Aryan_Varma.png'].map((img, i) => (
                                            <img key={i} src={img} className="w-10 h-10 rounded-full border-2 border-brand-primary object-cover shadow-lg" />
                                        ))}
                                        <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-white/10 backdrop-blur-md flex items-center justify-center text-[10px] font-black text-white shadow-lg">+2</div>
                                    </div>
                                </div>
                            </div>

                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-[12px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/20 transition-all shadow-xl"
                            >
                                <Video className="w-4 h-4" />
                                Join Call
                            </motion.button>
                            
                            <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-white/10 blur-[80px] rounded-full"></div>
                        </motion.div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLeads;
