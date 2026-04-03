import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
    Clock, TrendingUp, ChevronLeft, ChevronRight, Square,
    Zap, BarChart3
} from 'lucide-react';
import TeamSidebar from '../../components/team/TeamSidebar';
import TeamHeader from '../../components/team/TeamHeader';

/* ─── Category Badge ─── */
const CatBadge = ({ label, color }) => {
    const colors = {
        blue: 'bg-brand-primary text-white',
        purple: 'bg-purple-600 text-white',
        red: 'bg-red-500 text-white',
        green: 'bg-green-600 text-white',
        amber: 'bg-amber-500 text-white',
    };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-bold tracking-wider ${colors[color] || colors.blue}`}>
            {label}
        </span>
    );
};

/* ─── Productivity Bar Chart ─── */
const ProductivityBars = () => {
    const data = [55, 70, 60, 85, 90, 78, 65];
    const maxH = 100;
    return (
        <div className="flex items-end gap-2 h-24 mt-3">
            {data.map((val, i) => (
                <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / maxH) * 96}px` }}
                    transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex-1 rounded-t-md ${i === 4 ? 'bg-brand-primary' : 'bg-brand-primary/25'}`}
                />
            ))}
        </div>
    );
};

/* ─── Donut Chart (Sprint Allocation) ─── */
const DonutChart = ({ logged }) => {
    const size = 140;
    const stroke = 18;
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;

    const segments = [
        { pct: 60, color: '#1a1d2e' },
        { pct: 25, color: '#6366f1' },
        { pct: 15, color: '#f43f5e' },
    ];

    let offset = 0;
    return (
        <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="-rotate-90">
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
                {segments.map((seg, i) => {
                    const dashLen = (seg.pct / 100) * circ;
                    const dashOff = circ - dashLen;
                    const el = (
                        <circle
                            key={i}
                            cx={size/2} cy={size/2} r={r}
                            fill="none"
                            stroke={seg.color}
                            strokeWidth={stroke}
                            strokeDasharray={`${dashLen} ${dashOff}`}
                            strokeDashoffset={-offset}
                            strokeLinecap="butt"
                        />
                    );
                    offset += dashLen;
                    return el;
                })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-neutral-dark">{logged}h</span>
                <span className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider">Logged</span>
            </div>
        </div>
    );
};

/* ═══════════════════ MAIN PAGE ═══════════════════ */
const TeamTimeTracking = () => {
    /* Live Timer */
    const [seconds, setSeconds] = useState(9912); // 02:45:12
    const [running, setRunning] = useState(true);

    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => setSeconds(s => s + 1), 1000);
        return () => clearInterval(id);
    }, [running]);

    const fmtTime = (s) => {
        const h = String(Math.floor(s / 3600)).padStart(2, '0');
        const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
        const sec = String(s % 60).padStart(2, '0');
        return { h, m, sec };
    };
    const time = fmtTime(seconds);

    /* Weekly Timeline Data */
    const timelineRows = [
        {
            project: 'Nexus Analytics', task: 'Schema redesign for v2.0',
            category: 'DEV-ENG', catColor: 'blue',
            hours: ['4.5h', '3.0h', '5.2h', '—', '—'],
            total: '12.7h',
        },
        {
            project: 'Internal R&D', task: 'AI integration prototyping',
            category: 'RESEARCH', catColor: 'purple',
            hours: ['—', '2.0h', '—', '4.5h', '1.5h'],
            total: '8.0h',
        },
        {
            project: 'Client Support', task: 'High-priority bug fixes',
            category: 'MAINTENANCE', catColor: 'red',
            hours: ['1.5h', '—', '1.0h', '1.0h', '2.0h'],
            total: '5.5h',
        },
    ];

    const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI'];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <TeamSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <TeamHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* ── Page Header ── */}
                    <div className="flex items-start justify-between mb-8">
                        <div>
                            <span className="text-[10px] font-bold text-brand-primary/60 uppercase tracking-[0.3em] mb-2 block">Developer Workspace</span>
                            <h1 className="text-4xl font-black text-neutral-dark tracking-tight">Time Tracking</h1>
                            <p className="text-[13px] text-neutral-dark/40 mt-1 max-w-md">Technical curation of effort and efficiency for Nexus Analytics project.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white rounded-2xl border border-neutral-dark/5 px-5 py-3">
                            <div>
                                <p className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider">Weekly Capacity</p>
                                <p className="text-xl font-black text-neutral-dark tracking-tight">34.5 / 40h</p>
                            </div>
                            <div className="relative w-12 h-12">
                                <svg width="48" height="48" className="-rotate-90">
                                    <circle cx="24" cy="24" r="20" fill="none" stroke="#f1f5f9" strokeWidth="4" />
                                    <circle cx="24" cy="24" r="20" fill="none" stroke="#3b82f6" strokeWidth="4"
                                        strokeDasharray={`${(86/100) * 125.6} ${125.6 - (86/100) * 125.6}`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-brand-primary">86%</span>
                            </div>
                        </div>
                    </div>

                    {/* ── Row 1: Active Sprint Timer + Productivity ── */}
                    <div className="grid grid-cols-12 gap-6 mb-8">
                        {/* Active Sprint */}
                        <div className="col-span-7 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[9px] font-bold tracking-wider">ACTIVE SPRINT</span>
                                <div className="font-mono text-3xl font-black text-neutral-dark tracking-wider">
                                    <span>{time.h}</span>
                                    <span className="text-brand-primary/40 mx-0.5">:</span>
                                    <span>{time.m}</span>
                                    <span className="text-brand-primary/40 mx-0.5">:</span>
                                    <span className="text-brand-primary">{time.sec}</span>
                                </div>
                            </div>

                            <h2 className="text-2xl font-black text-neutral-dark tracking-tight mb-1">Nexus Analytics — Data Core</h2>
                            <p className="text-[12px] text-neutral-dark/40 mb-6">Refining ingestion pipelines & schema optimization</p>

                            <div className="flex items-center justify-between pt-5 border-t border-neutral-dark/5">
                                <div className="flex gap-8">
                                    <div>
                                        <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider mb-1">Logged Today</p>
                                        <p className="text-xl font-black text-neutral-dark">6h 15m</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider mb-1">Sprint Allocation</p>
                                        <p className="text-xl font-black text-brand-primary">24.0h</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider mb-1">Tasks Completed</p>
                                        <p className="text-xl font-black text-neutral-dark">12/15</p>
                                    </div>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setRunning(!running)}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-bold shadow-lg transition-all ${
                                        running
                                            ? 'bg-red-500 text-white shadow-red-500/20'
                                            : 'bg-green-500 text-white shadow-green-500/20'
                                    }`}
                                >
                                    <Square className="w-3 h-3 fill-current" />
                                    {running ? 'Stop Timer' : 'Start Timer'}
                                </motion.button>
                            </div>
                        </div>

                        {/* Productivity Trends */}
                        <div className="col-span-5 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-lg font-black text-neutral-dark tracking-tight">Productivity Trends</h3>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="w-4 h-4 text-brand-primary" />
                                <span className="text-[12px] font-semibold text-neutral-dark/50">Focus Score</span>
                                <span className="text-[18px] font-black text-neutral-dark ml-auto">94%</span>
                            </div>

                            <ProductivityBars />

                            <p className="text-[11px] text-neutral-dark/40 mt-4 leading-relaxed">
                                You are <span className="font-bold text-green-600">12% more efficient</span> this week compared to the last sprint. Peak focus at <span className="font-bold text-neutral-dark/60">10:00 AM</span>.
                            </p>
                        </div>
                    </div>

                    {/* ── Row 2: Weekly Timeline ── */}
                    <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6 mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-black text-neutral-dark tracking-tight">Weekly Timeline</h3>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 rounded-lg bg-neutral-bg flex items-center justify-center text-neutral-dark/30 hover:text-neutral-dark transition-colors">
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <span className="px-4 py-1.5 bg-neutral-bg rounded-lg text-[12px] font-bold text-neutral-dark/60">Oct 21 – Oct 27</span>
                                <button className="w-8 h-8 rounded-lg bg-neutral-bg flex items-center justify-center text-neutral-dark/30 hover:text-neutral-dark transition-colors">
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Table Header */}
                        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_0.8fr] gap-2 px-4 pb-3 border-b border-neutral-dark/5">
                            <span className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider">Project / Task</span>
                            <span className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider">Category</span>
                            {weekDays.map(d => (
                                <span key={d} className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider text-center">{d}</span>
                            ))}
                            <span className="text-[9px] font-bold text-neutral-dark/25 uppercase tracking-wider text-right">Total</span>
                        </div>

                        {/* Table Rows */}
                        <div className="divide-y divide-neutral-dark/5">
                            {timelineRows.map((row, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_1fr_0.8fr] gap-2 px-4 py-4 items-center hover:bg-neutral-bg/50 rounded-xl transition-colors"
                                >
                                    <div>
                                        <p className="text-[13px] font-bold text-neutral-dark">{row.project}</p>
                                        <p className="text-[11px] text-neutral-dark/30">{row.task}</p>
                                    </div>
                                    <div><CatBadge label={row.category} color={row.catColor} /></div>
                                    {row.hours.map((h, j) => (
                                        <span key={j} className={`text-center font-mono text-[13px] font-bold ${h === '—' ? 'text-neutral-dark/15' : 'text-neutral-dark/70'}`}>{h}</span>
                                    ))}
                                    <span className="text-right font-mono text-[14px] font-black text-brand-primary">{row.total}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── Row 3: Sprint Allocation + Technical Insight ── */}
                    <div className="grid grid-cols-2 gap-6 mb-8">
                        {/* Sprint Allocation */}
                        <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <h3 className="text-lg font-black text-neutral-dark tracking-tight mb-6">Sprint Allocation</h3>
                            <div className="flex items-center gap-8">
                                <DonutChart logged={26.2} />
                                <div className="space-y-4">
                                    {[
                                        { label: 'Development', pct: '60%', color: 'bg-[#1a1d2e]' },
                                        { label: 'Code Review', pct: '25%', color: 'bg-indigo-500' },
                                        { label: 'Planning', pct: '15%', color: 'bg-rose-500' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                            <span className="text-[13px] font-semibold text-neutral-dark/60">{item.label}</span>
                                            <span className="text-[13px] font-black text-neutral-dark ml-auto">{item.pct}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Technical Insight */}
                        <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <h3 className="text-lg font-black text-neutral-dark tracking-tight mb-3">Technical Insight</h3>
                            <p className="text-[13px] text-neutral-dark/50 leading-relaxed mb-5">
                                Most time spent optimizing <span className="font-bold text-brand-primary">PostgreSQL</span> queries this week. Recommendation: Review index performance for the transaction table.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { label: 'SQL: 8.5h' },
                                    { label: 'React: 4.2h' },
                                    { label: 'Node.js: 3.1h' },
                                    { label: 'GraphQL: 2.0h' },
                                ].map((tag, i) => (
                                    <span key={i} className="px-3.5 py-1.5 bg-neutral-bg rounded-lg text-[11px] font-bold text-neutral-dark/50 font-mono">
                                        {tag.label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Footer ── */}
                    <div className="flex items-center justify-between py-6 border-t border-neutral-dark/5 mt-4">
                        <span className="text-[10px] font-bold text-neutral-dark/20 uppercase tracking-[0.2em]">© 2026 DevLabs. All Rights Reserved.</span>
                        <div className="flex gap-6">
                            {['Privacy Policy', 'Terms of Service', 'API Status'].map((link, i) => (
                                <button key={i} className="text-[10px] font-bold text-neutral-dark/20 uppercase tracking-[0.2em] hover:text-brand-primary transition-colors">{link}</button>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TeamTimeTracking;
