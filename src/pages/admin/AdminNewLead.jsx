import React, { useState, useEffect } from 'react';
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
    User,
    Mail,
    Phone,
    Briefcase,
    Target,
    BarChart3,
    Link,
    ChevronRight,
    Share2,
    Search
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';

const SectionHeader = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
            <Icon className="w-4 h-4 text-brand-primary" />
        </div>
        <h3 className="text-lg font-black text-neutral-dark tracking-tight">{title}</h3>
    </div>
);

const DeveloperBadge = ({ name, role, load, img, active, onAssign }) => (
    <div className={`p-4 rounded-2xl border flex items-center gap-4 transition-all hover:shadow-md cursor-pointer
        ${active ? 'bg-white border-brand-primary ring-1 ring-brand-primary/20' : 'bg-neutral-bg/30 border-transparent'}
    `}>
        <img src={img} className="w-10 h-10 rounded-full object-cover shadow-sm border-2 border-white" alt={name} />
        <div className="flex-grow">
            <h5 className="text-[12px] font-black text-neutral-dark tracking-tight">{name}</h5>
            <p className="text-[9px] font-black text-neutral-dark/30 uppercase tracking-widest italic">{role}</p>
        </div>
        <button 
            onClick={onAssign}
            className={`text-[9px] font-black uppercase tracking-widest italic transition-colors
                ${active ? 'text-brand-primary' : 'text-neutral-dark/20 hover:text-neutral-dark'}
            `}
        >
            {active ? '✓ ASSIGNED' : 'ASSIGN'}
        </button>
    </div>
);

const AdminNewLead = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [staff, setStaff] = useState([]);
    const [assignedDevelopers, setAssignedDevelopers] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        contact_person: '',
        email: '',
        phone: '',
        description: '',
        category: 'Web Application',
        urgency: 'Immediate (Phase 0)',
        timeline: '1-3 Months',
        value: 0,
        source: 'Website Inquiry'
    });

    useEffect(() => {
        const fetchStaff = async () => {
            const { data, error } = await supabase
                .from('team_members')
                .select('*');
            if (data) {
                setStaff(data);
                // Optionally select the first one by default
                if (data.length > 0) setAssignedDevelopers([data[0].name]);
            }
            if (error) console.error('Staff fetch error:', error);
        };
        fetchStaff();
    }, []);

    const toggleDeveloper = (name) => {
        setAssignedDevelopers(prev => 
            prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]
        );
    };

    const handleInitialize = async () => {
        if (!formData.name || !formData.email || !formData.description) {
            alert('Please fill in the entity name, email, and project description.');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase
                .from('leads')
                .insert([{
                    name: formData.name,
                    contact_person: formData.contact_person,
                    email: formData.email,
                    phone: formData.phone,
                    description: formData.description,
                    category: formData.category,
                    status: 'New',
                    value: formData.value,
                    curator: assignedDevelopers.join(', ') || 'Aryan Varma',
                    created_at: new Date().toISOString()
                }]);

            if (error) throw error;
            
            navigate('/admin/leads');
        } catch (error) {
            console.error('Error creating lead:', error);
            alert('Error creating lead. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Page Header */}
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-3 block italic">Lead Genesis</span>
                            <h2 className="text-5xl font-black text-neutral-dark tracking-tighter mb-4">Create New <span className="text-brand-primary">Lead</span></h2>
                            <p className="text-neutral-dark/40 text-[14px] font-medium max-w-2xl leading-relaxed">
                                Initialize a new inquiry pipeline. Define the project scope, financial expectations, and assign lead ownership.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="px-8 py-3.5 bg-white border border-neutral-border/20 rounded-2xl text-[12px] font-black uppercase tracking-widest text-neutral-dark hover:bg-neutral-bg transition-colors shadow-xs">Save Draft</button>
                            <motion.button 
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleInitialize}
                                disabled={loading}
                                className={`bg-brand-primary text-white px-10 py-3.5 rounded-2xl flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <Zap className={`w-5 h-5 fill-white ${loading ? 'animate-spin' : ''}`} />
                                <span className="text-[12px] font-black uppercase tracking-widest">{loading ? 'Initializing...' : 'Initialize Lead'}</span>
                            </motion.button>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-8 mb-12">
                        {/* Left Col: Primary Details */}
                        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                            {/* Inquiry Details */}
                            <section className="bg-white p-10 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <SectionHeader icon={Briefcase} title="Inquiry Details" />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Entity / Company Name</label>
                                        <div className="relative">
                                            <input 
                                                type="text" 
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="e.g. Aether Nexus Corp" 
                                                className="w-full pl-12 pr-8 py-5 bg-neutral-bg border-none rounded-2xl text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner"
                                            />
                                            <Globe className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Contact Person</label>
                                        <div className="relative">
                                            <input 
                                                type="text" 
                                                value={formData.contact_person}
                                                onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                                                placeholder="Full Name" 
                                                className="w-full pl-12 pr-8 py-5 bg-neutral-bg border-none rounded-2xl text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner"
                                            />
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Email Address</label>
                                        <div className="relative">
                                            <input 
                                                type="email" 
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="contact@entity.io" 
                                                className="w-full pl-12 pr-8 py-5 bg-neutral-bg border-none rounded-2xl text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner"
                                            />
                                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Phone Number</label>
                                        <div className="relative">
                                            <input 
                                                type="tel" 
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="+1 (555) 000-0000" 
                                                className="w-full pl-12 pr-8 py-5 bg-neutral-bg border-none rounded-2xl text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner"
                                            />
                                            <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20" />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Project Scope */}
                            <section className="bg-white p-10 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <SectionHeader icon={Target} title="Project Scope" />
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Description of Manifestation</label>
                                        <textarea 
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Define the vision and objectives..." 
                                            rows="5"
                                            className="w-full px-8 py-6 bg-neutral-bg border-none rounded-[1.5rem] text-[14px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner resize-none leading-relaxed"
                                        ></textarea>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Project Type</label>
                                            <div className="relative">
                                                <select 
                                                    value={formData.category}
                                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                    className="w-full px-8 py-4 bg-neutral-bg border-none rounded-xl text-[12px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider"
                                                >
                                                    <option>Select Type</option>
                                                    <option>Web Application</option>
                                                    <option>Mobile App</option>
                                                    <option>AI Solution</option>
                                                    <option>Brand Identity</option>
                                                </select>
                                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Urgency Level</label>
                                            <div className="relative">
                                                <select className="w-full px-8 py-4 bg-neutral-bg border-none rounded-xl text-[12px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider">
                                                    <option>Select Urgency</option>
                                                    <option>Immediate (Phase 0)</option>
                                                    <option>High (Next Quarter)</option>
                                                    <option>Medium (Research)</option>
                                                </select>
                                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Target Timeline</label>
                                            <div className="relative">
                                                <select className="w-full px-8 py-4 bg-neutral-bg border-none rounded-xl text-[12px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider">
                                                    <option>Select Timeline</option>
                                                    <option>1-3 Months</option>
                                                    <option>3-6 Months</option>
                                                    <option>6+ Months</option>
                                                </select>
                                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right Col: Attributes & Assignment */}
                        <div className="col-span-12 lg:col-span-4 space-y-8">
                            {/* Financials */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm">
                                <SectionHeader icon={BarChart3} title="Financials" />
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Est. Value</label>
                                        <div className="relative group">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-dark/30 font-black text-[18px]">$</div>
                                            <input 
                                                type="number" 
                                                value={formData.value}
                                                onChange={(e) => setFormData({ ...formData, value: parseInt(e.target.value) })}
                                                className="w-full pl-12 pr-6 py-4 bg-neutral-bg border-none rounded-xl text-[18px] font-black text-neutral-dark/60 focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner tracking-tight"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Currency</label>
                                        <div className="relative">
                                            <select className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[12px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider">
                                                <option>USD ($)</option>
                                                <option>EUR (€)</option>
                                                <option>GBP (£)</option>
                                            </select>
                                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Lead Source */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm">
                                <SectionHeader icon={Share2} title="Lead Source" />
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-neutral-dark/20 uppercase tracking-[0.3em] block italic">Acquisition Channel</label>
                                    <div className="relative">
                                        <select className="w-full px-8 py-4 bg-neutral-bg border-none rounded-xl text-[12px] font-black text-neutral-dark/60 appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all shadow-inner uppercase tracking-wider">
                                            <option>Website Inquiry</option>
                                            <option>Direct Referral</option>
                                            <option>LinkedIn Prospecting</option>
                                            <option>Strategic Partnership</option>
                                        </select>
                                        <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none" />
                                    </div>
                                </div>
                            </section>

                            {/* Developer Assignment */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="flex items-center gap-3">
                                        <Users className="w-5 h-5 text-brand-primary" />
                                        <h3 className="text-xl font-black text-neutral-dark tracking-tight">Assign Developers</h3>
                                    </div>
                                    <Search className="w-4 h-4 text-neutral-dark/20" />
                                </div>
                                <div className="space-y-4">
                                    {staff.map((member) => (
                                        <DeveloperBadge 
                                            key={member.id}
                                            name={member.name} 
                                            role={member.role} 
                                            load={member.load} 
                                            img={member.img} 
                                            active={assignedDevelopers.includes(member.name)}
                                            onAssign={() => toggleDeveloper(member.name)}
                                        />
                                    ))}
                                    {staff.length === 0 && (
                                        <p className="text-[11px] text-neutral-dark/40 italic">No developers found in database.</p>
                                    )}
                                </div>
                                <div className="mt-8 pt-8 border-t border-neutral-bg flex items-center justify-between">
                                    <div>
                                        <p className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-widest mb-1 italic">Assigned Count</p>
                                        <p className="text-[12px] font-black text-neutral-dark tracking-tight">{assignedDevelopers.length} Specialists</p>
                                    </div>
                                    <p className="text-[11px] font-black text-brand-primary tracking-tight px-3 py-1 bg-indigo-50 rounded-lg">High-Trust Ready</p>
                                </div>
                            </section>
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex justify-center mb-20">
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleInitialize}
                            disabled={loading}
                            className={`bg-brand-primary text-white px-20 py-5 rounded-[2rem] flex items-center gap-4 shadow-2xl shadow-brand-primary/40 hover:shadow-brand-primary/60 transition-all font-black text-[14px] uppercase tracking-[0.2em] ${loading ? 'opacity-50' : ''}`}
                        >
                            <Zap className={`w-6 h-6 fill-white ${loading ? 'animate-spin' : ''}`} />
                            {loading ? 'Initializing lead protocol...' : 'Initialize lead protocol'}
                        </motion.button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminNewLead;
