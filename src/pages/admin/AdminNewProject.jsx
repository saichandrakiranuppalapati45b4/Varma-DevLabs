import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Plus, 
    Save, 
    Zap, 
    ChevronDown, 
    Users, 
    Cpu, 
    Globe, 
    Database, 
    CheckCircle2, 
    Clock, 
    DollarSign,
    Code,
    Sparkles,
    ArrowRight,
    TrendingDown,
    Layout,
    Activity
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const RoadmapStep = ({ title, description, weeks, status }) => (
    <div className="flex gap-6 relative group">
        <div className="flex flex-col items-center">
            <div className={`w-5 h-5 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 
                ${status === 'current' ? 'bg-brand-primary animate-pulse' : 'bg-neutral-border/40'} transition-colors duration-500`}>
            </div>
            <div className="w-0.5 h-full bg-neutral-bg absolute top-5 bottom-0"></div>
        </div>
        <div className="pb-10">
            <h4 className="text-[13px] font-black text-neutral-dark tracking-tight mb-1 group-hover:text-brand-primary transition-colors">{title}</h4>
            <p className="text-[10px] text-neutral-dark/40 font-medium leading-relaxed italic mb-2">{description}</p>
            <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">{weeks}</span>
        </div>
    </div>
);

const TechCard = ({ name, icon: Icon, description, active }) => (
    <motion.div 
        whileHover={{ scale: 1.02 }}
        className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-4 shadow-xs
            ${active ? 'bg-brand-primary border-brand-primary shadow-xl shadow-brand-primary/10' : 'bg-white border-neutral-border/10 hover:border-brand-primary/30'}
        `}
    >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center 
            ${active ? 'bg-white/10 text-white' : 'bg-neutral-bg text-neutral-dark/40'}
        `}>
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <h5 className={`text-[12px] font-black tracking-tight ${active ? 'text-white' : 'text-neutral-dark'}`}>{name}</h5>
            <p className={`text-[9px] font-medium leading-tight ${active ? 'text-white/60' : 'text-neutral-dark/30'}`}>{description}</p>
        </div>
    </motion.div>
);

const ArtisanBadge = ({ name, role, load, active, img }) => (
    <div className={`p-4 rounded-3xl border flex items-center gap-4 transition-all hover:shadow-md cursor-pointer
        ${active ? 'bg-white border-brand-primary ring-1 ring-brand-primary/20' : 'bg-neutral-bg/30 border-transparent'}
    `}>
        <img src={img} className="w-12 h-12 rounded-full object-cover shadow-sm border-2 border-white ring-1 ring-neutral-border/10" alt={name} />
        <div className="flex-grow">
            <h5 className="text-[12px] font-black text-neutral-dark tracking-tight">{name}</h5>
            <p className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-widest italic">{role}</p>
            <div className="mt-3 flex items-center justify-between">
                <div className="h-1 flex-grow bg-neutral-border/10 rounded-full overflow-hidden mr-4">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${load}%` }} className="h-full bg-brand-primary opacity-60"></motion.div>
                </div>
                <span className="text-[9px] font-black text-neutral-dark/40 shrink-0">{load === 100 ? 'FULL' : `LOAD: ${load}%`}</span>
            </div>
        </div>
        <button className={`text-[9px] font-black uppercase tracking-widest italic transition-colors
            ${active ? 'text-brand-primary' : 'text-neutral-dark/20 hover:text-neutral-dark'}
        `}>
            {active ? '✓ ACTIVE' : 'ASSIGN'}
        </button>
    </div>
);

const AdminNewProject = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        client: 'Aether Global',
        type: 'Digital Masterpiece',
        description: '',
        value: 250000,
        phase: 'Phase 01',
        due_date: new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0]
    });

    const handleInitiate = async () => {
        if (!formData.name || !formData.description) {
            alert('Please fill in the project nomenclature and strategic objective.');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase
                .from('admin_projects')
                .insert([{
                    name: formData.name,
                    client: formData.client,
                    type: formData.type,
                    description: formData.description,
                    value: formData.value,
                    phase: formData.phase,
                    due_date: formData.due_date,
                    progress: 0,
                    status: 'active',
                    avatars: ['/team/team_sarah.png', '/team/team_marcus.png']
                }]);

            if (error) throw error;
            
            navigate('/admin/projects');
        } catch (error) {
            console.error('Error creating project:', error);
            alert('Error creating project. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto">
                    {/* Page Header */}
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-3 block italic">Digital Curation Phase I</span>
                            <h2 className="text-5xl font-black text-neutral-dark tracking-tighter mb-4">Project <span className="text-brand-primary">Genesis</span></h2>
                            <p className="text-neutral-dark/40 text-[14px] font-medium max-w-2xl leading-relaxed">
                                Instantiate a new masterpiece. Define the architectural bounds and select the elite artisans to manifest this digital vision.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="px-8 py-3.5 bg-white border border-neutral-border/20 rounded-2xl text-[12px] font-black uppercase tracking-widest text-neutral-dark hover:bg-neutral-bg transition-colors shadow-xs">Save Draft</button>
                            <motion.button 
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleInitiate}
                                disabled={loading}
                                className={`bg-brand-primary text-white px-10 py-3.5 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <Zap className={`w-5 h-5 fill-white ${loading ? 'animate-spin' : ''}`} />
                                <span className="text-[12px] font-black uppercase tracking-widest">{loading ? 'Initiating...' : 'Initiate Protocol'}</span>
                            </motion.button>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-8 mb-12">
                        {/* Left Col: Core Parameters */}
                        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                            <section className="bg-white p-10 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <div className="flex items-center gap-3 mb-10">
                                    <Sparkles className="w-5 h-5 text-brand-primary" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Core Parameters</h3>
                                </div>
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Initiative Nomenclature</label>
                                        <input 
                                            type="text" 
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="e.g. Project 'Lumina' Rebirth" 
                                            className="w-full px-8 py-5 bg-neutral-bg border-none rounded-2xl text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Client Entity</label>
                                            <div className="relative group">
                                                <select 
                                                    value={formData.client}
                                                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                                                    className="w-full px-8 py-5 bg-neutral-bg border-none rounded-2xl text-[13px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider"
                                                >
                                                    <option>Aether Global</option>
                                                    <option>Nexus Systems</option>
                                                    <option>Lumina Foundries</option>
                                                </select>
                                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none group-hover:text-brand-primary transition-colors" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Engagement Type</label>
                                            <div className="relative group">
                                                <select 
                                                    value={formData.type}
                                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                                    className="w-full px-8 py-5 bg-neutral-bg border-none rounded-2xl text-[13px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider"
                                                >
                                                    <option>Digital Masterpiece</option>
                                                    <option>R&D Experiment</option>
                                                    <option>Strategy Workshop</option>
                                                </select>
                                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none group-hover:text-brand-primary transition-colors" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Strategic Objective</label>
                                        <textarea 
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Define the transcendent purpose of this initiative..." 
                                            rows="6"
                                            className="w-full px-8 py-6 bg-neutral-bg border-none rounded-[1.5rem] text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner resize-none leading-relaxed"
                                        ></textarea>
                                    </div>
                                </div>
                            </section>

                            {/* Elite Artisans Section */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <div className="flex justify-between items-center mb-10">
                                    <div className="flex items-center gap-3">
                                        <Users className="w-5 h-5 text-brand-primary" />
                                        <h3 className="text-xl font-black text-neutral-dark tracking-tight">Elite Artisans</h3>
                                    </div>
                                    <button className="flex items-center gap-2 text-brand-primary text-[10px] font-black uppercase tracking-widest italic group">
                                        <Clock className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                                        Browse Repository
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <ArtisanBadge name="Elena Voss" role="Lead Curator" load={85} img="/team/team_sarah.png" />
                                    <ArtisanBadge name="Marcus Chen" role="System Architect" load={40} img="/team/team_marcus.png" active={true} />
                                    <ArtisanBadge name="Sloane Riley" role="Growth Strategist" load={60} img="/Aryan_Varma.png" />
                                </div>
                            </section>
                        </div>

                        {/* Right Col: Resource, Stack, Roadmap */}
                        <div className="col-span-12 lg:col-span-4 space-y-8">
                            {/* Resource Allocation */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm overflow-hidden">
                                <div className="flex items-center gap-3 mb-10">
                                    <Layout className="w-5 h-5 text-brand-primary" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Resource Allocation</h3>
                                </div>
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Estimated Time Pool</label>
                                            <span className="text-[11px] font-black text-brand-primary uppercase tracking-widest">1,250 HRS</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden relative">
                                            <div className="absolute top-0 left-0 h-full bg-brand-primary w-2/3 shadow-lg"></div>
                                            <div className="absolute top-1/2 -translate-y-1/2 left-2/3 -translate-x-1/2 w-4 h-4 bg-white border-2 border-brand-primary rounded-full shadow-md z-10"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Budget Threshold</label>
                                        <div className="relative group">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-dark/30 font-black text-[18px]">$</div>
                                            <input 
                                                type="number" 
                                                value={formData.value}
                                                onChange={(e) => setFormData({ ...formData, value: parseInt(e.target.value) })}
                                                className="w-full pl-12 pr-8 py-5 bg-neutral-bg border-none rounded-2xl text-[20px] font-black text-neutral-dark/60 focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner tracking-tight"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Technical Stack */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm overflow-hidden">
                                <div className="flex items-center gap-3 mb-10">
                                    <Cpu className="w-5 h-5 text-brand-primary" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Technical Stack</h3>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <TechCard name="Next.js Framework" icon={Globe} description="Production grade react for edge." />
                                    <TechCard name="LLM Integration" icon={Sparkles} description="Language synthesis pipelines." active={true} />
                                    <TechCard name="AWS Infinity" icon={Database} description="Zero-latency cloud orchestration." />
                                    <TechCard name="Supabase Realtime" icon={Activity} description="Low-latency state syncing." />
                                </div>
                            </section>

                            {/* Strategic Roadmap */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm flex flex-col">
                                <div className="flex items-center gap-3 mb-10">
                                    <TrendingDown className="w-5 h-5 rotate-180 text-brand-primary" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Strategic Roadmap</h3>
                                </div>
                                <div className="flex-grow">
                                    <RoadmapStep 
                                        title="UX Architecture" 
                                        description="Manifestation of core user flows & emotional mapping." 
                                        weeks="WEEKS 1-4" 
                                        status="current" 
                                    />
                                    <RoadmapStep 
                                        title="Technical Blueprint" 
                                        description="System-level engineering and API scaffolding." 
                                        weeks="WEEKS 5-10" 
                                        status="future" 
                                    />
                                    <RoadmapStep 
                                        title="Global Deployment" 
                                        description="Zero-latency edge distribution and scaling." 
                                        weeks="WEEK 16" 
                                        status="future" 
                                    />
                                </div>
                                <div className="pt-8 border-t border-neutral-bg mt-4 flex items-center justify-between">
                                    <div>
                                        <p className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-widest mb-1 italic">Est. Completion</p>
                                        <p className="text-[12px] font-black text-neutral-dark tracking-tight">November 2024</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-widest mb-1 italic">Risk Factor</p>
                                        <p className="text-[12px] font-black text-brand-primary tracking-tight">Low (Stable)</p>
                                    </div>
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    onClick={handleInitiate}
                                    disabled={loading}
                                    className={`w-full mt-6 bg-brand-primary text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-brand-primary/20 ${loading ? 'opacity-50' : ''}`}
                                >
                                    {loading ? 'Initiating protocol...' : 'Initiate protocol'}
                                </motion.button>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminNewProject;
