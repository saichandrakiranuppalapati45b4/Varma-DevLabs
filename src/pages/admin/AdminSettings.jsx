import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Plus, 
    Upload, 
    Users, 
    Shield, 
    Zap, 
    GitBranch, 
    Cloud, 
    Layout, 
    MoreHorizontal, 
    Mail, 
    Check, 
    ChevronRight, 
    ExternalLink,
    Search,
    Bell,
    HelpCircle,
    Activity,
    AlertCircle
} from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const SectionHeader = ({ title, color }) => (
    <div className="flex items-center gap-3 mb-8">
        <div className={`w-1 h-6 ${color} rounded-full`} />
        <h3 className="text-[14px] font-bold text-neutral-dark tracking-tight">{title}</h3>
    </div>
);

const LogoBox = ({ label, isDark = false }) => (
     <div className="flex-grow flex flex-col gap-3">
        <label className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-widest">{label}</label>
        <div className={`h-[220px] rounded-[1.5rem] border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group
            ${isDark ? 'bg-[#0F172A] border-white/10' : 'bg-[#F9FAFB] border-neutral-border/50'}
        `}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm
                ${isDark ? 'bg-white/5 text-white/20' : 'bg-white text-neutral-dark/20'}
            `}>
                <Upload className="w-5 h-5" />
            </div>
            <p className={`text-[10px] font-medium tracking-tight
                ${isDark ? 'text-white/30' : 'text-neutral-dark/30'}
            `}>SVG or PNG (500x200px)</p>
        </div>
    </div>
);

const ColorSwatch = ({ label, hex, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest text-neutral-dark/30">
            <span>{label}</span>
            <span>{hex}</span>
        </div>
        <div className="flex items-center gap-4 p-3 bg-[#F0F2F5] rounded-2xl border border-neutral-border/10">
            <div className={`w-10 h-10 rounded-xl shadow-sm ${color}`}></div>
            <span className="text-[12px] font-bold text-neutral-dark tracking-tight">{hex}</span>
        </div>
    </div>
);

const MemberRow = ({ name, email, role, avatar, status = 'active' }) => (
    <div className="flex items-center justify-between py-6 border-b border-neutral-bg/50 last:border-0 group">
        <div className="flex items-center gap-4">
            <div className="relative">
                <img src={avatar} className="w-10 h-10 rounded-full object-cover" alt={name}/>
                {status === 'active' && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
            </div>
            <div>
                <h5 className="text-[13px] font-bold text-neutral-dark tracking-tight leading-none mb-1">{name}</h5>
                <p className="text-[10px] text-neutral-dark/40 font-medium">{email}</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <span className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest ${role === 'ARCHITECT' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                {role}
            </span>
            <button className="text-neutral-dark/20 hover:text-neutral-dark transition-colors">
                <MoreHorizontal className="w-4 h-4" />
            </button>
        </div>
    </div>
);

const IntegrationItem = ({ name, status, info, icon: Icon, color, warning }) => (
    <div className="bg-white p-6 rounded-[1.5rem] border border-neutral-border/10 shadow-sm flex items-center justify-between group transition-all cursor-pointer hover:shadow-md">
        <div className="flex items-center gap-5">
            <div className={`w-11 h-11 ${color} rounded-2xl flex items-center justify-center text-white`}>
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h5 className="text-[14px] font-bold text-neutral-dark tracking-tight leading-none mb-1">{name}</h5>
                {warning ? (
                   <p className="text-[10px] font-medium text-rose-500 italic">{warning}</p>
                ) : (
                    <p className="text-[10px] font-medium text-green-600 italic">{status} • {info}</p>
                )}
            </div>
        </div>
        <div className="flex items-center gap-4">
             {warning && <AlertCircle className="w-4 h-4 text-rose-500 animate-pulse" />}
             <ChevronRight className="w-4 h-4 text-neutral-dark/20 group-hover:translate-x-1 transition-transform" />
        </div>
    </div>
);

const AdminSettings = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Header Label and Title */}
                    <div className="mb-14">
                        <span className="bg-[#E9EEF5] text-[#475569] text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg mb-6 inline-block">System Control Center</span>
                        <h2 className="text-4xl font-bold text-neutral-dark tracking-tight mb-4">Laboratory Settings</h2>
                        <p className="text-neutral-dark/40 text-[14px] font-medium max-w-3xl leading-relaxed">
                            Manage your agency's core infrastructure, visual identity, security parameters, and third-party integrations from a single unified control plane.
                        </p>
                    </div>

                    <div className="space-y-12 max-w-[1400px]">
                        {/* Agency Identity Section */}
                        <section>
                            <SectionHeader title="Agency Identity" color="bg-blue-600" />
                            <div className="flex flex-wrap lg:flex-nowrap gap-8">
                                <div className="flex-grow lg:flex-[2] bg-white p-8 rounded-[2rem] border border-neutral-border/10 shadow-sm flex flex-wrap md:flex-nowrap gap-8">
                                    <LogoBox label="Light Mode Logo" />
                                    <LogoBox label="Dark Mode Logo" isDark={true} />
                                </div>
                                <div className="flex-grow lg:flex-[0.8] bg-white p-8 rounded-[2rem] border border-neutral-border/10 shadow-sm space-y-8">
                                    <ColorSwatch label="Primary Color" hex="#004190" color="bg-[#004190]" />
                                    <ColorSwatch label="Accent Color" hex="#8127CF" color="bg-[#8127CF]" />
                                </div>
                            </div>
                        </section>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Team Management */}
                            <section className="flex flex-col">
                                <div className="flex justify-between items-center pr-4">
                                    <SectionHeader title="Team Management" color="bg-purple-600" />
                                    <span className="text-[10px] font-bold text-brand-primary bg-indigo-50 px-4 py-2 rounded-full uppercase tracking-widest mb-8">12 / 20 Seats</span>
                                </div>
                                <div className="bg-white p-8 rounded-[2rem] border border-neutral-border/10 shadow-sm flex flex-col flex-grow">
                                    <div className="flex-grow">
                                        <MemberRow name="Julian Vance" email="julian@devlabs.dev" role="ARCHITECT" avatar="/team/team_marcus.png" />
                                        <MemberRow name="Elena Moretti" email="elena@devlabs.dev" role="CURATOR" avatar="/team/team_sarah.png" />
                                        <div className="flex items-center justify-between py-6 opacity-30 italic">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-neutral-bg flex items-center justify-center text-neutral-dark/20 border-2 border-dashed border-neutral-border/30">
                                                    <Mail className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <h5 className="text-[13px] font-bold text-neutral-dark leading-none mb-1">Pending Invite...</h5>
                                                    <p className="text-[10px] font-medium">marcus@design.io</p>
                                                </div>
                                            </div>
                                            <button className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">Resend</button>
                                        </div>
                                    </div>
                                    <button className="w-full mt-10 py-5 bg-[#F9FAFB] border border-transparent rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-neutral-bg group">
                                        <Plus className="w-4 h-4 text-brand-primary group-hover:scale-110 transition-transform" />
                                        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-primary">Invite New Lab Member</span>
                                    </button>
                                </div>
                            </section>

                            {/* Security Protocols */}
                            <section className="flex flex-col">
                                <SectionHeader title="Security Protocols" color="bg-rose-600" />
                                <div className="bg-white p-8 rounded-[2rem] border border-neutral-border/10 shadow-sm space-y-12 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between pt-4">
                                        <div>
                                            <h5 className="text-[13px] font-bold text-neutral-dark tracking-tight mb-1">Enforce MFA</h5>
                                            <p className="text-[10px] text-neutral-dark/40 font-medium italic">REQUIRED FOR ALL ADMINS</p>
                                        </div>
                                        <button className="w-13 h-7 bg-brand-primary rounded-full relative flex items-center px-1 shadow-md">
                                            <div className="w-5 h-5 bg-white rounded-full ml-auto shadow-sm"></div>
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-bold text-neutral-dark/30 uppercase tracking-widest block italic">IP Whitelisting</label>
                                        <div className="flex gap-4">
                                            <input 
                                                type="text" 
                                                placeholder="0.0.0.0/0" 
                                                className="flex-grow px-6 py-4 bg-[#F0F2F5] border border-transparent rounded-2xl text-[13px] font-medium text-neutral-dark focus:ring-2 focus:ring-brand-primary/10 transition-all outline-none"
                                            />
                                            <button className="w-14 h-14 bg-neutral-dark text-white rounded-2xl flex items-center justify-center hover:bg-brand-primary transition-all shadow-lg active:scale-95 group">
                                                <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="mt-auto">
                                        <button className="w-full py-5 bg-white border border-neutral-border/10 hover:border-brand-primary rounded-2xl flex items-center justify-center gap-3 transition-all group">
                                            <Upload className="w-4 h-4 text-neutral-dark/20 group-hover:text-brand-primary transition-colors rotate-180" />
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-dark/30 group-hover:text-neutral-dark">Export Audit Logs (.csv)</span>
                                        </button>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* API Integrations */}
                        <section>
                            <SectionHeader title="API Integrations" color="bg-rose-600" />
                            <div className="space-y-4">
                                <IntegrationItem name="Figma" status="Connected" info="curator_v2" icon={Layout} color="bg-brand-purple" />
                                <IntegrationItem name="GitHub Enterprise" status="Connected" info="42 repos" icon={GitBranch} color="bg-[#0F172A]" />
                                <IntegrationItem name="Google Cloud" warning="Token expiring soon" icon={Cloud} color="bg-rose-500" />
                            </div>
                        </section>
                    </div>

                    {/* Footer */}
                    <div className="mt-24 pt-10 border-t border-neutral-border/20 flex flex-wrap justify-between items-center gap-8 mb-10 pb-10">
                        <p className="text-[10px] font-bold text-neutral-dark/20 uppercase tracking-widest">© 2024 DevLabs CURATOR SYSTEM</p>
                        <div className="flex items-center gap-8">
                            <button className="text-[10px] font-bold text-neutral-dark/30 uppercase tracking-widest hover:text-brand-primary transition-colors">SECURITY DOCS</button>
                            <button className="text-[10px] font-bold text-neutral-dark/30 uppercase tracking-widest hover:text-brand-primary transition-colors">SYSTEM STATUS</button>
                        </div>
                    </div>

                    {/* Sidebar action mirror (Save Changes) */}
                    <div className="fixed bottom-10 right-10">
                         <motion.button 
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-primary text-white px-12 py-4 rounded-2xl font-bold text-[12px] uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/40 hover:shadow-brand-primary/60 transition-all flex items-center gap-3"
                        >
                            <Check className="w-4 h-4" />
                            <span>Save Changes</span>
                        </motion.button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminSettings;
