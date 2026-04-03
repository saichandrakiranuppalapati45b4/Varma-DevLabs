import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const CaseStudy = () => {
    const { slug } = useParams();
    const [project, setProject] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProject = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('projects')
                    .select('*')
                    .eq('slug', slug)
                    .single();
                
                if (data) setProject(data);
                if (error) console.error('Error fetching project:', error);
            } catch (err) {
                console.error('Fetch error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>
                    <h1 className="text-xl font-black mb-8 tracking-tighter opacity-20 uppercase animate-pulse italic">Decoding Legacy Systems...</h1>
                </div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
                <div className="text-center">
                    <h1 className="text-6xl font-black mb-8 tracking-tighter opacity-10 uppercase">Project Not Found</h1>
                    <Link to="/work" className="text-brand-primary font-black uppercase tracking-widest text-xs hover:border-b-2 border-brand-primary pb-2 transition-all italic">Return to Portfolio</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#F8F9FA] min-h-screen pt-24 font-['Plus_Jakarta_Sans'] relative">
            {/* 1. Project Hero */}
            <section className="px-6 md:px-12 py-12 md:py-16 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20">
                    <motion.div {...fadeIn}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full mb-8">
                            <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] px-2 italic">{project.tag}</span>
                        </div>
                        <h1 className="text-6xl md:text-[min(8vw,110px)] font-black mb-8 leading-[0.85] tracking-tighter text-neutral-dark">
                            {project.title.split(' ').map((word, i) => (
                                <span key={i} className="block">{word}</span>
                            ))}
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-dark/40 leading-relaxed mb-16 max-w-md font-medium tracking-tight">
                            {project.description}
                        </p>

                        <div className="grid grid-cols-2 gap-x-12 gap-y-10 border-t border-neutral-dark/10 pt-12">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-dark/20 mb-3 italic">Client</p>
                                <p className="font-extrabold text-xl">{project.client}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-dark/20 mb-3 italic">Role</p>
                                <p className="font-extrabold text-xl text-neutral-dark/40 leading-tight">{project.role}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-dark/20 mb-3 italic">Year</p>
                                <p className="font-extrabold text-xl">{project.year}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-neutral-dark/20 mb-3 italic">Industry</p>
                                <p className="font-extrabold text-xl text-neutral-dark/40 leading-tight">{project.industry}</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative lg:mt-6"
                    >
                        <div className="bg-[#0F1115] p-5 rounded-[3rem] shadow-4xl overflow-hidden border border-white/5 relative aspect-[5/4]">
                            <img src={project.hero_image} alt={project.title} className="w-full h-full object-cover rounded-[2rem] shadow-2xl" />
                        </div>
                    </motion.div>
                </div>
                
                <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex justify-center opacity-10"
                >
                    <div className="w-px h-12 bg-neutral-dark"></div>
                </motion.div>
            </section>

            {/* 2. The Challenge & Pain Points */}
            <section className="px-6 md:px-12 py-32 border-t border-neutral-dark/5 bg-white/30">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    <motion.div {...fadeIn}>
                        <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tighter">{project.challenge.title}</h2>
                        <div className="space-y-8 text-lg md:text-xl text-neutral-dark/50 leading-relaxed max-w-lg font-medium tracking-tight">
                            <p>{project.challenge.content}</p>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial="initial"
                        whileInView="whileInView"
                        variants={{
                            initial: {},
                            whileInView: { transition: { staggerChildren: 0.15 } }
                        }}
                        className="bg-white p-10 md:p-16 rounded-[3.5rem] shadow-3xl shadow-black/5 border border-neutral-dark/5"
                    >
                        <h3 className="text-xs font-black mb-12 uppercase tracking-[0.4em] text-neutral-dark/20 italic">Pain Points</h3>
                        <div className="space-y-12">
                            {(project.challenge.painPoints || []).map((p, i) => (
                                <motion.div 
                                    key={i}
                                    variants={{
                                        initial: { opacity: 0, x: 15 },
                                        whileInView: { opacity: 1, x: 0 }
                                    }}
                                    className="flex gap-8 items-start group"
                                >
                                    <div className={`w-14 h-14 flex-shrink-0 bg-brand-primary/5 text-brand-primary rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:shadow-lg`}>
                                        <BarChart3 className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl mb-2 tracking-tight">{p.title}</h4>
                                        <p className="text-neutral-dark/40 text-base leading-relaxed font-medium tracking-tight">{p.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 3. Simplicity Through Design */}
            <section className="py-32 px-6 md:px-12 bg-white">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.h2 {...fadeIn} className="text-5xl md:text-7xl font-black mb-10 leading-tight tracking-tighter">{project.simplicity.title}</motion.h2>
                    <motion.p {...fadeIn} className="text-neutral-dark/40 text-xl md:text-2xl leading-relaxed font-medium max-w-2xl mx-auto tracking-tight italic">
                        {project.simplicity.description}
                    </motion.p>
                </div>

                <div className="max-w-7xl mx-auto relative group">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        className="rounded-[4rem] overflow-hidden shadow-4xl relative aspect-[21/9]"
                    >
                        <img src={project.simplicity.visual} alt="Design Visual" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-1000"></div>
                        <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-24 text-white">
                            <motion.h3 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="text-4xl md:text-7xl font-black mb-5 tracking-tighter"
                            >
                                {project.simplicity.visualTitle}
                            </motion.h3>
                            <motion.p 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="text-xl md:text-2xl opacity-60 max-w-xl font-medium tracking-tight italic"
                            >
                                {project.simplicity.visualDesc}
                            </motion.p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 5. The Outcome */}
            <section className="py-24 md:py-32 bg-[#0F1115] text-white overflow-hidden relative">
                {/* Precision Dot Grid Pattern */}
                <div 
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '24px 24px'
                    }}
                ></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/10 blur-[150px] -mr-[300px] -mt-[300px]"></div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
                    <motion.div {...fadeIn} className="mb-20 flex flex-col items-center">
                         <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 mb-4 italic">The Strategic Impact</h2>
                         <div className="w-12 h-px bg-white/10"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
                        {(project.outcomes || []).map((o, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                            >
                                <div 
                                    className="text-6xl md:text-7xl font-black text-brand-primary mb-4 tracking-tighter leading-none"
                                    style={{ textShadow: `0 0 25px ${project.accentColor}40` }}
                                >
                                    {o.val}
                                </div>
                                <h4 className="text-lg font-black mb-4 uppercase tracking-[0.25em] text-white/80">{o.label}</h4>
                                <p className="text-white/20 text-sm font-medium tracking-tight max-w-[200px] mx-auto italic">{o.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Next Project Footer */}
            <section className="py-64 px-6 md:px-12 bg-white relative overflow-hidden group border-t border-neutral-dark/5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                    <div className="relative z-10">
                        <motion.p {...fadeIn} className="text-brand-primary font-black uppercase tracking-[0.4em] text-[10px] mb-12 italic">Next Project</motion.p>
                        <Link to={`/work/${project.next_project.slug}`}>
                            <motion.h2 
                                {...fadeIn}
                                className="text-8xl md:text-[160px] font-black mb-16 tracking-tighter leading-[0.75] hover:text-brand-primary transition-all duration-1000 cursor-pointer"
                            >
                                {project.next_project.title.split(' ').map((word, i) => (
                                    <span key={i} className="block">{word}</span>
                                ))}
                            </motion.h2>
                        </Link>
                        <motion.p {...fadeIn} className="text-neutral-dark/30 text-3xl mb-20 max-w-lg font-medium leading-relaxed tracking-tight italic">
                            {project.next_project.description}
                        </motion.p>
                        <Link to={`/work/${project.next_project.slug}`}>
                            <motion.div 
                                whileHover={{ x: 20 }}
                                className="inline-flex items-center gap-8 text-2xl font-black group px-12 py-6 border-[3px] border-neutral-dark/5 rounded-full hover:bg-neutral-dark hover:text-white hover:border-neutral-dark transition-all duration-700 shadow-xl"
                            >
                                Explore Case Study <ArrowRight className="w-8 h-8 group-hover:translate-x-4 transition-transform duration-700" />
                            </motion.div>
                        </Link>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.02, rotate: -2 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative w-full max-w-2xl aspect-[4/5]">
                            <div className="absolute inset-0 bg-brand-primary/5 rounded-full blur-[150px] animate-pulse"></div>
                            <img src={project.next_project.image} alt={project.next_project.title} className="w-full h-full object-cover rounded-[6rem] shadow-5xl relative z-10 border border-white/40" />
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default CaseStudy;
