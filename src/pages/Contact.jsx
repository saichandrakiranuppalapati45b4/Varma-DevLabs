import { supabase } from '../lib/supabase';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const Contact = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        type: 'Select a category',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitted, setSubmitted] = React.useState(false);
    const [error, setError] = React.useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const { error: submitError } = await supabase
                .from('contacts')
                .insert([
                    { 
                        name: formData.name, 
                        email: formData.email, 
                        message: `[${formData.type}] ${formData.message}` 
                    }
                ]);

            if (submitError) throw submitError;

            // Also create a lead for admin
            await supabase.from('leads').insert([{
                name: formData.name,
                email: formData.email,
                category: formData.type,
                description: formData.message,
                status: 'NEW INQUIRY'
            }]);

            setSubmitted(true);
        } catch (err) {
            console.error('Submission error:', err);
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="bg-[#F9FAFB] min-h-screen pt-32 pb-20 flex items-center justify-center font-['Plus_Jakarta_Sans']">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center bg-white p-16 rounded-[4rem] shadow-4xl max-w-xl mx-6 border border-neutral-dark/5"
                >
                    <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                        <ArrowRight className="w-10 h-10 -rotate-45" />
                    </div>
                    <h2 className="text-5xl font-black mb-6 tracking-tighter text-neutral-dark">Inquiry Initiated</h2>
                    <p className="text-neutral-dark/40 text-xl font-medium leading-relaxed mb-12 italic">
                        Your vision has been successfully transmitted to our engineering lab. A lead curator will connect with you shortly.
                    </p>
                    <Link to="/" className="btn-primary px-10 py-5 text-sm inline-block">Return to Hub</Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="bg-[#F9FAFB] pt-32 pb-20 font-['Plus_Jakarta_Sans'] min-h-screen">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    
                    {/* Left Column: Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-12"
                    >
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-primary mb-6 italic">GET IN TOUCH</p>
                            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-neutral-dark">
                                Let's Start a <br />
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-primary to-brand-purple">Conversation</span>
                            </h1>
                            <p className="text-neutral-dark/40 text-xl font-medium leading-relaxed max-w-lg italic tracking-tight">
                                Whether you have a vision for a groundbreaking application or need to elevate your digital presence, we're here to bring your masterpiece to life.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:rotate-12 transition-all">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-neutral-dark/30 uppercase tracking-widest mb-1">Email Us</h4>
                                    <p className="text-xl font-black text-neutral-dark hover:text-brand-primary transition-colors cursor-pointer tracking-tight">hello@varmadevlabs.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:rotate-12 transition-all">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-neutral-dark/30 uppercase tracking-widest mb-1">Visit the Lab</h4>
                                    <p className="text-xl font-black text-neutral-dark leading-snug tracking-tight">
                                        42nd Innovation Street, Tech District <br />
                                        San Francisco, CA 94105
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-neutral-dark/5">
                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-dark/20 mb-6 italic">FOLLOW OUR JOURNEY</p>
                            <div className="flex gap-4">
                                {[Share2, Globe, Code].map((Icon, i) => (
                                    <motion.button 
                                        key={i}
                                        whileHover={{ y: -5, scale: 1.1 }}
                                        className="w-12 h-12 rounded-full border border-neutral-dark/5 flex items-center justify-center text-neutral-dark/40 hover:text-brand-primary hover:border-brand-primary transition-all shadow-sm"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Abstract Visual */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="rounded-[3rem] overflow-hidden shadow-4xl aspect-video border border-neutral-dark/5 mt-12 group"
                        >
                            <img 
                                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop" 
                                alt="3D Visual" 
                                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-black/5 border border-neutral-dark/5 relative overflow-hidden"
                    >
                        {/* Decorative background glow */}
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/5 blur-[80px] rounded-full"></div>
                        
                        <form onSubmit={handleSubmit} className="relative z-10 space-y-8 text-left">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-neutral-dark/40 uppercase tracking-widest pl-2">Full Name</label>
                                    <input 
                                        required
                                        type="text" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        placeholder="John Doe"
                                        className="w-full bg-[#F3F4F6] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark outline-hidden"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-neutral-dark/40 uppercase tracking-widest pl-2">Email Address</label>
                                    <input 
                                        required
                                        type="email" 
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        placeholder="john@example.com"
                                        className="w-full bg-[#F3F4F6] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark outline-hidden"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 text-left text-neutral-dark">
                                <label className="text-xs font-black text-neutral-dark/40 uppercase tracking-widest pl-2">Project Type</label>
                                <select 
                                    className="w-full bg-[#F3F4F6] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark outline-hidden appearance-none cursor-pointer"
                                    value={formData.type}
                                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                                >
                                    <option disabled>Select a category</option>
                                    <option>Web Platform</option>
                                    <option>Mobile Experience</option>
                                    <option>Internal Software</option>
                                    <option>AI Integration</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-neutral-dark/40 uppercase tracking-widest pl-2">Tell us about your project</label>
                                <textarea 
                                    required
                                    rows="6"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    placeholder="Your vision, goals, and any specific requirements..."
                                    className="w-full bg-[#F3F4F6] border-none rounded-2xl px-6 py-6 focus:ring-2 focus:ring-brand-primary transition-all font-medium text-neutral-dark resize-none outline-hidden"
                                ></textarea>
                            </div>

                            {error && <p className="text-rose-500 text-xs font-black uppercase tracking-widest italic">{error}</p>}

                            <motion.button 
                                type="submit"
                                disabled={isSubmitting}
                                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,87,189,0.2)" }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full bg-linear-to-r from-brand-purple to-brand-primary text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl transition-all ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? 'Transmitting...' : 'Send Inquiry'} <ArrowRight className="w-6 h-6" />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
