import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Zap, Database, Globe, Container, Rocket, ShieldCheck, AlertTriangle,
    CheckCircle2, Download, Clock, CircleDot, Wallet, Shield
} from 'lucide-react';
import TeamSidebar from '../../components/team/TeamSidebar';
import TeamHeader from '../../components/team/TeamHeader';

/* ─── Status Badge ─── */
const Badge = ({ label, color }) => {
    const colors = {
        green: 'bg-green-50 text-green-600 border-green-200',
        blue: 'bg-blue-50 text-blue-600 border-blue-200',
        teal: 'bg-teal-50 text-teal-600 border-teal-200',
        red: 'bg-red-50 text-red-600 border-red-200',
        amber: 'bg-amber-50 text-amber-600 border-amber-200',
        purple: 'bg-purple-50 text-purple-600 border-purple-200',
        slate: 'bg-slate-100 text-slate-600 border-slate-200',
    };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider border ${colors[color] || colors.green}`}>
            {label}
        </span>
    );
};

/* ─── Mini Sparkline ─── */
const Sparkline = ({ data, color = '#22c55e' }) => {
    const width = 120;
    const height = 20;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const points = data.map((v, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((v - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} className="mt-2">
            <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={points} />
        </svg>
    );
};

/* ─── Service Card ─── */
const ServiceCard = ({ icon: Icon, iconBg, name, value, unit, badge, badgeColor, sparkData, sparkColor }) => (
    <motion.div
        whileHover={{ y: -4 }}
        className="bg-white rounded-2xl border border-neutral-dark/5 p-5 transition-shadow hover:shadow-md"
    >
        <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
                <Icon className="w-5 h-5" />
            </div>
            <Badge label={badge} color={badgeColor} />
        </div>
        <p className="text-[12px] text-neutral-dark/50 font-medium mb-1">{name}</p>
        <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-neutral-dark tracking-tight">{value}</span>
            <span className="text-[11px] text-neutral-dark/30 font-medium">{unit}</span>
        </div>
        <Sparkline data={sparkData} color={sparkColor} />
    </motion.div>
);

/* ─── Deployment Log Entry ─── */
const DeployEntry = ({ icon: Icon, iconBg, title, time, children }) => (
    <div className="flex gap-4 pb-6 relative">
        {/* Timeline line */}
        <div className="absolute left-[18px] top-10 bottom-0 w-[2px] bg-neutral-dark/5"></div>
        <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 z-10 ${iconBg}`}>
            <Icon className="w-4 h-4" />
        </div>
        <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
                <h4 className="text-[14px] font-bold text-neutral-dark">{title}</h4>
                <span className="text-[10px] text-neutral-dark/25 font-bold">{time}</span>
            </div>
            {children}
        </div>
    </div>
);

/* ─── Latency Bar Chart ─── */
const LatencyChart = () => {
    const prodData = [38, 42, 35, 45, 40, 52, 48, 55, 42, 38, 50, 45, 40, 35, 48, 55, 42, 38, 44, 50, 46, 42, 38, 44];
    const stagData = [25, 30, 22, 28, 35, 30, 25, 32, 28, 22, 30, 28, 25, 20, 28, 32, 25, 22, 28, 30, 28, 25, 22, 28];
    const timeLabels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'NOW'];
    const maxVal = 60;
    const barH = 160;

    return (
        <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6">
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Global Network Latency</h3>
                    <p className="text-[12px] text-neutral-dark/40 mt-1">Mean response time across all active edge locations (P95).</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-primary"></div>
                        <span className="text-[11px] font-semibold text-neutral-dark/50">Production</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-purple-400"></div>
                        <span className="text-[11px] font-semibold text-neutral-dark/50">Staging</span>
                    </div>
                </div>
            </div>

            {/* Chart Area */}
            <div className="relative" style={{ height: barH + 30 }}>
                <div className="flex items-end gap-[3px] h-full pb-6">
                    {prodData.map((val, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-[2px]">
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(val / maxVal) * barH}px` }}
                                transition={{ duration: 0.6, delay: i * 0.02, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full bg-brand-primary/20 rounded-t-sm relative"
                            >
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${(stagData[i] / maxVal) * barH}px` }}
                                    transition={{ duration: 0.6, delay: i * 0.02 + 0.1 }}
                                    className="absolute bottom-0 left-0 w-full bg-brand-primary/60 rounded-t-sm"
                                />
                            </motion.div>
                        </div>
                    ))}
                </div>
                {/* X Axis Labels */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between">
                    {timeLabels.map((label, i) => (
                        <span key={i} className="text-[10px] text-neutral-dark/25 font-bold">{label}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════ MAIN PAGE ═══════════════════ */
const TeamProduction = () => {

    const services = [
        {
            icon: Zap, iconBg: 'bg-blue-100 text-blue-600',
            name: 'API Gateway', value: '42', unit: 'ms  ↓12%',
            badge: 'HEALTHY', badgeColor: 'green',
            sparkData: [40, 38, 42, 35, 44, 40, 42, 38, 41, 42],
            sparkColor: '#22c55e',
        },
        {
            icon: Database, iconBg: 'bg-amber-100 text-amber-600',
            name: 'DB Main (Postgres)', value: '8.4%', unit: 'CPU Load',
            badge: 'OPTIMAL', badgeColor: 'blue',
            sparkData: [6, 7, 8, 7.5, 8.4, 8, 7, 8.2, 8.4, 8.1],
            sparkColor: '#3b82f6',
        },
        {
            icon: Globe, iconBg: 'bg-green-100 text-green-600',
            name: 'Edge Nodes (CDN)', value: '1.2', unit: 'PB  Egress/mo',
            badge: '99.9%', badgeColor: 'teal',
            sparkData: [1.0, 1.05, 1.1, 1.08, 1.15, 1.12, 1.18, 1.2, 1.19, 1.2],
            sparkColor: '#14b8a6',
        },
        {
            icon: Container, iconBg: 'bg-slate-100 text-slate-600',
            name: 'K8s Workers', value: '32/40', unit: 'Scale Out',
            badge: 'THROTTLED', badgeColor: 'red',
            sparkData: [28, 30, 32, 31, 34, 32, 35, 33, 32, 32],
            sparkColor: '#ef4444',
        },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <TeamSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <TeamHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* ── Page Header ── */}
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-2xl font-black text-neutral-dark tracking-tight">Production & Infrastructure</h1>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[11px] font-bold text-neutral-dark/60">Cluster: <span className="text-green-600 font-mono">US-EAST-01 (ACTIVE)</span></span>
                        </div>
                    </div>

                    {/* ── Row 1: Service Status Cards ── */}
                    <div className="grid grid-cols-4 gap-5 mb-8">
                        {services.map((s, i) => (
                            <ServiceCard key={i} {...s} />
                        ))}
                    </div>

                    {/* ── Row 2: Deployment Log + Spend/Security ── */}
                    <div className="grid grid-cols-12 gap-6 mb-8">
                        {/* Live Deployment Log */}
                        <div className="col-span-7 bg-white rounded-2xl border border-neutral-dark/5 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Live Deployment Log</h3>
                                    <p className="text-[12px] text-neutral-dark/40 mt-0.5">Real-time CI/CD pipeline progression.</p>
                                </div>
                                <button className="px-3 py-1.5 bg-neutral-bg rounded-lg text-[10px] font-bold text-neutral-dark/40 uppercase tracking-wider">
                                    Filter: Production
                                </button>
                            </div>

                            <div className="space-y-0">
                                {/* Entry 1: Active Deploy */}
                                <DeployEntry
                                    icon={Rocket}
                                    iconBg="bg-blue-500 text-white"
                                    title="Deploying v2.4.1-stable"
                                    time="2 mins ago"
                                >
                                    <p className="text-[12px] text-neutral-dark/40 mb-3">
                                        System pushing artifacts to S3 bucket. Triggered by <span className="text-brand-primary font-bold">@arjun_varma</span> via merge into <code className="bg-neutral-bg px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">main</code>.
                                    </p>
                                    <div className="flex items-center gap-3 bg-neutral-bg rounded-xl px-4 py-2.5">
                                        <code className="text-[11px] font-mono font-bold text-neutral-dark/60">Build #9822</code>
                                        <div className="flex-grow h-2 bg-neutral-dark/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: '0%' }}
                                                animate={{ width: '100%' }}
                                                transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
                                                className="h-full bg-green-500 rounded-full"
                                            />
                                        </div>
                                        <Badge label="SUCCESS" color="green" />
                                    </div>
                                </DeployEntry>

                                {/* Entry 2: Compliance */}
                                <DeployEntry
                                    icon={ShieldCheck}
                                    iconBg="bg-teal-100 text-teal-600"
                                    title="Compliance Check Passed"
                                    time="14 mins ago"
                                >
                                    <p className="text-[12px] text-neutral-dark/40 mb-3">
                                        Automated OWASP security scanning completed with 0 high-severity vulnerabilities found.
                                    </p>
                                    <div className="flex gap-2">
                                        <Badge label="PCI-DSS" color="slate" />
                                        <Badge label="SOC2 Type II" color="slate" />
                                    </div>
                                </DeployEntry>

                                {/* Entry 3: Auto-Scale */}
                                <DeployEntry
                                    icon={AlertTriangle}
                                    iconBg="bg-amber-100 text-amber-600"
                                    title="Auto-Scale Triggered"
                                    time="45 mins ago"
                                >
                                    <p className="text-[12px] text-neutral-dark/40">
                                        CPU utilization on <code className="bg-neutral-bg px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">auth-node-02</code> exceeded 85%. Spinning up 2 additional instances in zone <span className="font-bold text-neutral-dark/60">US-EAST-1A</span>.
                                    </p>
                                </DeployEntry>
                            </div>
                        </div>

                        {/* Right Column: Spend + Security */}
                        <div className="col-span-5 flex flex-col gap-6">
                            {/* Infrastructure Spend */}
                            <div className="bg-[#1a1d2e] rounded-2xl p-6 text-white relative overflow-hidden">
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                                <div className="flex items-center justify-between mb-4 relative z-10">
                                    <span className="text-[12px] font-semibold text-white/50">Infrastructure Spend</span>
                                    <Wallet className="w-5 h-5 text-white/20" />
                                </div>
                                <p className="text-4xl font-black tracking-tight mb-1 relative z-10">$14,208.45</p>
                                <p className="text-[11px] text-white/30 mb-5 relative z-10">Current Billing Cycle (EST)</p>

                                <div className="space-y-3 relative z-10">
                                    <div>
                                        <div className="flex justify-between text-[11px] mb-1">
                                            <span className="text-white/50">AWS Compute (EC2)</span>
                                            <span className="font-mono font-bold text-green-400">$8,419.20</span>
                                        </div>
                                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-400 rounded-full" style={{ width: '60%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[11px] mb-1">
                                            <span className="text-white/50">Data Transfer (Egress)</span>
                                            <span className="font-mono font-bold text-blue-400">$2,104.12</span>
                                        </div>
                                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-400 rounded-full" style={{ width: '35%' }}></div>
                                        </div>
                                    </div>
                                </div>

                                <button className="mt-5 w-full py-3 bg-white/10 hover:bg-white/15 rounded-xl text-[12px] font-bold text-white/80 transition-colors flex items-center justify-center gap-2 relative z-10">
                                    <Download className="w-4 h-4" />
                                    Download Ledger
                                </button>
                            </div>

                            {/* Security Status */}
                            <div className="bg-white rounded-2xl border border-neutral-dark/5 p-6">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                        <Shield className="w-4 h-4 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-[14px] font-bold text-neutral-dark">Security Status</h4>
                                        <p className="text-[10px] text-neutral-dark/30 font-bold uppercase tracking-wider">Last Scan: 4H Ago</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="bg-neutral-bg rounded-xl p-4 text-center">
                                        <p className="text-3xl font-black text-neutral-dark">0</p>
                                        <p className="text-[9px] font-bold text-neutral-dark/30 uppercase tracking-wider mt-1">Critical</p>
                                    </div>
                                    <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-100">
                                        <p className="text-3xl font-black text-amber-600">2</p>
                                        <p className="text-[9px] font-bold text-amber-600/60 uppercase tracking-wider mt-1">Medium</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-[11px]">
                                    <span className="text-neutral-dark/40 font-medium">Next Scan Scheduled</span>
                                    <span className="font-mono font-bold text-neutral-dark/60">18:00 UTC</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Row 3: Global Network Latency Chart ── */}
                    <LatencyChart />

                </main>
            </div>
        </div>
    );
};

export default TeamProduction;
