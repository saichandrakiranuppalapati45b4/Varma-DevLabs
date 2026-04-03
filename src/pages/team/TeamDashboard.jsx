import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    GitPullRequest,
    GitCommit,
    MessageSquare,
    Globe,
    Cloud,
    FileText,
    Palette,
    Shield,
    Workflow,
    Target,
    Eye,
    CircleDot,
    OctagonAlert,
    ArrowRight,
    TrendingUp
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import TeamSidebar from '../../components/team/TeamSidebar';
import TeamHeader from '../../components/team/TeamHeader';

/* ─── Status Badge ─── */
const StatusBadge = ({ status, color }) => (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide
        ${color === 'yellow' ? 'bg-amber-50 text-amber-600 border border-amber-200' : ''}
        ${color === 'purple' ? 'bg-purple-50 text-purple-600 border border-purple-200' : ''}
        ${color === 'red' ? 'bg-red-50 text-red-600 border border-red-200' : ''}
        ${color === 'green' ? 'bg-green-50 text-green-600 border border-green-200' : ''}
        ${color === 'blue' ? 'bg-blue-50 text-blue-600 border border-blue-200' : ''}
    `}>
        <CircleDot className="w-2.5 h-2.5" />
        {status}
    </span>
);

/* ─── Git Activity Item ─── */
const GitActivityItem = ({ icon: Icon, iconColor, title, tag, subtitle, time }) => (
    <div className="flex items-start gap-4 py-4 border-b border-neutral-dark/5 last:border-0">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconColor}`}>
            <Icon className="w-4 h-4" />
        </div>
        <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[12px] text-neutral-dark/50 font-medium">{title}</span>
                <span className="text-[12px] font-bold text-neutral-dark font-mono bg-neutral-bg px-2 py-0.5 rounded">{tag}</span>
            </div>
            <p className="text-[11px] text-neutral-dark/40 mt-1">{subtitle}</p>
            <p className="text-[10px] text-neutral-dark/25 font-bold uppercase tracking-wider mt-1">{time}</p>
        </div>
    </div>
);

/* ─── Knowledge Card ─── */
const KnowledgeCard = ({ icon: Icon, iconBg, title, description }) => (
    <motion.div 
        whileHover={{ y: -4 }}
        className="bg-white rounded-2xl border border-neutral-dark/5 p-5 cursor-pointer hover:shadow-md transition-all"
    >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${iconBg}`}>
            <Icon className="w-5 h-5" />
        </div>
        <h4 className="text-[14px] font-bold text-neutral-dark mb-1">{title}</h4>
        <p className="text-[11px] text-neutral-dark/40 leading-relaxed">{description}</p>
    </motion.div>
);

import { Button } from '@heroui/react';

const TeamDashboard = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            if (authUser) {
                const { data, error } = await supabase
                    .from('team_members')
                    .select('*')
                    .eq('email', authUser.email)
                    .maybeSingle();
                if (data) setUser(data);
                if (error) console.error('Staff fetch error:', error);
            }
        };
        fetchUser();
    }, []);

    const sprintCompletion = 68;

    const dailyTasks = [
        { title: 'Refactor Auth Middleware', subtitle: 'Internal API Service • Due Today', status: 'In Progress', color: 'yellow', icon: Shield },
        { title: 'Responsive UI Fixes', subtitle: 'User Portal Client • Sprint Backlog', status: 'Review', color: 'purple', icon: Eye },
        { title: 'Data Migration Script', subtitle: 'Cloud Cluster Migration • Critical', status: 'Blocked', color: 'red', icon: OctagonAlert },
    ];

    const gitActivity = [
        { icon: GitPullRequest, iconColor: 'bg-purple-100 text-purple-600', title: 'PR Merged:', tag: '#1402  Update Core Engine', subtitle: 'Merged by Alex River into PRODUCTION', time: '24 MINS AGO' },
        { icon: GitCommit, iconColor: 'bg-blue-100 text-blue-600', title: 'Commit:', tag: 'feat: add telemetry hooks', subtitle: 'Committed by Sarah Chen in portal-api-v3', time: '2 HOURS AGO' },
        { icon: MessageSquare, iconColor: 'bg-orange-100 text-orange-600', title: 'Review Requested:', tag: '#1410  Analytics Dashboard', subtitle: 'Requested by Marcus J. • 3 changes pending', time: '5 HOURS AGO' },
    ];

    const knowledgeItems = [
        { icon: FileText, iconBg: 'bg-blue-100 text-blue-600', title: 'Core API Spec', description: 'Everything about the V3 REST & GraphQL endpoints.' },
        { icon: Palette, iconBg: 'bg-pink-100 text-pink-600', title: 'Design Tokens', description: 'Unified styles for the Ethereal Laboratory UI kit.' },
        { icon: Shield, iconBg: 'bg-amber-100 text-amber-700', title: 'Auth Protocols', description: 'OAuth2 and JWT implementation standards.' },
        { icon: Workflow, iconBg: 'bg-green-100 text-green-600', title: 'CI/CD Pipeline', description: 'Deployment guides for our Kubernetes cluster.' },
    ];

    // Latency bar chart mock data
    const latencyBars = [8, 6, 7, 5, 8, 6, 7, 9, 5, 6];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <TeamSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <TeamHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* ── Page Header ── */}
                    <div className="flex items-start justify-between mb-10">
                        <div className="flex items-center gap-6">
                            <div>
                                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.3em] mb-2 block">Command Center</span>
                                <h1 className="text-4xl font-black text-neutral-dark tracking-tight">Team Dashboard</h1>
                            </div>
                            <Button 
                                color="primary" 
                                variant="shadow" 
                                radius="full" 
                                className="font-extrabold text-[10px] uppercase tracking-widest px-6"
                            >
                                HeroUI Active
                            </Button>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[11px] font-bold text-neutral-dark/60">Cluster Health: <span className="text-green-600">99.9%</span></span>
                        </div>
                    </div>

                    {/* ── Row 1: Sprint + Daily Focus ── */}
                    <div className="grid grid-cols-12 gap-6 mb-6">
                        {/* Current Sprint */}
                        <div className="col-span-5 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <h3 className="text-xl font-black text-neutral-dark tracking-tight">Current Sprint</h3>
                                <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-[10px] font-bold tracking-wider">V.2.4-ALPHA</span>
                            </div>

                            <div className="mb-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[12px] text-neutral-dark/40 font-medium">Sprint Completion</span>
                                    <span className="text-[14px] font-black text-neutral-dark">{sprintCompletion}%</span>
                                </div>
                                <div className="w-full h-2.5 bg-neutral-bg rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${sprintCompletion}%` }}
                                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                        className="h-full bg-brand-primary rounded-full"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-8 mt-6 pt-5 border-t border-neutral-dark/5">
                                <div>
                                    <p className="text-[10px] font-bold text-neutral-dark/30 uppercase tracking-wider mb-1">Velocity</p>
                                    <p className="text-2xl font-black text-neutral-dark">42 <span className="text-[11px] font-medium text-neutral-dark/30">pts/wk</span></p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-neutral-dark/30 uppercase tracking-wider mb-1">Burn Down</p>
                                    <p className="text-2xl font-black text-red-500">−8 <span className="text-[11px] font-medium text-neutral-dark/30">tasks</span></p>
                                </div>
                            </div>
                        </div>

                        {/* My Daily Focus */}
                        <div className="col-span-7 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-2">
                                    <Target className="w-5 h-5 text-neutral-dark/30" />
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">My Daily Focus</h3>
                                </div>
                                <button className="text-[11px] font-bold text-neutral-dark/40 hover:text-brand-primary transition-colors">View All Tasks</button>
                            </div>

                            <div className="space-y-0">
                                {dailyTasks.map((task, i) => (
                                    <div key={i} className="flex items-center justify-between py-3.5 border-b border-neutral-dark/5 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center 
                                                ${task.color === 'yellow' ? 'bg-amber-100 text-amber-600' : ''}
                                                ${task.color === 'purple' ? 'bg-purple-100 text-purple-600' : ''}
                                                ${task.color === 'red' ? 'bg-red-100 text-red-600' : ''}
                                            `}>
                                                <task.icon className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <h4 className="text-[13px] font-bold text-neutral-dark">{task.title}</h4>
                                                <p className="text-[11px] text-neutral-dark/30">{task.subtitle}</p>
                                            </div>
                                        </div>
                                        <StatusBadge status={task.status} color={task.color} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Row 2: Git Activity + Infra Health ── */}
                    <div className="grid grid-cols-12 gap-6 mb-8">
                        {/* Git Activity */}
                        <div className="col-span-7 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-xl font-black text-neutral-dark tracking-tight">Git Activity</h3>
                                <button className="px-3 py-1.5 bg-neutral-bg rounded-lg text-[10px] font-bold text-neutral-dark/50 hover:bg-neutral-dark/10 transition-colors">All Repos</button>
                            </div>
                            <div>
                                {gitActivity.map((item, i) => (
                                    <GitActivityItem key={i} {...item} />
                                ))}
                            </div>
                        </div>

                        {/* Infra Health */}
                        <div className="col-span-5 flex flex-col gap-6">
                            {/* Global Latency */}
                            <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6 flex-grow">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <Globe className="w-4 h-4 text-brand-primary" />
                                        <span className="text-[12px] font-semibold text-neutral-dark/50">Global Latency</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">OPTIMAL</span>
                                </div>
                                <p className="text-5xl font-black text-neutral-dark mb-4">24<span className="text-lg font-medium text-neutral-dark/30">ms</span></p>
                                <div className="flex items-end gap-1 h-8">
                                    {latencyBars.map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h * 3.5}px` }}
                                            transition={{ duration: 0.5, delay: i * 0.05 }}
                                            className={`flex-1 rounded-sm ${i === 4 || i === 7 ? 'bg-amber-400' : 'bg-green-400'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Uptime */}
                            <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <Cloud className="w-4 h-4 text-green-500" />
                                    <span className="text-[12px] font-semibold text-neutral-dark/50">Uptime (30d)</span>
                                </div>
                                <p className="text-4xl font-black text-neutral-dark mb-1">99.998<span className="text-lg">%</span></p>
                                <p className="text-[11px] text-neutral-dark/30">Last incident: 14 days ago</p>
                            </div>
                        </div>
                    </div>

                    {/* ── Row 3: Knowledge Library ── */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-black text-neutral-dark tracking-tight">Knowledge Library</h3>
                                <p className="text-[12px] text-neutral-dark/40 mt-1">Quick access to DevLabs technical specifications and project blueprints.</p>
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-dark/10 rounded-xl text-[11px] font-bold text-neutral-dark/50 hover:border-brand-primary/30 hover:text-brand-primary transition-all">
                                Explore All Docs <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {knowledgeItems.map((item, i) => (
                                <KnowledgeCard key={i} {...item} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TeamDashboard;
