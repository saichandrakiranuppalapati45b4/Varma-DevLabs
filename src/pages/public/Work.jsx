import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const ParallaxImage = ({ src, alt }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

    return (
        <div ref={ref} className="relative w-full h-full overflow-hidden rounded-[3rem]">
            <motion.img 
                src={src} 
                alt={alt} 
                className="absolute inset-0 w-full h-[130%] object-cover"
                style={{ y }}
            />
        </div>
    );
};

const ProjectHero = ({ project, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

    return (
        <motion.section 
            ref={cardRef}
            style={{ opacity, scale }}
            className="px-6 md:px-12 py-32 md:py-56 max-w-7xl mx-auto relative group"
        >
            {/* Thread of Excellence (The Connector) */}
            <div className="absolute left-[26px] top-0 bottom-0 w-px bg-linear-to-b from-transparent via-neutral-dark/10 to-transparent hidden lg:block">
                <motion.div 
                    className="w-full bg-brand-primary h-32 blur-[2px]"
                    style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "400%"]) }}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                {/* Visual Side (Left on even, Right on odd - for alternating flow) */}
                <div className={`relative ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                    <motion.div 
                        whileHover={{ rotateY: 5, rotateX: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="relative z-10 perspective-1000"
                    >
                        <Link to={`/work/${project.slug}`}>
                            <div className="bg-[#0F1115] p-2 md:p-4 rounded-[4rem] shadow-4xl shadow-black/10 overflow-hidden border border-white/4 relative aspect-[4/5] group/card">
                                <ParallaxImage src={project.hero_image} alt={project.title} />
                                
                                {/* Overlay Reveal */}
                                <div className="absolute inset-x-8 bottom-8 z-20 translate-y-full group-hover/card:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]">
                                    <div className="bg-white/95 backdrop-blur-xl p-8 rounded-[2.5rem] flex items-center justify-between shadow-2xl">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-1">Explore</p>
                                            <h4 className="text-xl font-black text-neutral-dark">Full Case Study</h4>
                                        </div>
                                        <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center text-white">
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-purple/10 blur-3xl rounded-full -z-10"></div>
                </div>

                {/* Content Side */}
                <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-[10px] font-black py-1 px-3 bg-neutral-dark text-white rounded-full uppercase tracking-widest italic shadow-lg">0{index + 1}</span>
                        <div className="h-px w-12 bg-neutral-dark/10"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-neutral-dark/30 italic">PROJECT GALLERY</span>
                    </div>

                    <h2 className="text-7xl md:text-[100px] font-black mb-8 leading-[0.85] tracking-tighter text-neutral-dark overflow-hidden">
                        {project.title.split(' ').map((word, i) => (
                            <motion.span 
                                key={i} 
                                className="block"
                                initial={{ y: "100%" }}
                                whileInView={{ y: 0 }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h2>

                    <p className="text-lg md:text-xl text-neutral-dark/60 leading-relaxed mb-12 max-w-md font-medium">
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-3 mb-16">
                        {(project.tag ? [project.tag] : ['Branding', 'Product', 'Development']).map((tag) => (
                            <span key={tag} className="px-4 py-2 border border-neutral-dark/5 rounded-full text-[10px] font-black uppercase tracking-widest text-neutral-dark/40 hover:bg-neutral-dark hover:text-white transition-all cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <Link to={`/work/${project.slug}`} className="group/link inline-flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full border border-neutral-dark/10 flex items-center justify-center group-hover/link:bg-brand-primary group-hover/link:border-brand-primary transition-all duration-500">
                           <ArrowRight className="w-6 h-6 group-hover/link:text-white group-hover/link:translate-x-1 transition-all" />
                        </div>
                        <div>
                            <span className="block text-xs font-black uppercase tracking-[0.4em] text-neutral-dark/30 group-hover/link:text-brand-primary transition-colors">Launch Project</span>
                            <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-neutral-dark/10 group-hover/link:text-neutral-dark transition-colors italic">VIEW THE CASE STUDY</span>
                        </div>
                    </Link>
                </div>
            </div>
        </motion.section>
    );
};

const Work = () => {
    const [projects, setProjects] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await supabase
                    .from('projects')
                    .select('*')
                    .order('created_at', { ascending: false });
                if (data) setProjects(data);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const { scrollYProgress } = useScroll();
    const portfolioX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
    const curatedRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

    return (
        <div className="bg-white min-h-screen pb-32 font-['Plus_Jakarta_Sans'] overflow-x-hidden relative">
            {/* Background Texture */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] grayscale">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:40px_40px]"></div>
            </div>

            {/* Floating Background Blobs */}
            <div className="fixed inset-0 pointer-events-none">
                <motion.div 
                    animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 right-[10%] w-[30%] h-[30%] bg-brand-primary/5 blur-[100px] rounded-full"
                />
                <motion.div 
                    animate={{ x: [0, -50, 0], y: [0, 100, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-1/4 left-[5%] w-[40%] h-[40%] bg-brand-purple/5 blur-[100px] rounded-full"
                />
            </div>

            {/* Header Section */}
            <header className="px-6 md:px-12 pt-56 pb-40 max-w-7xl mx-auto relative group">
                <motion.div 
                    style={{ x: portfolioX }}
                    className="text-[180px] md:text-[320px] font-black text-neutral-dark/5 whitespace-nowrap absolute top-10 left-10 pointer-events-none select-none tracking-tighter"
                >
                    PORTFOLIO PORTFOLIO
                </motion.div>

                <div className="relative z-10 text-center lg:text-left">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                             <div className="h-[2px] w-12 bg-brand-primary"></div>
                             <span className="text-xs font-black uppercase tracking-[0.5em] text-brand-primary italic">Our Selected Work</span>
                        </div>
                        <h1 className="text-7xl md:text-[130px] font-black text-neutral-dark leading-[0.8] mb-12 tracking-tighter">
                            A Tradition of <br/>
                            <span className="text-brand-primary">Excellence.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-neutral-dark/40 max-w-2xl font-medium leading-relaxed italic mx-auto lg:mx-0">
                            We curate digital experiences that redefine markets. <br className="hidden md:block"/>
                            From luxury e-commerce to deep-tech analytics.
                        </p>
                    </motion.div>
                </div>

                {/* Rotating Curated Badge */}
                <motion.div 
                    style={{ rotate: curatedRotate }}
                    className="absolute right-12 bottom-12 w-32 h-32 border border-neutral-dark/10 rounded-full flex items-center justify-center hidden lg:flex"
                >
                    <svg viewBox="0 0 100 100" className="w-full h-full p-2 animate-spin-slow">
                        <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                        <text className="text-[11px] font-black uppercase tracking-[0.2em] fill-neutral-dark/20">
                            <textPath xlinkHref="#circlePath">
                                High Fidelity • Curated Experiences • Excellence • 
                            </textPath>
                        </text>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-1.5 h-1.5 bg-brand-primary rounded-full"></div>
                    </div>
                </motion.div>
            </header>

            {/* Thread of Excellence Line Container */}
            <div className="relative">
                {projects.map((project, index) => (
                    <ProjectHero key={project.slug} project={project} index={index} />
                ))}
            </div>

            {/* Footer CTA */}
            <section className="mt-40 px-6 md:px-12 py-64 bg-neutral-dark text-white rounded-t-[5rem] relative overflow-hidden group">
                 <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 blur-[150px] rounded-full"></div>
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-purple/10 blur-[150px] rounded-full"></div>
                 </div>

                 <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.h3 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-[100px] font-black leading-none mb-16 tracking-tighter opacity-10 group-hover:opacity-20 transition-opacity duration-1000"
                    >
                        THE FUTURE <br/> IS BUILT.
                    </motion.h3>
                    <h4 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter italic">Have a project?</h4>
                    <Link to="/contact">
                         <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-primary px-16 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white hover:text-neutral-dark transition-all shadow-2xl"
                        >
                            Connect with us
                        </motion.button>
                    </Link>
                 </div>
            </section>
        </div>
    );
};

export default Work;
