import React from 'react';
import { motion } from 'framer-motion';
import { Search, Layout, Terminal, Rocket, Heart, Zap, BarChart, ArrowRight, MessageCircle, Layers } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

const About = () => {
    const methodology = [
        {
            number: '01',
            title: 'Discovery',
            desc: 'Uncovering the core narrative and technical constraints of your vision.',
            icon: Search
        },
        {
            number: '02',
            title: 'Architecture',
            desc: 'Designing the scalable backbone for seamless user interactions.',
            icon: Layers
        },
        {
            number: '03',
            title: 'Engineering',
            desc: 'High-performance, future-proof code with absolute precision.',
            icon: Terminal
        },
        {
            number: '04',
            title: 'Launch',
            desc: 'Precision deployment and performance optimization for the world.',
            icon: Rocket
        }
    ];

    const team = [
        {
            name: 'Julian Xanno',
            role: 'Principal Architect',
            image: '/avatars/julian.png' // Placeholder for team avatars
        },
        {
            name: 'Elena Rosario',
            role: 'User Experience Designer',
            image: '/avatars/elena.png'
        },
        {
            name: 'Marcus Chen',
            role: 'Full-stack Curator',
            image: '/avatars/marcus.png'
        },
        {
            name: 'Sarah Jenkins',
            role: 'Technical Strategist',
            image: '/avatars/sarah.png'
        }
    ];

    const values = [
        {
            title: 'Craftsmanship',
            desc: 'An uncompromising dedication to detail, from the hidden lines of code to the micro-interactions on screen.',
            icon: Heart,
            color: 'text-blue-500',
            bgColor: 'bg-blue-50'
        },
        {
            title: 'Innovation',
            desc: "We don't follow trends; we study them to build what comes next. Constant technical evolution is our default.",
            icon: Zap,
            color: 'text-purple-500',
            bgColor: 'bg-purple-50'
        },
        {
            title: 'Scalability',
            desc: 'Digital solutions must be built to breathe and grow. Our architectures are robust enough to withstand tomorrow.',
            icon: BarChart,
            color: 'text-pink-500',
            bgColor: 'bg-pink-50'
        }
    ];

    return (
        <div className="bg-[#F9FAFB] pt-32 pb-20 font-['Plus_Jakarta_Sans'] relative">
            {/* 1. Hero Section */}
            <section className="px-6 md:px-12 py-20 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="lg:w-1/2"
                >
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/30 mb-8 italic">OUR PHILOSOPHY</p>
                    <h1 className="text-7xl md:text-[110px] font-black mb-10 leading-[0.9] tracking-tighter text-neutral-dark">
                        The <span className="text-brand-primary">Studio</span>
                    </h1>
                    <p className="text-neutral-dark/40 text-xl leading-relaxed font-medium max-w-xl italic tracking-tight">
                        Varma DevLabs is a boutique digital collective specializing in crafting bespoke software solutions that bridge the gap between architectural purity and poetic user experience.
                    </p>
                </motion.div>
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="lg:w-1/2"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
                        alt="Studio Workspace" 
                        className="rounded-[3rem] shadow-4xl object-cover aspect-[4/3]"
                    />
                </motion.div>
            </section>

            {/* 2. Quote Section */}
            <section className="px-6 md:px-12 py-32 bg-white/50 border-y border-neutral-dark/5">
                <motion.div 
                    {...fadeIn}
                    className="max-w-4xl mx-auto text-center space-y-12"
                >
                    <MessageCircle className="w-12 h-12 text-brand-primary mx-auto opacity-20" />
                    <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter text-neutral-dark italic">
                        "We do not build websites. We curate digital masterpieces that stand at the intersection of technical precision and human emotion."
                    </h2>
                </motion.div>
            </section>

            {/* 3. Methodology Section */}
            <section className="px-6 md:px-12 py-32 max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8">
                    <motion.div {...fadeIn}>
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/20 mb-4 italic">THE METHODOLOGY</p>
                        <h3 className="text-5xl md:text-6xl font-black tracking-tighter">Our Process</h3>
                    </motion.div>
                    <motion.p {...fadeIn} className="text-neutral-dark/40 max-w-sm font-medium tracking-tight italic">
                        A rigorous engineering standard meeting meticulous aesthetic execution.
                    </motion.p>
                </div>

                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="whileInView"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {methodology.map((m, i) => (
                        <motion.div 
                            key={i}
                            variants={{
                                initial: { opacity: 0, y: 30 },
                                whileInView: { opacity: 1, y: 0 }
                            }}
                            className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-neutral-dark/5 flex flex-col group hover:shadow-xl transition-all"
                        >
                            <span className="text-5xl font-black text-neutral-dark/5 mb-8 block">{m.number}</span>
                            <m.icon className="w-6 h-6 text-brand-primary mb-6 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-black mb-4 tracking-tight">{m.title}</h4>
                            <p className="text-neutral-dark/40 text-sm leading-relaxed font-medium italic tracking-tight">{m.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* 4. Team Section */}
            <section className="px-6 md:px-12 py-32 bg-white/30 border-t border-neutral-dark/5">
                <div className="max-w-7xl mx-auto text-center mb-24">
                    <motion.h3 {...fadeIn} className="text-5xl md:text-7xl font-black tracking-tighter mb-4">The Curators</motion.h3>
                    <motion.p {...fadeIn} className="text-neutral-dark/40 text-xl font-medium tracking-tight italic">A collective of thinkers, designers, and engineers.</motion.p>
                </div>

                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="whileInView"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto"
                >
                    {team.map((member, i) => (
                        <motion.div 
                            key={i}
                            variants={{
                                initial: { opacity: 0, scale: 0.95 },
                                whileInView: { opacity: 1, scale: 1 }
                            }}
                            className="group text-center sm:text-left"
                        >
                            <div className="aspect-square bg-neutral-dark/5 rounded-[2.5rem] mb-8 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                <img 
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} 
                                    alt={member.name}
                                    className="w-full h-full object-cover p-8 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                            </div>
                            <h4 className="text-xl font-black mb-1">{member.name}</h4>
                            <p className="text-neutral-dark/40 font-medium tracking-tight italic text-sm">{member.role}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* 5. Core Values */}
            <section className="px-6 md:px-12 py-32 border-y border-neutral-dark/5">
                <div className="max-w-7xl mx-auto text-center mb-24">
                    <motion.p {...fadeIn} className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/20 mb-4 italic">FOUNDATIONS</motion.p>
                    <motion.h3 {...fadeIn} className="text-5xl md:text-7xl font-black tracking-tighter">Core Values</motion.h3>
                </div>

                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="whileInView"
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                >
                    {values.map((v, i) => (
                        <motion.div 
                            key={i}
                            variants={{
                                initial: { opacity: 0, y: 30 },
                                whileInView: { opacity: 1, y: 0 }
                            }}
                            className="bg-white p-12 rounded-[3rem] shadow-sm border border-neutral-dark/5 text-center flex flex-col items-center group hover:shadow-xl transition-all"
                        >
                            <div className={`w-16 h-16 ${v.bgColor} ${v.color} rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-12 transition-all`}>
                                <v.icon className="w-8 h-8" />
                            </div>
                            <h4 className="text-2xl font-black mb-4 tracking-tight">{v.title}</h4>
                            <p className="text-neutral-dark/40 text-base leading-relaxed font-medium italic tracking-tight">{v.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* 6. CTA Section */}
            <section className="px-6 md:px-12 py-32 bg-neutral-dark text-white text-center">
                <motion.div {...fadeIn} className="max-w-4xl mx-auto">
                    <h3 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter leading-tight">Ready to curate your next masterpiece?</h3>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-primary px-12 py-5 rounded-2xl font-black text-xl transition-all"
                        >
                            Let's Talk
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="border border-white/20 px-12 py-5 rounded-2xl font-black text-xl hover:bg-white/5 transition-all"
                        >
                            View Portfolio
                        </motion.button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
