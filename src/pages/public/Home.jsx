import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Layout, Smartphone, Brain, Zap, Target, Heart } from 'lucide-react';
import * as Sentry from '@sentry/react';
import { supabase } from '../../lib/supabase';

// Hero Image
import heroShape from '../../assets/hero_3d_visual_1774971999026.png';
// Impact Image
import workspaceImg from '../../assets/office_workspace_minimal_1774972023025.png';
// Project Images
import nexusImg from '../../assets/nexus_analytics_mockup_1774972048940.png';
import vogueImg from '../../assets/vogue_bloom_mockup_1774972071717.png';

const Magnetic = ({ children }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;
    return (
        <motion.div
            style={{ position: "relative" }}
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 350, damping: 20, mass: 0.5 }}
        >
            {children}
        </motion.div>
    );
};

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};
const Home = () => {
    const { scrollYProgress } = useScroll();
    const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
    const heroRotate = useTransform(scrollYProgress, [0, 0.5], [0, 5]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const fetchHomeProjects = async () => {
            try {
                const { data } = await supabase
                    .from('projects')
                    .select('*')
                    .limit(2);
                if (data) setProjects(data);
            } catch (error) {
                console.error('Error fetching home projects:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchHomeProjects();
    }, []);

    return (
        <div className="pt-20 bg-textured overflow-hidden relative">
            {/* 1. Hero Section */}
            <section className="min-h-[90svh] flex items-center justify-center px-6 md:px-12 relative overflow-hidden">
                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={{
                            initial: {},
                            animate: { transition: { staggerChildren: 0.1 } }
                        }}
                        style={{ y: heroY, opacity: heroOpacity }}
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
                            className="text-5xl md:text-8xl font-black leading-[1] mb-8 tracking-tighter"
                        >
                            We Build <span className="text-brand-gradient">Digital Experiences</span> That Convert
                        </motion.h1>
                        
                        <motion.p 
                            variants={{
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 }
                            }}
                            className="text-lg md:text-xl text-neutral-dark/70 mb-10 max-w-lg leading-relaxed"
                        >
                            DevLabs crafts high-performance websites, apps, and digital products for forward-thinking brands across the globe.
                        </motion.p>
                        
                        <motion.div 
                            variants={{
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 }
                            }}
                            className="flex flex-col sm:flex-row gap-6"
                        >
                            <Magnetic>
                                <button className="btn-primary px-10 py-5 text-lg shadow-2xl">View Work</button>
                            </Magnetic>
                            <Magnetic>
                                <button className="btn-secondary px-10 py-5 text-lg">Start a Project</button>
                            </Magnetic>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
                        animate={{ 
                            opacity: 1, 
                            scale: 1, 
                            rotateY: [-5, 5, -5],
                            rotateX: [2, -2, 2]
                        }}
                        style={{ rotate: heroRotate, perspective: 1000 }}
                        transition={{ 
                            duration: 1.2, 
                            ease: [0.16, 1, 0.3, 1], 
                            rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                            rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                        }}
                        className="relative group cursor-pointer"
                    >
                        {/* Decorative Floaties with Parallax */}
                        <motion.div 
                            style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
                            className="absolute -top-12 -right-12 w-24 h-24 glass-card animate-soft-float z-0"
                        ></motion.div>
                        <motion.div 
                            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
                            className="absolute -bottom-16 -left-16 w-32 h-32 glass-card animate-soft-float [animation-delay:2s] z-0"
                        ></motion.div>
                        
                        <motion.div 
                            whileHover={{ scale: 1.02, rotateY: 0, rotateX: 0 }}
                            className="bg-neutral-dark rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative aspect-square border border-white/10"
                        >
                            <img 
                                src={heroShape} 
                                alt="Hero Visual" 
                                className="w-full h-full object-contain p-16 transition-transform duration-1000 group-hover:scale-110" 
                            />
                            <div className="absolute top-10 right-10 w-16 h-16 bg-white/10 backdrop-blur-2xl rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl">
                                <Zap className="w-8 h-8 text-brand-purple" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Animated Scroll Indicator */}
                <motion.div 
                    style={{ opacity: heroOpacity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-black">Scroll Down</span>
                    <div className="w-[2px] h-16 bg-neutral-dark/10 relative overflow-hidden rounded-full">
                        <motion.div 
                            animate={{ y: [-64, 64] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 left-0 w-full h-full bg-brand-primary"
                        ></motion.div>
                    </div>
                </motion.div>
            </section>

            {/* 2. Engineered for Impact Section */}
            <motion.section 
                {...fadeIn}
                className="py-48 px-6 md:px-12 bg-white/50 backdrop-blur-sm relative"
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                    <motion.div 
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="rounded-[4rem] overflow-hidden shadow-3xl hover:shadow-brand-primary/20 transition-all duration-700">
                            <img src={workspaceImg} alt="Workspace" className="w-full h-auto scale-105 hover:scale-100 transition-transform duration-1000" />
                        </div>
                        <motion.div 
                            style={{ y: useTransform(scrollYProgress, [0.2, 0.5], [50, -50]) }}
                            className="absolute -bottom-12 -right-12 glass-card p-10 shadow-3xl border border-white/50"
                        >
                            <div className="text-5xl md:text-6xl font-black text-brand-primary mb-2 tracking-tighter">99.9%</div>
                            <div className="text-[10px] md:text-xs font-black text-neutral-dark/60 uppercase tracking-[0.2em]">Platform Availability</div>
                        </motion.div>
                    </motion.div>

                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
                                Engineered for <br /><span className="text-brand-gradient">Hyper-Impact</span>
                            </h2>
                            <p className="text-neutral-dark/70 text-xl mb-12 leading-relaxed font-medium">
                                We believe technology should be invisible yet powerful. Our approach combines rigorous engineering with editorial-grade design to ensure your digital presence leads clearly.
                            </p>
                        </motion.div>
                        
                        <motion.div 
                            whileHover={{ x: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="glass-card p-10 flex gap-8 items-center shadow-2xl hover:bg-white/40 transition-all cursor-default"
                        >
                            <div className="p-5 bg-brand-purple/10 rounded-3xl text-brand-purple shadow-inner">
                                <Brain className="w-10 h-10" />
                            </div>
                            <div>
                                <h4 className="font-black text-2xl mb-2 tracking-tight">Precision Architecture</h4>
                                <p className="text-neutral-dark/60 font-medium">Scalable, future-proofed with the latest cloud-native technologies.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* 3. Curated Services Section */}
            <section id="services" className="py-48 px-6 md:px-12 relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div {...fadeIn} className="text-center mb-32">
                        <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">Curated Services</h2>
                        <p className="text-neutral-dark/60 max-w-2xl mx-auto text-xl italic font-semibold leading-relaxed">
                            We specialize in a focused suite of digital capabilities designed for high-end results and unparalleled performance.
                        </p>
                    </motion.div>

                    <motion.div 
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
                    >
                        {[
                            { title: 'Web Systems', icon: Code, color: 'bg-blue-500/10 text-blue-500', desc: 'High-performance React & Next.js applications with zero-lag interfaces.' },
                            { title: 'UX Strategy', icon: Layout, color: 'bg-purple-500/10 text-purple-500', desc: 'Sleek, conversion-focused design systems that delight sophisticated users.' },
                            { title: 'Mobile Apps', icon: Smartphone, color: 'bg-indigo-500/10 text-indigo-500', desc: 'Cross-platform experiences that feel native, fluid, and incredibly fast.' },
                            { title: 'AI Logistics', icon: Brain, color: 'bg-pink-500/10 text-pink-500', desc: 'Custom LLM integrations and automated agentic workflows for scale.' },
                        ].map((s, i) => (
                            <motion.div 
                                key={i}
                                variants={{
                                    initial: { opacity: 0, scale: 0.9, y: 50 },
                                    whileInView: { opacity: 1, scale: 1, y: 0 }
                                }}
                                whileHover={{ y: -20, scale: 1.02 }}
                                className="glass-card p-12 group cursor-default shadow-xl border border-white/40 hover:bg-white/50 transition-all duration-500"
                            >
                                <div className={`w-16 h-16 ${s.color} rounded-[2rem] flex items-center justify-center mb-10 transition-all duration-700 group-hover:rotate-[360deg] group-hover:scale-110 shadow-lg`}>
                                    <s.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-3xl font-black mb-6 tracking-tight">{s.title}</h3>
                                <p className="text-neutral-dark/60 text-base leading-relaxed font-medium">{s.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
                
                {/* Background Text Accent */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-black/[0.02] select-none pointer-events-none whitespace-nowrap z-0">
                    CAPABILITIES
                </div>
            </section>

            {/* 4. Selected Work Section */}
            <section id="work" className="py-48 px-6 md:px-12 bg-neutral-dark/2 backdrop-blur-2xl">
                <div className="max-w-7xl mx-auto">
                    <motion.div 
                        {...fadeIn}
                        className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12"
                    >
                        <div className="max-w-2xl">
                            <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">Selected Work</h2>
                            <p className="text-neutral-dark/50 text-2xl font-semibold italic">Showcasing recent, high-fidelity transformations.</p>
                        </div>
                        <Magnetic>
                            <Link 
                                to="/work" 
                                className="flex items-center gap-4 font-black text-xs uppercase tracking-[0.4em] hover:text-brand-primary transition-all group px-10 py-5 border-2 border-neutral-dark/10 rounded-full bg-white shadow-xl hover:shadow-2xl"
                            >
                                EXPLORE ALL <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </Magnetic>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                        {loading ? (
                            <div className="col-span-2 py-20 text-center">
                                <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-neutral-dark/40 font-black uppercase tracking-widest text-xs">Assembling Masterpieces...</p>
                            </div>
                        ) : projects.map((project, i) => (
                            <Link to={`/work/${project.slug}`} key={i}>
                                <motion.div 
                                    initial={{ opacity: 0, y: 100 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    whileHover={{ y: -20 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="group cursor-pointer"
                                >
                                    <div className={`rounded-[4rem] overflow-hidden p-10 md:p-20 mb-12 ${project.accent_color === '#8126CF' ? 'bg-blue-900/5' : 'bg-emerald-900/5'} border border-black/[0.03] relative shadow-inner`}>
                                        <motion.div 
                                            whileHover={{ scale: 1.05, rotate: -1 }}
                                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                            className="shadow-4xl rounded-3xl overflow-hidden aspect-video bg-neutral-dark"
                                        >
                                            <img src={project.hero_image} alt={project.title} className="w-full h-full object-cover" />
                                        </motion.div>
                                        <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/[0.02] transition-colors duration-700"></div>
                                    </div>
                                    <div className="flex justify-between items-center px-4">
                                        <div>
                                            <h3 className="text-4xl font-black mb-3 group-hover:text-brand-primary transition-all tracking-tighter">{project.title}</h3>
                                            <p className="text-xs text-neutral-dark/40 font-black uppercase tracking-[0.3em]">{project.tag}</p>
                                        </div>
                                        <div className="w-16 h-16 rounded-full border border-neutral-dark/10 flex items-center justify-center group-hover:bg-neutral-dark group-hover:text-white transition-all duration-500">
                                            <ArrowRight className="w-6 h-6 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Testimonial Section with Magnetic Quote */}
            <section className="py-48 px-6 md:px-12 bg-white relative">
                <div className="max-w-6xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="glass-card bg-neutral-bg/30 p-16 md:p-32 relative shadow-4xl border-white/80 rounded-[5rem]"
                    >
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-brand-primary/5">
                            <svg className="w-64 h-64 fill-current rotate-12" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44771 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H11.017C10.4647 12 10.017 11.5523 10.017 11V9C10.017 7.34315 11.3601 6 13.017 6H19.017C20.6738 6 22.017 7.34315 22.017 9V15C22.017 17.7614 19.7784 20 17.017 20H14.017V21ZM5.017 21L5.017 18C5.017 16.8954 5.9124 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.017C5.46472 8 5.017 8.44771 5.017 9V11C5.017 11.5523 4.56929 12 4.017 12H2.017C1.46471 12 1.017 11.5523 1.017 11V9C1.017 7.34315 2.36014 6 4.017 6H10.017C11.6739 6 13.017 7.34315 13.017 9V15C13.017 17.7614 10.7784 20 8.01701 20H5.017L5.017 21Z"/></svg>
                        </div>
                        
                        <blockquote className="text-3xl md:text-5xl font-black leading-tight text-center mb-20 italic tracking-tighter relative z-10">
                            "DevLabs didn't just build us a website; they engineered a platform that redefined our digital identity. The precision is simply peerless."
                        </blockquote>

                        <div className="flex flex-col items-center gap-8 relative z-10">
                            <Magnetic>
                                <motion.div 
                                    whileHover={{ scale: 1.1 }}
                                    className="w-28 h-28 rounded-[2.5rem] overflow-hidden border-8 border-brand-primary/5 shadow-2xl"
                                >
                                    <img src="https://ui-avatars.com/api/?name=Somesh+Varma&background=0057BD&color=fff&size=256" alt="Client Avatar" className="w-full h-full object-cover" />
                                </motion.div>
                            </Magnetic>
                            <div className="text-center">
                                <h4 className="text-2xl font-black mb-2 tracking-tight">Somesh Varma</h4>
                                <p className="text-[10px] text-neutral-dark/40 uppercase tracking-[0.5em] font-black">Managing Director, Nexus Analytics</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 7. Enhanced CTA Section */}
            <motion.section 
                {...fadeIn}
                className="py-48 px-6 md:px-12 relative"
            >
                <div className="max-w-6xl mx-auto">
                    <motion.div 
                        whileHover={{ scale: 1.01 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-neutral-dark rounded-[5rem] p-20 md:p-32 text-center text-white relative overflow-hidden shadow-[0_100px_150px_-50px_rgba(0,0,0,0.7)] group"
                    >
                        {/* High-End Background Effects */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:opacity-30 transition-all duration-1000"></div>
                        
                        <motion.div 
                            style={{ x: useTransform(scrollYProgress, [0.8, 1], [-200, 200]), y: useTransform(scrollYProgress, [0.8, 1], [-100, 100]) }}
                            className="absolute -top-64 -left-64 w-[40rem] h-[40rem] bg-brand-primary/20 blur-[150px] rounded-full"
                        ></motion.div>
                        <motion.div 
                            style={{ x: useTransform(scrollYProgress, [0.8, 1], [200, -200]), y: useTransform(scrollYProgress, [0.8, 1], [100, -100]) }}
                            className="absolute -bottom-64 -right-64 w-[40rem] h-[40rem] bg-brand-purple/20 blur-[150px] rounded-full"
                        ></motion.div>

                        <div className="relative z-10">
                            <h2 className="text-5xl md:text-8xl font-black mb-12 max-w-4xl mx-auto leading-[0.85] tracking-[ -0.04em]">
                                Let's Build <br /><span className="text-brand-primary italic">Spectacular</span> Digital Utility
                            </h2>
                            <p className="text-xl md:text-2xl opacity-60 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
                                Join the ranks of industry leaders who choose precision engineering for their most critical digital infrastructure.
                            </p>
                            <Magnetic>
                                <button 
                                    className="px-16 py-7 bg-white text-neutral-dark rounded-[2rem] font-black text-xl hover:bg-brand-primary hover:text-white transition-all shadow-4xl active:scale-95"
                                >
                                    Initiate Collaboration
                                </button>
                            </Magnetic>
                        </div>
                    </motion.div>
                </div>
            </motion.section>


            {/* 8. Sentry Verification (Subtle) */}
            <div className="py-20 opacity-20 hover:opacity-100 transition-opacity flex justify-center">
                <ErrorButton />
            </div>
        </div>
    );
};

// Add this button component to your app to test Sentry's error tracking
function ErrorButton() {
  return (
    <button
      onClick={() => {
        throw new Error('This is your first error!');
      }}
      className="text-[10px] font-black uppercase tracking-[0.5em] border border-black/10 px-6 py-3 rounded-full hover:bg-black hover:text-white transition-all"
    >
      Break the world
    </button>
  );
}

export default Home;
