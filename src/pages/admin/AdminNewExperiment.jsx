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
    Activity,
    Beaker,
    Atom,
    Shield,
    Server,
    HardDrive,
    Calendar,
    Search,
    ChevronLeft,
    ChevronRight,
    X
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';

const SectionLabel = ({ title, subtitle }) => (
    <div className="md:col-span-1">
        <h3 className="text-[14px] font-black text-indigo-900 uppercase tracking-widest mb-2">{title}</h3>
        {subtitle && <p className="text-[11px] text-neutral-dark/40 font-medium leading-relaxed italic pr-8">{subtitle}</p>}
    </div>
);

const EnvironmentCard = ({ name, description, icon: Icon, active, variant = 'compact' }) => (
    <div 
        className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4
            ${active ? 'bg-indigo-50 border-brand-primary shadow-sm' : 'bg-neutral-bg/30 border-transparent hover:bg-neutral-bg/50'}
            ${variant === 'large' ? 'col-span-1 h-[85px]' : 'col-span-1 h-[75px]'}
        `}
    >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${active ? 'bg-brand-primary text-white' : 'bg-white text-neutral-dark/20'}`}>
            <Icon className="w-4 h-4" />
        </div>
        <div>
            <h5 className={`text-[12px] font-black tracking-tight ${active ? 'text-brand-primary' : 'text-neutral-dark'}`}>{name}</h5>
            <p className="text-[9px] text-neutral-dark/30 font-medium leading-tight">{description}</p>
        </div>
    </div>
);

const AdminNewExperiment = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [category, setCategory] = useState('AI/ML');
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'Experimental'
    });

    const handleInitialize = async () => {
        if (!formData.name || !formData.description) {
            alert('Please fill in the experiment name and strategic objective.');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase
                .from('experiments')
                .insert([{
                    name: formData.name,
                    description: formData.description,
                    category: category,
                    status: formData.status === 'Experimental' ? 'Beta' : 'Live',
                    created_at: new Date().toISOString()
                }]);

            if (error) throw error;
            
            navigate('/admin/the-lab');
        } catch (error) {
            console.error('Error creating experiment:', error);
            alert('Error creating experiment. Please try again.');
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
                    {/* Lumina Foundry Branding */}
                    <div className="mb-10 flex items-center gap-3">
                        <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] italic pr-4 border-r border-neutral-border/20">Lumina Foundry</span>
                        <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.2em] italic">Experimental Hub</span>
                    </div>

                    {/* Page Header */}
                    <div className="mb-12">
                        <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-2 block italic">R&D Initiation</span>
                        <h2 className="text-4xl font-black text-neutral-dark tracking-tighter mb-4">Create New <span className="text-brand-primary underline decoration-brand-primary/10 decoration-6 underline-offset-4">Experiment</span></h2>
                        <p className="text-neutral-dark/40 text-[14px] font-medium leading-relaxed max-w-2xl">
                            Deploy a new research framework into the Lumina ecosystem. Define parameters, allocate specialized infrastructure, and assign the elite curator collective.
                        </p>
                    </div>

                    <div className="space-y-12 max-w-6xl">
                        {/* Experiment Genesis */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                            <SectionLabel title="Experiment Genesis" subtitle="Define the core identity and strategic motivation for this research cycle." />
                            <div className="md:col-span-2 bg-white p-8 rounded-[1.5rem] border border-neutral-border/10 shadow-sm space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Experiment Nomenclature</label>
                                    <input 
                                        type="text" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="e.g. Project Aethelgard-9" 
                                        className="w-full px-6 py-4 bg-neutral-bg/50 border border-transparent rounded-xl text-[13px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/10 transition-all shadow-inner"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Strategic Objective</label>
                                    <textarea 
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Detail the core hypothesis and intended breakthroughs..." 
                                        rows="4"
                                        className="w-full px-6 py-4 bg-neutral-bg/50 border border-transparent rounded-xl text-[13px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/10 transition-all shadow-inner resize-none leading-relaxed"
                                    ></textarea>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Research Category</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['AI/ML', 'Quantum', 'WebGL', 'Bio-Tech'].map((cat) => (
                                            <button 
                                                key={cat}
                                                onClick={() => setCategory(cat)}
                                                className={`px-6 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all
                                                    ${category === cat ? 'bg-brand-primary text-white shadow-md' : 'bg-neutral-bg text-neutral-dark/30 hover:bg-neutral-bg/80 hover:text-neutral-dark'}
                                                `}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Technical Parameters */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                            <SectionLabel title="Technical Parameters" subtitle="Calibrate the environment and assess potential volatility of the experiment." />
                            <div className="md:col-span-2 bg-white p-8 rounded-[1.5rem] border border-neutral-border/10 shadow-sm space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Target Environment</label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <EnvironmentCard name="Laboratory Alpha" description="Isolated Sandbox" icon={Beaker} active={true} variant="compact" />
                                        <EnvironmentCard name="Production Beta" description="Staging Mirrors" icon={Zap} active={false} variant="compact" />
                                        <EnvironmentCard name="Edge Nodes" description="Global Decentralized" icon={Globe} active={false} variant="compact" />
                                    </div>
                                </div>
                                <div className="space-y-6 pt-8 border-t border-neutral-bg/50">
                                    <div className="flex justify-between items-end mb-2">
                                        <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Risk Assessment</label>
                                        <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">Level 4: High Threshold</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-neutral-bg rounded-full overflow-hidden relative">
                                        <div className="absolute top-0 left-0 h-full bg-brand-primary w-3/4 shadow-lg"></div>
                                        <div className="absolute top-1/2 -translate-y-1/2 left-3/4 -translate-x-1/2 w-3.5 h-3.5 bg-white border-4 border-brand-primary rounded-full shadow-md z-10"></div>
                                    </div>
                                    <div className="flex justify-between items-center text-[7px] font-black uppercase tracking-widest text-neutral-dark/20 pt-1 italic">
                                        <span>Negligible</span>
                                        <span>Nominal</span>
                                        <span className="text-brand-primary">Volatile</span>
                                        <span className="text-brand-primary/40">Critical</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Resource Allocation */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                            <SectionLabel title="Resource Allocation" subtitle="Provision the necessary infrastructure to sustain high-intensity operations." />
                            <div className="md:col-span-2 space-y-4">
                                <div className="bg-white p-8 rounded-[1.5rem] border border-neutral-border/10 shadow-sm grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Cpu className="w-3.5 h-3.5 text-brand-primary" />
                                            <h4 className="text-[11px] font-black text-neutral-dark uppercase tracking-widest">Compute Clusters</h4>
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-black text-neutral-dark tracking-tighter">256</span>
                                            <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Nodes</span>
                                        </div>
                                        <div className="h-1 w-full bg-neutral-bg rounded-full overflow-hidden relative">
                                            <div className="absolute top-0 left-0 h-full bg-indigo-900 w-1/2"></div>
                                            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-2 border-indigo-900 rounded-full shadow-sm z-10"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Database className="w-3.5 h-3.5 text-brand-primary" />
                                            <h4 className="text-[11px] font-black text-neutral-dark uppercase tracking-widest">Storage Volume</h4>
                                        </div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-black text-neutral-dark tracking-tighter">12.5</span>
                                            <span className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-widest italic">Petabytes</span>
                                        </div>
                                        <div className="h-1 w-full bg-neutral-bg rounded-full overflow-hidden relative">
                                            <div className="absolute top-0 left-0 h-full bg-brand-primary w-2/3"></div>
                                            <div className="absolute top-1/2 -translate-y-1/2 left-2/3 -translate-x-1/2 w-2.5 h-2.5 bg-white border-2 border-brand-primary rounded-full shadow-sm z-10"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white p-6 rounded-2xl border border-neutral-border/10 shadow-sm flex justify-between items-center group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center">
                                            <DollarSign className="w-4 h-4 text-rose-500" />
                                        </div>
                                        <div>
                                            <h5 className="text-[12px] font-black text-neutral-dark tracking-tight">Allocated Budget</h5>
                                            <p className="text-[8px] font-black text-neutral-dark/30 uppercase tracking-[0.2em] italic mt-0.5 leading-none">Q3 Research Grant Credits</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-neutral-dark tracking-tighter italic">$1,250,000</p>
                                        <p className="text-[8px] font-black text-brand-primary uppercase tracking-[0.2em] mt-0.5 leading-none">Pre-Authorized</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Research Curators */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                            <SectionLabel title="Research Curators" subtitle="Assign the lead technical minds to manage this experimental thread." />
                            <div className="md:col-span-2 bg-white p-4 rounded-full border border-neutral-border/10 shadow-sm flex items-center gap-3">
                                <div className="flex items-center gap-3 p-2.5 pl-4 bg-neutral-bg/30 rounded-full border border-transparent hover:border-brand-primary transition-all flex-grow">
                                    <img src="/team/team_sarah.png" className="w-7 h-7 rounded-full object-cover shadow-sm border-2 border-white" alt="Dr. Thorne" />
                                    <div>
                                        <h5 className="text-[10px] font-black text-neutral-dark tracking-tight leading-none mb-1">Dr. Elena Thorne</h5>
                                        <p className="text-[7px] font-black text-brand-primary uppercase tracking-widest italic">Principal Investigator</p>
                                    </div>
                                    <CheckCircle2 className="w-3 h-3 text-brand-primary ml-auto mr-3 opacity-50" />
                                </div>
                                <div className="flex items-center gap-3 p-2.5 pl-4 bg-neutral-bg/30 rounded-full border border-transparent hover:border-brand-primary transition-all flex-grow">
                                    <img src="/Aryan_Varma.png" className="w-7 h-7 rounded-full object-cover shadow-sm border-2 border-white" alt="Marcus Varma" />
                                    <div>
                                        <h5 className="text-[10px] font-black text-neutral-dark tracking-tight leading-none mb-1">Marcus Varma</h5>
                                        <p className="text-[7px] font-black text-brand-primary uppercase tracking-widest italic">Systems Architect</p>
                                    </div>
                                    <CheckCircle2 className="w-3 h-3 text-brand-primary ml-auto mr-3 opacity-50" />
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    className="w-8 h-8 mr-3 rounded-full border-2 border-dashed border-neutral-border/30 flex items-center justify-center text-neutral-dark/20 hover:text-brand-primary transition-all"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                </motion.button>
                            </div>
                        </section>

                        {/* Timeline */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-12">
                            <SectionLabel title="Timeline" subtitle="Establish the temporal boundaries of the initial discovery phase." />
                            <div className="md:col-span-2 grid grid-cols-2 gap-4">
                                <div className="bg-white p-6 rounded-[1.25rem] border border-neutral-border/10 shadow-sm space-y-3">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Initiation Date</label>
                                    <div className="flex items-center gap-3 bg-neutral-bg/50 p-3 rounded-xl relative shadow-inner">
                                        <Calendar className="w-3.5 h-3.5 text-neutral-dark/20" />
                                        <span className="text-[11px] font-black text-neutral-dark/60 italic uppercase tracking-tight">October 24, 2024</span>
                                    </div>
                                </div>
                                <div className="bg-white p-6 rounded-[1.25rem] border border-neutral-border/10 shadow-sm space-y-3">
                                    <label className="text-[9px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Phase 1 Milestone</label>
                                    <div className="flex items-center gap-3 bg-neutral-bg/50 p-3 rounded-xl relative shadow-inner">
                                        <Shield className="w-3.5 h-3.5 text-neutral-dark/20" />
                                        <span className="text-[11px] font-black text-neutral-dark/60 italic uppercase tracking-tight">December 15, 2024</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-center gap-8 mt-4 mb-20 max-w-6xl">
                        <button className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-dark/20 hover:text-rose-500 transition-colors italic group flex items-center gap-2">
                             Discard Draft
                        </button>
                        <motion.button 
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleInitialize}
                            disabled={loading}
                            className={`bg-brand-primary text-white px-16 py-3.5 rounded-xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all ${loading ? 'opacity-50' : ''}`}
                        >
                            <span className="text-[12px] font-black uppercase tracking-widest leading-none">{loading ? 'Initializing Interface...' : 'Initialize Experiment Thread'}</span>
                        </motion.button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminNewExperiment;
