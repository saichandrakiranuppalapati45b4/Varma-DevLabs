import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Camera, Sun, Moon, Grid3X3, Check, Copy,
    Code2, MessageSquare, Pen, Shield, Key, Save, X
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import TeamSidebar from '../../components/team/TeamSidebar';
import TeamHeader from '../../components/team/TeamHeader';

/* ─── Theme Option ─── */
const ThemeOption = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-left
            ${active
                ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'
                : 'bg-neutral-bg text-neutral-dark/60 hover:bg-neutral-dark/5'
            }`}
    >
        <Icon className="w-4 h-4" />
        <span className="text-[13px] font-bold flex-grow">{label}</span>
        {active && <Check className="w-4 h-4" />}
    </button>
);

/* ─── Integration Card ─── */
const IntegrationCard = ({ icon: Icon, iconBg, name, desc, connected }) => (
    <div className="bg-white rounded-2xl border border-neutral-dark/5 p-5 text-center">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 ${iconBg}`}>
            <Icon className="w-6 h-6" />
        </div>
        <h4 className="text-[14px] font-bold text-neutral-dark mb-0.5">{name}</h4>
        <p className="text-[11px] text-neutral-dark/30 mb-4">{desc}</p>
        <button className={`w-full py-2 rounded-xl text-[11px] font-bold transition-all
            ${connected
                ? 'bg-green-500 text-white'
                : 'bg-neutral-bg text-neutral-dark/50 hover:bg-neutral-dark/10'
            }`}>
            {connected ? 'Connected' : 'Connect'}
        </button>
    </div>
);

/* ─── Notification Toggle ─── */
const NotifToggle = ({ label, desc, checked, onChange }) => (
    <label className="flex items-start gap-3 cursor-pointer">
        <div className="mt-0.5">
            <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
            <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all
                ${checked ? 'bg-brand-primary' : 'bg-neutral-bg border-2 border-neutral-dark/10'}`}>
                {checked && <Check className="w-3 h-3 text-white" />}
            </div>
        </div>
        <div>
            <p className="text-[13px] font-bold text-neutral-dark">{label}</p>
            <p className="text-[11px] text-neutral-dark/30 leading-relaxed">{desc}</p>
        </div>
    </label>
);

/* ═══════════════════ MAIN PAGE ═══════════════════ */
const TeamSettings = () => {
    const [user, setUser] = useState(null);
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState('');
    const [theme, setTheme] = useState('light');
    const [twoFactor, setTwoFactor] = useState(true);
    const [copied, setCopied] = useState(false);
    const [skills, setSkills] = useState(['TypeScript', 'Next.js', 'Rust', 'Cloud Arch']);
    const [notifs, setNotifs] = useState({ projects: true, mentions: true, news: false });

    const token = 'v_dev_**************************3f9a';

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            if (authUser) {
                const { data } = await supabase
                    .from('team_members')
                    .select('*')
                    .eq('email', authUser.email)
                    .single();
                if (data) {
                    setUser(data);
                    setFullName(data.name || '');
                    setRole(data.role || '');
                }
            }
        };
        fetchUser();
    }, []);

    const handleCopy = () => {
        navigator.clipboard.writeText(token);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const themes = [
        { key: 'light', label: 'Light Minimal', icon: Sun },
        { key: 'dark', label: 'Deep Space', icon: Moon },
        { key: 'glass', label: 'Glassmorphism', icon: Grid3X3 },
    ];

    const integrations = [
        { icon: Code2, iconBg: 'bg-neutral-dark text-white', name: 'GitHub', desc: 'Sync repositories', connected: true },
        { icon: MessageSquare, iconBg: 'bg-purple-100 text-purple-600', name: 'Slack', desc: 'Real-time alerts', connected: false },
        { icon: Pen, iconBg: 'bg-red-100 text-red-500', name: 'Figma', desc: 'Design handoff', connected: false },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <TeamSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <TeamHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* ── Page Header ── */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-black text-neutral-dark tracking-tight">Workspace Settings</h1>
                        <p className="text-[14px] text-neutral-dark/40 mt-1">Configure your professional identity and environment at DevLabs.</p>
                    </div>

                    {/* ── Row 1: Profile + Theme ── */}
                    <div className="grid grid-cols-12 gap-6 mb-6">
                        {/* Profile Card */}
                        <div className="col-span-8 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-start gap-6">
                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    <div className="w-28 h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                                        <img
                                            src={user?.img || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || 'User')}&background=6366f1&color=fff&size=128&bold=true`}
                                            alt={fullName}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-primary/30 hover:scale-110 transition-transform">
                                        <Camera className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Fields */}
                                <div className="flex-grow space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider mb-1.5 block">Full Name</label>
                                            <input
                                                value={fullName}
                                                onChange={e => setFullName(e.target.value)}
                                                className="w-full bg-neutral-bg rounded-xl px-4 py-2.5 text-[13px] font-bold text-neutral-dark outline-none focus:ring-2 focus:ring-brand-primary/30 transition-all border border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider mb-1.5 block">Role</label>
                                            <input
                                                value={role}
                                                onChange={e => setRole(e.target.value)}
                                                className="w-full bg-neutral-bg rounded-xl px-4 py-2.5 text-[13px] font-bold text-neutral-dark outline-none focus:ring-2 focus:ring-brand-primary/30 transition-all border border-transparent"
                                            />
                                        </div>
                                    </div>

                                    {/* Expertise Tags */}
                                    <div>
                                        <label className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider mb-2 block">Expertise Tags</label>
                                        <div className="flex flex-wrap gap-2">
                                            {skills.map((skill, i) => (
                                                <span key={i} className="px-3 py-1.5 bg-brand-primary/10 text-brand-primary rounded-lg text-[11px] font-bold">
                                                    {skill}
                                                </span>
                                            ))}
                                            <button className="px-3 py-1.5 border-2 border-dashed border-neutral-dark/10 rounded-lg text-[11px] font-bold text-neutral-dark/30 hover:border-brand-primary/30 hover:text-brand-primary transition-colors">
                                                + Add Skill
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Workspace Theme */}
                        <div className="col-span-4 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <h3 className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-[0.3em] mb-4">Workspace Theme</h3>
                            <div className="space-y-2.5">
                                {themes.map(t => (
                                    <ThemeOption
                                        key={t.key}
                                        icon={t.icon}
                                        label={t.label}
                                        active={theme === t.key}
                                        onClick={() => setTheme(t.key)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Row 2: Integrations + Notifications ── */}
                    <div className="grid grid-cols-12 gap-6 mb-6">
                        {/* Integrations */}
                        <div className="col-span-8 grid grid-cols-3 gap-4">
                            {integrations.map((intg, i) => (
                                <IntegrationCard key={i} {...intg} />
                            ))}
                        </div>

                        {/* Notification Mix */}
                        <div className="col-span-4 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <h3 className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-[0.3em] mb-5">Notification Mix</h3>
                            <div className="space-y-5">
                                <NotifToggle
                                    label="Project Updates"
                                    desc="Deployment status and branch merges."
                                    checked={notifs.projects}
                                    onChange={() => setNotifs(p => ({ ...p, projects: !p.projects }))}
                                />
                                <NotifToggle
                                    label="Direct Mentions"
                                    desc="Comments in PRs and Collab Hub."
                                    checked={notifs.mentions}
                                    onChange={() => setNotifs(p => ({ ...p, mentions: !p.mentions }))}
                                />
                                <NotifToggle
                                    label="Lab News"
                                    desc="Agency-wide announcements and events."
                                    checked={notifs.news}
                                    onChange={() => setNotifs(p => ({ ...p, news: !p.news }))}
                                />
                            </div>
                        </div>
                    </div>

                    {/* ── Row 3: Security & API + Save ── */}
                    <div className="grid grid-cols-12 gap-6">
                        {/* Security & API */}
                        <div className="col-span-8 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <Shield className="w-5 h-5 text-brand-primary" />
                                <h3 className="text-lg font-black text-neutral-dark tracking-tight">Security & API</h3>
                            </div>

                            {/* 2FA */}
                            <div className="flex items-center justify-between py-4 border-b border-neutral-dark/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-neutral-bg flex items-center justify-center">
                                        <Shield className="w-5 h-5 text-neutral-dark/40" />
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-neutral-dark">Two-Factor Authentication</p>
                                        <p className="text-[11px] text-neutral-dark/30">Adds an extra layer of security to your account.</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setTwoFactor(!twoFactor)}
                                    className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${twoFactor ? 'bg-brand-primary' : 'bg-neutral-dark/15'}`}
                                >
                                    <motion.div
                                        layout
                                        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md"
                                        style={{ left: twoFactor ? '26px' : '2px' }}
                                    />
                                </button>
                            </div>

                            {/* Personal Access Token */}
                            <div className="pt-4">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-neutral-bg flex items-center justify-center">
                                            <Key className="w-5 h-5 text-neutral-dark/40" />
                                        </div>
                                        <div>
                                            <p className="text-[13px] font-bold text-neutral-dark">Personal Access Token</p>
                                            <p className="text-[11px] text-neutral-dark/30">Created 2 days ago • Expires in 30 days</p>
                                        </div>
                                    </div>
                                    <button className="text-[12px] font-bold text-brand-primary hover:underline">Regenerate</button>
                                </div>

                                <div className="flex items-center gap-2 bg-neutral-bg rounded-xl px-4 py-3">
                                    <code className="text-[12px] font-mono text-neutral-dark/50 flex-grow">{token}</code>
                                    <button
                                        onClick={handleCopy}
                                        className="text-neutral-dark/30 hover:text-brand-primary transition-colors"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                    {copied && (
                                        <motion.span
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="text-[10px] font-bold text-green-500"
                                        >
                                            Copied!
                                        </motion.span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Save / Discard */}
                        <div className="col-span-4 flex flex-col justify-end gap-3">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full flex items-center justify-center gap-2 py-4 bg-brand-primary text-white rounded-2xl text-[14px] font-bold shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all"
                            >
                                <Save className="w-4 h-4" />
                                Save All Changes
                            </motion.button>
                            <button className="text-[12px] font-bold text-neutral-dark/30 hover:text-neutral-dark transition-colors text-center py-2">
                                Discard
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TeamSettings;
