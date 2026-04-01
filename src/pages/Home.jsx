import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Layout, Smartphone, Brain, Zap, Target, Heart } from 'lucide-react';

// Hero Image
import heroShape from '../assets/hero_3d_visual_1774971999026.png';
// Impact Image
import workspaceImg from '../assets/office_workspace_minimal_1774972023025.png';
// Project Images
import nexusImg from '../assets/nexus_analytics_mockup_1774972048940.png';
import vogueImg from '../assets/vogue_bloom_mockup_1774972071717.png';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true }
};

const Home = () => {
    return (
        <div className="pt-20 bg-textured overflow-hidden">
            {/* 1. Hero Section */}
            <section className="min-h-[90svh] flex items-center justify-center px-6 md:px-12 relative">
                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={{
                            initial: {},
                            animate: { transition: { staggerChildren: 0.2 } }
                        }}
                    >
                        <motion.div
                            variants={{
                                initial: { opacity: 0, x: -20 },
                                animate: { opacity: 1, x: 0 }
                            }}
                            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full mb-6"
                        >
                            <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
                            <span className="text-[10px] md:text-xs font-bold text-brand-primary uppercase tracking-widest">Now Accepting New Projects</span>
                        </motion.div>
                        
                        <motion.h1 
                            variants={{
                                initial: { opacity: 0, y: 30 },
                                animate: { opacity: 1, y: 0 }
                            }}
                            className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6"
                        >
                            We Build <span className="text-brand-gradient">Digital Experiences</span> That Convert
                        </motion.h1>
                        
                        <motion.p 
                            variants={{
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 }
                            }}
                            className="text-lg md:text-xl text-neutral-dark/70 mb-10 max-w-lg"
                        >
                            Varma DevLabs crafts high-performance websites, apps, and digital products for forward-thinking brands across the globe.
                        </motion.p>
                        
                        <motion.div 
                            variants={{
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 }
                            }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary">View Work</motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary">Start a Project</motion.button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: 20, rotateX: 5 }}
                        animate={{ 
                            opacity: 1, 
                            scale: 1, 
                            rotateY: [-10, -5, -10],
                            rotateX: [5, 10, 5]
                        }}
                        whileHover={{ y: -10, scale: 1.05, rotateY: 0, rotateX: 0 }}
                        transition={{ 
                            duration: 1.2, 
                            ease: [0.16, 1, 0.3, 1], 
                            rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                            rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                            y: { type: "spring", stiffness: 300, damping: 20 } 
                        }}
                        style={{ perspective: 1000 }}
                        className="relative group cursor-pointer"
                    >
                        {/* Decorative Floaties */}
                        <div className="absolute -top-12 -right-12 w-24 h-24 glass-card animate-soft-float z-0"></div>
                        <div className="absolute -bottom-16 -left-16 w-32 h-32 glass-card animate-soft-float [animation-delay:2s] z-0"></div>
                        
                        <div className="bg-neutral-dark rounded-[2.5rem] overflow-hidden shadow-2xl relative aspect-square border border-white/5">
                            <img 
                                src={heroShape} 
                                alt="Hero Visual" 
                                className="w-full h-full object-cover p-12 transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
                                <Zap className="w-6 h-6 text-brand-purple" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
                    <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
                    <motion.div 
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-[1px] h-10 bg-neutral-dark"
                    ></motion.div>
                </div>
            </section>

            {/* 2. Engineered for Impact Section */}
            <motion.section 
                {...fadeIn}
                className="py-32 px-6 md:px-12 bg-white/50 backdrop-blur"
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div 
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="rounded-[3rem] overflow-hidden shadow-2xl hover:shadow-brand-primary/10 transition-shadow duration-500">
                            <img src={workspaceImg} alt="Workspace" className="w-full h-auto" />
                        </div>
                        <motion.div 
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -right-8 lg:-right-12 glass-card p-8 shadow-2xl border border-white/50"
                        >
                            <div className="text-4xl md:text-5xl font-extrabold text-brand-primary mb-1">99%</div>
                            <div className="text-[10px] md:text-xs font-bold text-neutral-dark/60 uppercase tracking-widest">Uptime Guarantee</div>
                        </motion.div>
                    </motion.div>

                    <div className="order-1 lg:order-2">
                        <motion.h2 
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
                        >
                            Engineered for <br /><span className="text-brand-gradient">Impact</span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-neutral-dark/70 text-lg mb-12 leading-relaxed"
                        >
                            At Varma DevLabs, we believe technology should be invisible yet powerful. Our approach combines rigorous engineering with editorial-grade design to ensure your digital presence leads clearly.
                        </motion.p>
                        
                        <motion.div 
                            whileHover={{ x: 10 }}
                            className="glass-card p-8 flex gap-6 items-center shadow-xl hover:shadow-2xl transition-all"
                        >
                            <div className="p-4 bg-brand-purple/10 rounded-2xl text-brand-purple">
                                <Brain className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-extrabold text-xl mb-1">Precision Architecture</h4>
                                <p className="text-sm text-neutral-dark/60">Scalable, future-proofed with the latest cloud-native technologies.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* 3. Curated Services Section */}
            <section id="services" className="py-32 px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeIn} className="text-center mb-20 text-balance">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Curated Services</h2>
                        <p className="text-neutral-dark/60 max-w-xl mx-auto text-lg italic font-medium">We specialize in a focused suite of digital capabilities designed for high-end results.</p>
                    </motion.div>

                    <motion.div 
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {[
                            { title: 'Web Development', icon: Code, color: 'bg-blue-500/10 text-blue-500', desc: 'High-performance React & Next.js applications with zero-lag interfaces.' },
                            { title: 'UI/UX Design', icon: Layout, color: 'bg-purple-500/10 text-purple-500', desc: 'Sleek, conversion-focused design systems that delight users.' },
                            { title: 'Mobile Apps', icon: Smartphone, color: 'bg-indigo-500/10 text-indigo-500', desc: 'Cross-platform experiences that feel native and fast.' },
                            { title: 'AI Solutions', icon: Brain, color: 'bg-pink-500/10 text-pink-500', desc: 'Custom LLM integrations and automated agentic workflows.' },
                        ].map((s, i) => (
                            <motion.div 
                                key={i}
                                variants={{
                                    initial: { opacity: 0, y: 30 },
                                    whileInView: { opacity: 1, y: 0 }
                                }}
                                whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
                                className="glass-card p-10 group cursor-default shadow-sm border border-white/50"
                            >
                                <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:rotate-12 group-hover:scale-110 shadow-inner`}>
                                    <s.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                                <p className="text-neutral-dark/60 text-sm leading-relaxed">{s.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 4. Selected Work Section */}
            <section id="work" className="py-32 px-6 md:px-12 bg-white/30 backdrop-blur">
                <div className="max-w-7xl mx-auto">
                    <motion.div 
                        {...fadeIn}
                        className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8"
                    >
                        <div>
                            <h2 className="text-4xl md:text-6xl font-extrabold mb-4">Selected Work</h2>
                            <p className="text-neutral-dark/50 text-xl font-medium">A selection of recent impactful digital transformations.</p>
                        </div>
                        <motion.a 
                            href="/work" 
                            whileHover={{ x: 10 }}
                            className="flex items-center gap-3 font-extrabold text-sm tracking-widest hover:text-brand-primary transition-colors group px-6 py-3 border border-neutral-dark/10 rounded-full"
                        >
                            VIEW ALL PROJECTS <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                        </motion.a>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {[
                            { 
                                title: 'Nexus Analytics', slug: 'nexus-analytics', tag: 'Enterprise Dashboard & Visualization', 
                                image: nexusImg, color: 'bg-[#1a3a4a]/5' 
                            },
                            { 
                                title: 'Vogue Bloom', slug: 'vogue-bloom', tag: 'Luxury eCommerce Floral Brand', 
                                image: vogueImg, color: 'bg-[#98b3b0]/5' 
                            },
                        ].map((project, i) => (
                            <Link to={`/work/${project.slug}`} key={i}>
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                                    whileHover={{ y: -15, scale: 1.02 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: i * 0.2, y: { type: "spring", stiffness: 300, damping: 20 } }}
                                    style={{ perspective: 1000 }}
                                    className="group cursor-pointer"
                                >
                                    <div className={`rounded-[3rem] overflow-hidden p-8 md:p-16 mb-8 ${project.color} border border-black/5 relative`}>
                                        <div className="shadow-2xl rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
                                            <img src={project.image} alt={project.title} className="w-full" />
                                        </div>
                                        <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/5 transition-colors duration-500"></div>
                                    </div>
                                    <h3 className="text-3xl font-extrabold mb-2 group-hover:text-brand-primary transition-colors">{project.title}</h3>
                                    <p className="text-sm text-neutral-dark/50 font-bold uppercase tracking-widest">{project.tag}</p>
                                </motion.div>
                            </Link>
                        ))}
                    </div>

                </div>
            </section>

            {/* 5. Why Varma DevLabs Section */}
            <section className="py-32 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeIn} className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight underline decoration-brand-primary/20 underline-offset-8">Why Varma DevLabs?</h2>
                    </motion.div>
                    <motion.div 
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16"
                    >
                        {[
                            { title: 'Clean Code', icon: Code, colorClass: 'text-blue-600', bgClass: 'bg-blue-600/5', hoverBg: 'group-hover:bg-blue-600', desc: 'Architecture built for maintainability and hyper-speed execution.' },
                            { title: 'Scalable Systems', icon: Target, colorClass: 'text-purple-600', bgClass: 'bg-purple-600/5', hoverBg: 'group-hover:bg-purple-600', desc: 'Built to handle exponential growth without infrastructure friction.' },
                            { title: 'Fast Delivery', icon: Zap, colorClass: 'text-brand-primary', bgClass: 'bg-brand-primary/5', hoverBg: 'group-hover:bg-brand-primary', desc: 'Rapid prototyping and agile execution in record time.' },
                            { title: 'Modern UI/UX', icon: Heart, colorClass: 'text-pink-600', bgClass: 'bg-pink-600/5', hoverBg: 'group-hover:bg-pink-600', desc: 'Human-centered design systems with premium aesthetics.' }
                        ].map((p, i) => (
                            <motion.div 
                                key={i}
                                variants={{
                                    initial: { opacity: 0, scale: 0.9 },
                                    whileInView: { opacity: 1, scale: 1 }
                                }}
                                className="flex flex-col items-start gap-6 group cursor-default"
                            >
                                <div className={`w-16 h-16 ${p.bgClass} flex items-center justify-center rounded-[1.25rem] transition-all duration-500 ${p.hoverBg} shadow-sm group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-xl`}>
                                    <p.icon className={`w-8 h-8 ${p.colorClass} transition-colors duration-500 group-hover:text-white`} />
                                </div>
                                <div>
                                    <h4 className="font-extrabold mb-3 text-lg uppercase tracking-wider text-neutral-dark">{p.title}</h4>
                                    <p className="text-sm text-neutral-dark/50 leading-relaxed font-medium italic tracking-tight">{p.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 6. Testimonial Section */}
            <section className="py-32 px-6 md:px-12 bg-neutral-bg/50">
                <div className="max-w-5xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="glass-card bg-white p-12 md:p-24 relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-white/80"
                    >
                        <div className="absolute top-12 left-12 text-brand-primary/10">
                            <svg className="w-32 h-32 fill-current" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44771 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H11.017C10.4647 12 10.017 11.5523 10.017 11V9C10.017 7.34315 11.3601 6 13.017 6H19.017C20.6738 6 22.017 7.34315 22.017 9V15C22.017 17.7614 19.7784 20 17.017 20H14.017V21ZM5.017 21L5.017 18C5.017 16.8954 5.9124 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.017C5.46472 8 5.017 8.44771 5.017 9V11C5.017 11.5523 4.56929 12 4.017 12H2.017C1.46471 12 1.017 11.5523 1.017 11V9C1.017 7.34315 2.36014 6 4.017 6H10.017C11.6739 6 13.017 7.34315 13.017 9V15C13.017 17.7614 10.7784 20 8.01701 20H5.017L5.017 21Z"/></svg>
                        </div>
                        
                        <p className="text-2xl md:text-4xl font-extrabold leading-tight text-center mb-16 italic tracking-tight">
                            "Varma DevLabs didn't just build us a website; they built us a platform that transformed how our customers perceive our brand. The attention to detail is simply unparalleled."
                        </p>

                        <div className="flex flex-col items-center gap-6">
                            <motion.div 
                                whileHover={{ scale: 1.1 }}
                                className="w-20 h-20 rounded-full overflow-hidden border-4 border-brand-primary/20 shadow-xl"
                            >
                                <img src="https://ui-avatars.com/api/?name=Somesh+Varma&background=0057BD&color=fff&size=256" alt="Client Avatar" className="w-full h-full object-cover" />
                            </motion.div>
                            <div className="text-center">
                                <h4 className="text-xl font-extrabold mb-1">Somesh Varma</h4>
                                <p className="text-xs text-neutral-dark/50 uppercase tracking-widest font-black">CEO, Nexus Analytics</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 7. Bottom CTA Section */}
            <motion.section 
                {...fadeIn}
                className="py-24 px-6 md:px-12"
            >
                <div className="max-w-6xl mx-auto">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.5 }}
                        className="bg-linear-to-br from-brand-primary to-brand-purple rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-3xl group"
                    >
                        {/* Background Accents */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] group-hover:opacity-20 transition-opacity"></div>
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -top-32 -left-32 w-80 h-80 bg-white/20 blur-[100px] rounded-full"
                        ></motion.div>
                        <motion.div 
                            animate={{ rotate: -360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -bottom-32 -right-32 w-80 h-80 bg-brand-accent/20 blur-[100px] rounded-full"
                        ></motion.div>

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black mb-8 max-w-3xl mx-auto leading-tight tracking-tighter">
                                Let's Build Something <br /><span className="underline decoration-white/20 underline-offset-8">Amazing Together</span>
                            </h2>
                            <p className="text-lg md:text-xl opacity-80 mb-10 max-w-xl mx-auto font-medium">
                                Your vision deserves an edge. Digitalization fits to your business today and set the base for quality results.
                            </p>
                            <motion.button 
                                whileHover={{ scale: 1.1, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 bg-white text-brand-primary rounded-2xl font-black text-lg transition-all shadow-2xl"
                            >
                                Get Started
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

        </div>
    );
};

export default Home;
