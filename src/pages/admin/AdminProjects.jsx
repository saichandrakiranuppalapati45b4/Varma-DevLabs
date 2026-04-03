import React from 'react';
import { motion } from 'framer-motion';
import { 
    Plus, 
    Search, 
    Filter, 
    MoreHorizontal, 
    ChevronRight, 
    Clock, 
    CheckCircle2, 
    Layout, 
    Box, 
    Code2, 
    Globe,
    Calendar,
    ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { supabase } from '../../lib/supabase';

const FeaturedProjectCard = ({ project }) => {
    if (!project) return null;
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 lg:col-span-8 bg-white rounded-[1.5rem] border border-neutral-border/20 shadow-sm overflow-hidden flex flex-col md:flex-row h-full group"
        >
            {/* Project Visual */}
            <div className="w-full md:w-2/5 bg-[#0F172A] relative overflow-hidden flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 to-transparent"></div>
                <motion.img 
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    src={project.hero_image || "/showcase_nexus.png"} 
                    alt={project.name} 
                    className="w-full h-auto object-contain relative z-10 drop-shadow-2xl rounded-2xl"
                />
                <div className="absolute bottom-6 left-6 z-20">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[9px] font-black text-white uppercase tracking-widest">Priority Alpha</span>
                </div>
            </div>

            {/* Project Details */}
            <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-2xl font-black text-neutral-dark tracking-tighter mb-2">{project.name}</h3>
                            <p className="text-[12px] text-neutral-dark/40 font-medium max-w-xs leading-relaxed">{project.description}</p>
                        </div>
                        <span className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[9px] font-black uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse"></div>
                            {project.phase}
                        </span>
                    </div>

                    <div className="flex items-center gap-6 mb-8">
                        <div className="flex -space-x-3">
                            {(project.avatars || []).map((img, i) => (
                                <img key={i} src={img} className="w-10 h-10 rounded-full border-4 border-white object-cover shadow-sm" />
                            ))}
                            <div className="w-10 h-10 rounded-full border-4 border-white bg-neutral-bg flex items-center justify-center text-[10px] font-black text-neutral-dark/30 shadow-sm">+4</div>
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.2em] mb-0.5">Assigned Team</p>
                            <p className="text-[11px] font-black text-neutral-dark tracking-tight">Core Architecture & Design</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-end mb-3">
                            <p className="text-[11px] font-black text-neutral-dark uppercase tracking-widest">Pipeline Progress</p>
                            <p className="text-xl font-black text-neutral-dark tracking-tighter">{project.progress}%</p>
                        </div>
                        <div className="h-2 w-full bg-neutral-bg rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${project.progress}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-linear-to-r from-indigo-500 to-brand-primary rounded-full shadow-lg shadow-indigo-500/20"
                            ></motion.div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-[0.2em] text-neutral-dark/30 grayscale opacity-60">
                        <span className="text-brand-primary grayscale-0 opacity-100">Design</span>
                        <span className="text-indigo-600 grayscale-0 opacity-100">Dev</span>
                        <span>QA</span>
                        <span>Live</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const MilestoneCard = ({ title, project, date, type }) => (
    <div className="flex items-center gap-4 group cursor-pointer p-4 rounded-2xl hover:bg-neutral-bg transition-all border border-transparent hover:border-neutral-border/20">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${type === 'audit' ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-500'}`}>
            {type === 'audit' ? <Calendar className="w-5 h-5" /> : <Box className="w-5 h-5" />}
        </div>
        <div className="flex-grow">
            <h4 className="text-[12px] font-black text-neutral-dark tracking-tight mb-0.5 group-hover:text-brand-primary transition-colors">{title}</h4>
            <p className="text-[10px] text-neutral-dark/30 font-medium tracking-tight uppercase">{project} • {date}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-neutral-dark/20 group-hover:translate-x-1 transition-transform" />
    </div>
);

const ProjectGridCard = ({ name, type, status, progress, colors, avatars }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm group cursor-pointer hover:shadow-md transition-all"
    >
        <div className="flex justify-between items-start mb-8">
            <div className={`w-10 h-10 ${colors.bg} ${colors.text} rounded-xl flex items-center justify-center`}>
                <Layout className="w-4 h-4" />
            </div>
            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${colors.badgeBg} ${colors.badgeText}`}>
                {status}
            </span>
        </div>
        <h4 className="text-lg font-black text-neutral-dark tracking-tighter mb-2">{name}</h4>
        <p className="text-[11px] text-neutral-dark/30 font-medium mb-8 leading-relaxed italic line-clamp-2">{type}</p>
        
        <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden mb-6">
            <div className={`h-full ${colors.progress} rounded-full opacity-50`} style={{ width: `${progress}%` }}></div>
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-neutral-bg">
            <div className="flex -space-x-2">
                {(avatars || []).map((img, i) => (
                    <img key={i} src={img} className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                ))}
            </div>
            <button className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-widest group-hover:text-brand-primary transition-colors flex items-center gap-2">
                View Details <ArrowUpRight className="w-3 h-3" />
            </button>
        </div>
    </motion.div>
);

const AdminProjects = () => {
    const [projects, setProjects] = React.useState([]);
    const [archivedProjects, setArchivedProjects] = React.useState([]);
    const [milestones, setMilestones] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProjectsData = async () => {
            try {
                // Fetch Active Projects
                const { data: activeData } = await supabase
                    .from('admin_projects')
                    .select('*')
                    .neq('status', 'live')
                    .neq('status', 'archived')
                    .order('created_at', { ascending: false });
                
                // Fetch Archived/Live Projects
                const { data: archiveData } = await supabase
                    .from('admin_projects')
                    .select('*')
                    .or('status.eq.live,status.eq.archived')
                    .order('created_at', { ascending: false });

                // Fetch Milestones
                const { data: milestoneData } = await supabase
                    .from('milestones')
                    .select('*')
                    .order('due_date', { ascending: true })
                    .limit(5);

                if (activeData) setProjects(activeData);
                if (archiveData) setArchivedProjects(archiveData);
                if (milestoneData) setMilestones(milestoneData);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjectsData();
    }, []);

    const featuredProject = projects.find(p => p.featured) || projects[0];
    const gridProjects = projects.filter(p => p.id !== featuredProject?.id);
    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Header Section */}
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Console</span>
                                <ChevronRight className="w-3 h-3 text-neutral-dark/20" />
                                <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Projects</span>
                            </div>
                    <h2 className="text-4xl font-black text-neutral-dark tracking-tighter mb-4">Digital Masterpieces</h2>
                            <p className="text-neutral-dark/40 text-[14px] font-medium max-w-xl leading-relaxed">
                                Curating and managing high-end digital experiences across the development lifecycle.
                            </p>
                        </div>
                        <Link to="/admin/projects/new">
                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-brand-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 group"
                            >
                                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                <span className="text-[12px] font-black uppercase tracking-widest">New Project</span>
                            </motion.button>
                        </Link>
                    </div>

                    {/* Filters & Stats Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-8 mb-12">
                        <div className="flex items-center gap-4">
                            <button className="px-8 py-4 bg-[#0F172A] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-indigo-900/10">All Projects</button>
                            <button className="px-8 py-4 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-2xl text-[11px] font-black uppercase tracking-widest border border-neutral-border/20">Web Apps</button>
                            <button className="px-8 py-4 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-2xl text-[11px] font-black uppercase tracking-widest border border-neutral-border/20">Brand Identity</button>
                            <button className="px-8 py-4 bg-white text-neutral-dark/40 hover:bg-neutral-bg transition-colors rounded-2xl text-[11px] font-black uppercase tracking-widest border border-neutral-border/20">E-Commerce</button>
                            <button className="p-4 bg-white text-neutral-dark/40 hover:text-brand-primary transition-all rounded-2xl border border-neutral-border/20 flex items-center gap-3 group">
                                <Filter className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                                <span className="text-[11px] font-black uppercase tracking-widest">More Filters</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-12 px-8 py-4 bg-white/50 border border-neutral-border/10 rounded-[1.5rem]">
                            <div>
                                <p className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] mb-1">Total Active</p>
                                <p className="text-3xl font-black text-neutral-dark tracking-tighter">{projects.length.toString().padStart(2, '0')}</p>
                            </div>
                            <div className="w-px h-10 bg-neutral-border/20"></div>
                            <div className="text-right">
                                <p className="text-[9px] font-black text-brand-primary uppercase tracking-[0.3em] mb-1">Deployment Ready</p>
                                <p className="text-3xl font-black text-brand-primary tracking-tighter">{archivedProjects.filter(p => p.status === 'live').length.toString().padStart(2, '0')}</p>
                            </div>
                        </div>
                    </div>

                    {/* Featured & Milestones */}
                    <div className="grid grid-cols-12 gap-8 mb-16">
                        <FeaturedProjectCard project={featuredProject} />
                        
                        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-sm overflow-hidden flex flex-col h-full">
                            <h3 className="text-xl font-black text-neutral-dark tracking-tight mb-8">Upcoming Milestones</h3>
                            <div className="space-y-4 mb-10 overflow-y-auto pr-2 custom-scrollbar">
                                {milestones.map((m, i) => (
                                    <MilestoneCard 
                                        key={i}
                                        title={m.title} 
                                        project={m.project_name} 
                                        date={new Date(m.due_date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })} 
                                        type={m.type} 
                                    />
                                ))}
                                {milestones.length === 0 && !loading && (
                                    <p className="text-neutral-dark/30 text-xs italic">No milestones found.</p>
                                )}
                            </div>
                            <button className="w-full py-4 border border-brand-primary/10 hover:border-brand-primary transition-all rounded-2xl group flex items-center justify-center gap-3">
                                <span className="text-[11px] font-black uppercase tracking-widest text-brand-primary">View Roadmap</span>
                                <ArrowUpRight className="w-4 h-4 text-brand-primary" />
                            </button>
                        </div>
                    </div>

                    {/* Grid of Projects */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        {gridProjects.map((project, i) => {
                            const colors = i % 3 === 0 
                                ? { bg: 'bg-blue-50', text: 'text-blue-500', badgeBg: 'bg-neutral-bg', badgeText: 'text-neutral-dark/50', progress: 'bg-blue-500' }
                                : i % 3 === 1
                                ? { bg: 'bg-purple-50', text: 'text-purple-500', badgeBg: 'bg-rose-50', badgeText: 'text-rose-500', progress: 'bg-rose-500' }
                                : { bg: 'bg-indigo-50', text: 'text-indigo-600', badgeBg: 'bg-indigo-50', badgeText: 'text-indigo-600', progress: 'bg-indigo-600' };
                            
                            return (
                                <ProjectGridCard 
                                    key={project.id}
                                    name={project.name} 
                                    type={project.description}
                                    status={project.phase}
                                    progress={project.progress}
                                    colors={colors}
                                    avatars={project.avatars}
                                />
                            );
                        })}
                    </div>

                    {/* Archive Section */}
                    <section className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/20 shadow-xs mb-12">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-2xl font-black text-neutral-dark tracking-tighter">Archive & Passive Cycles</h3>
                            <div className="flex items-center gap-4 bg-neutral-bg p-1.5 rounded-xl">
                                <button className="p-2 px-4 shadow-xs bg-white rounded-lg"><Layout className="w-4 h-4 text-neutral-dark" /></button>
                                <button className="p-2 px-4"><Search className="w-4 h-4 text-neutral-dark/20" /></button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-dark/20 border-b border-neutral-bg">
                                        <th className="pb-6 pl-4">Project Name</th>
                                        <th className="pb-6">Status</th>
                                        <th className="pb-6">Timeline</th>
                                        <th className="pb-6">Last Commit</th>
                                        <th className="pb-6 text-right pr-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-bg">
                                    {archivedProjects.map((proj, i) => (
                                        <tr key={i} className="group hover:bg-neutral-bg/30 transition-colors">
                                            <td className="py-6 pl-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-neutral-bg flex items-center justify-center text-neutral-dark/20">
                                                        {proj.status === 'live' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Clock className="w-5 h-5" />}
                                                    </div>
                                                    <div>
                                                        <p className="text-[15px] font-black text-neutral-dark">{proj.name}</p>
                                                        <p className="text-[10px] font-medium text-neutral-dark/30 tracking-tight">Client: {proj.client}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest
                                                    ${proj.status === 'live' ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'}
                                                `}>
                                                    {proj.status === 'live' ? 'Active / Live' : 'On Hold'}
                                                </span>
                                            </td>
                                            <td className="text-[12px] font-black text-neutral-dark/50 tracking-tight font-mono">{new Date(proj.created_at).toLocaleDateString()} - {proj.status === 'live' ? 'Complete' : 'Paused'}</td>
                                            <td className="text-[12px] font-black text-neutral-dark/50 tracking-tight">{proj.last_commit || 'No commits'}</td>
                                            <td className="text-right pr-4">
                                                <button className="text-neutral-dark/20 hover:text-neutral-dark transition-colors">
                                                    <MoreHorizontal className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-8 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-neutral-dark/20">
                            <p>Showing {archivedProjects.length} of {archivedProjects.length} archived projects</p>
                            <div className="flex items-center gap-4">
                                <button className="px-6 py-2 bg-neutral-bg rounded-lg hover:text-neutral-dark transition-colors">Prev</button>
                                <button className="px-6 py-2 bg-[#0F172A] text-white rounded-lg">Next</button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default AdminProjects;
