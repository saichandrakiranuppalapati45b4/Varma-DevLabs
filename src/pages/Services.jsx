import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Code, Layout, Smartphone, Brain, Search, Target, PenTool, Terminal, Rocket, ArrowRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true }
};

// 3D Tilt Component
const TiltCard = ({ children, className }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
    const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

    function handleMouseMove(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(event.clientX - centerX);
        y.set(event.clientY - centerY);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

const Services = () => {
    const processRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: processRef,
        offset: ["start center", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const services = [
        {
            title: 'Web Development',
            icon: Code,
            desc: 'High-performance React & Next.js applications tailored for your growth. We focus on scalability and pixel-perfect execution.',
            tags: ['REACT.JS', 'TYPESCRIPT', 'NEXT.JS'],
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
        },
        {
            title: 'UI/UX Design',
            icon: Layout,
            desc: 'User-centric interfaces that blend aesthetic beauty with functional clarity. We design for the human experience first.',
            tags: ['FIGMA', 'PROTOTYPING', 'SYSTEMS'],
            color: 'text-purple-600',
            bgColor: 'bg-purple-50'
        },
        {
            title: 'Mobile Apps',
            icon: Smartphone,
            desc: 'Native-feel cross-platform experiences for iOS and Android. Seamless performance across every device your users own.',
            tags: ['EXPO', 'FLUTTER', 'NATIVE'],
            color: 'text-pink-600',
            bgColor: 'bg-pink-50'
        },
        {
            title: 'AI Solutions',
            icon: Brain,
            desc: 'Custom LLM integrations and automated workflows for modern teams. Leveraging intelligence to drive efficiency.',
            tags: ['OPENAI', 'PYTHON', 'LANGCHAIN'],
            color: 'text-indigo-600',
            bgColor: 'bg-indigo-50'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Discovery',
            desc: 'We dive deep into your vision, target audience, and business goals to establish a solid foundation for the project.',
            image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop'
        },
        {
            number: '02',
            title: 'Strategy',
            desc: 'Mapping out the user journey and technical architecture. We define the roadmap to ensure a scalable success.',
            image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1935&auto=format&fit=crop'
        },
        {
            number: '03',
            title: 'Design',
            desc: 'Creating aesthetic beauty and functional clarity. We build high-fidelity prototypes that bring your product to life.',
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop'
        },
        {
            number: '04',
            title: 'Development',
            desc: 'Engineering excellence using modern frameworks. Our code is clean, efficient, and built for high performance.',
            image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop'
        },
        {
            number: '05',
            title: 'Launch',
            desc: 'Final deployment and performance optimization. We ensure your product hits the market with a perfect first impression.',
            image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop'
        }
    ];

    return (
        <div className="bg-[#F9FAFB] pt-32 pb-20 font-['Plus_Jakarta_Sans'] overflow-hidden relative">
            {/* 1. Hero Section */}
            <section className="px-6 md:px-12 py-24 text-center max-w-5xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    <motion.p 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/30 mb-8 italic"
                    >
                        CLIENT SERVICES
                    </motion.p>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-neutral-dark">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >Mastering the</motion.span> <br />
                        <motion.span 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                            className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary to-brand-purple"
                        >Digital Craft.</motion.span>
                    </h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-neutral-dark/40 text-lg md:text-xl leading-relaxed font-medium max-w-2xl mx-auto mb-12 tracking-tight italic"
                    >
                        We combine architectural precision with artistic intuition to build digital products that resonate and perform.
                    </motion.p>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="flex flex-col sm:flex-row gap-8 justify-center items-center"
                    >
                        <motion.button 
                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,87,189,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-primary text-white px-10 py-4 rounded-2xl font-black text-lg transition-all"
                        >
                            Explore our Stack
                        </motion.button>
                        <motion.button 
                            whileHover={{ x: 10 }}
                            className="flex items-center gap-2 text-neutral-dark/50 font-black text-lg hover:text-neutral-dark transition-colors tracking-tight"
                        >
                            View Portfolio <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </motion.div>
            </section>

            {/* 2. Services Cards Group */}
            <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="whileInView"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {services.map((s, i) => (
                        <TiltCard 
                            key={i}
                            className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-black/5 border border-neutral-dark/5 flex flex-col items-start transition-shadow duration-500 group"
                        >
                            <div className={`w-12 h-12 ${s.bgColor} ${s.color} rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 group-hover:rotate-12 shadow-sm`}>
                                <s.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-black mb-4 tracking-tight">{s.title}</h3>
                            <p className="text-neutral-dark/40 text-sm leading-relaxed font-medium mb-10 flex-grow tracking-tight">{s.desc}</p>
                            <div className="flex flex-wrap gap-2 pt-6 border-t border-neutral-dark/5 w-full">
                                {s.tags.map(tag => (
                                    <span key={tag} className="text-[9px] font-black tracking-[0.2em] text-neutral-dark/20 bg-neutral-dark/5 px-2 py-1 rounded italic">{tag}</span>
                                ))}
                            </div>
                        </TiltCard>
                    ))}
                </motion.div>
            </section>

            {/* 3. The Blueprint / Our Process */}
            <section ref={processRef} className="px-6 md:px-12 py-32 bg-white/30 relative">
                {/* Scroll-Linked Progress Line */}
                <div className="absolute left-[50%] top-32 bottom-32 w-px bg-neutral-dark/5 hidden lg:block">
                    <motion.div 
                        style={{ scaleY }}
                        className="w-full h-full bg-brand-primary origin-top"
                    />
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div {...fadeIn} className="mb-24 text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/20 mb-4 italic">THE BLUEPRINT</p>
                        <h3 className="text-5xl md:text-7xl font-black tracking-tighter">Our Process</h3>
                    </motion.div>

                    <div className="flex flex-col gap-12">
                        {processSteps.map((step, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                                className={`bg-white rounded-[2.5rem] border border-neutral-dark/5 p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 md:gap-16 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-700 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Number Side */}
                                <div className="md:w-1/4 text-center md:text-left flex flex-col justify-center h-full">
                                    <span className="text-7xl md:text-8xl font-black text-neutral-dark/5 tracking-tighter leading-none mb-2 block">{step.number}</span>
                                </div>

                                {/* Content Middle */}
                                <div className="md:w-1/2 text-left space-y-4">
                                    <h4 className="text-2xl md:text-3xl font-black tracking-tight">{step.title}</h4>
                                    <p className="text-neutral-dark/40 text-base md:text-lg leading-relaxed font-medium tracking-tight italic">
                                        {step.desc}
                                    </p>
                                </div>

                                {/* Image Side */}
                                <div className="md:w-1/4 flex justify-center md:justify-end">
                                    <motion.div 
                                        whileHover={{ scale: 1.1 }}
                                        className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden shadow-2xl relative border-4 border-white/50 group"
                                    >
                                        <img src={step.image} alt={step.title} className="w-full h-full object-cover transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-neutral-dark/10 group-hover:bg-neutral-dark/0 transition-colors duration-500"></div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Bottom CTA Section */}
            <section className="px-6 md:px-12 py-32">
                <div className="max-w-6xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="bg-linear-to-br from-brand-purple to-brand-primary rounded-[3rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-3xl shadow-brand-primary/20 group"
                    >
                        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/10 blur-[100px] rounded-full animate-soft-float"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]"></div>

                        <div className="relative z-10 font-['Plus_Jakarta_Sans']">
                            <h2 className="text-4xl md:text-6xl font-black mb-10 max-w-3xl mx-auto leading-tight tracking-tighter">
                                Ready to Build Something <br />Extraordinary?
                            </h2>
                            <p className="text-lg md:text-xl opacity-60 mb-12 max-w-xl mx-auto font-medium tracking-tight italic">
                                Join the league of forward-thinking brands partner with Varma DevLabs.
                            </p>
                            <motion.button 
                                whileHover={{ scale: 1.1, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                className="px-12 py-5 bg-white text-brand-primary rounded-2xl font-black text-xl transition-all shadow-2xl"
                            >
                                Start Your Project Now
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Services;
