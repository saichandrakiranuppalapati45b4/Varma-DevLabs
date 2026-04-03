import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Plus, 
    Zap, 
    Mail, 
    Globe, 
    User, 
    Activity, 
    Shield, 
    Briefcase,
    Sparkles,
    CheckCircle2,
    ArrowLeft,
    TrendingUp,
    Layout,
    ChevronRight,
    ChevronDown,
    Lock,
    X,
    Info,
    Save,
    Camera,
    Upload,
    ImagePlus
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';

/* ───── Skill Tag Component ───── */
const SkillTag = ({ name, onRemove }) => (
    <motion.span
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-brand-primary/20 rounded-full text-[11px] font-bold text-brand-primary tracking-wide group"
    >
        {name}
        <button 
            type="button" 
            onClick={() => onRemove(name)}
            className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-brand-primary/40 hover:text-red-500 hover:bg-red-50 transition-all"
        >
            <X className="w-2.5 h-2.5" />
        </button>
    </motion.span>
);

const AdminStaffNew = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [newSkill, setNewSkill] = useState('');
    const [showSkillInput, setShowSkillInput] = useState(false);
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        role: '',
        email: '',
        portfolio: '',
        password: '',
        confirmPassword: '',
        bio: '',
        tier: 'The Architect (Technical Lead)',
        expertise: [],
        currentInitiative: '',
        load: 75,
        img: ''
    });

    const tierOptions = [
        'The Architect (Technical Lead)',
        'The Strategist (Project Lead)',
        'The Visionary (Creative Lead)',
        'The Engineer (Senior Developer)',
        'The Apprentice (Junior Developer)',
        'The Navigator (UX/UI Lead)'
    ];

    useEffect(() => {
        const fetchProjects = async () => {
            const { data } = await supabase
                .from('admin_projects')
                .select('name')
                .order('name');
            if (data) setProjects(data.map(p => p.name));
        };
        fetchProjects();
    }, []);

    const addSkill = () => {
        const trimmed = newSkill.trim();
        if (trimmed && !formData.expertise.includes(trimmed)) {
            setFormData(prev => ({
                ...prev,
                expertise: [...prev.expertise, trimmed]
            }));
            setNewSkill('');
            setShowSkillInput(false);
        }
    };

    const removeSkill = (skill) => {
        setFormData(prev => ({
            ...prev,
            expertise: prev.expertise.filter(s => s !== skill)
        }));
    };

    const handleSkillKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
        if (e.key === 'Escape') {
            setShowSkillInput(false);
            setNewSkill('');
        }
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            alert('Image must be under 5MB.');
            return;
        }
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const handleAvatarDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (!file || !file.type.startsWith('image/')) return;
        if (file.size > 5 * 1024 * 1024) {
            alert('Image must be under 5MB.');
            return;
        }
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const uploadAvatar = async () => {
        if (!avatarFile) return null;
        const ext = avatarFile.name.split('.').pop();
        const fileName = `staff_${Date.now()}.${ext}`;
        const { data, error } = await supabase.storage
            .from('avatars')
            .upload(fileName, avatarFile, { cacheControl: '3600', upsert: false });
        if (error) throw error;
        const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(fileName);
        return urlData.publicUrl;
    };

    const handleInitialize = async (e) => {
        e?.preventDefault();
        if (!formData.name || !formData.role || !formData.email) {
            alert('Please fill in the required fields: Full Name, Professional Title, and Email Address.');
            return;
        }
        if (!formData.password || formData.password.length < 6) {
            alert('Password is required and must be at least 6 characters.');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        setLoading(true);
        try {
            // 1. Upload avatar if selected
            let avatarUrl = formData.img || null;
            if (avatarFile) {
                avatarUrl = await uploadAvatar();
            }

            // 2. Create auth user + admin_users entry via Edge Function
            const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
            const response = await fetch(`${supabaseUrl}/functions/v1/create-staff-user`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    name: formData.name,
                    role: formData.role
                })
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.error || 'Failed to create user account.');
            }

            // 3. Save staff profile to the staff table
            const { error: staffError } = await supabase
                .from('team_members')
                .insert([{
                    name: formData.name,
                    role: formData.role,
                    email: formData.email,
                    github: formData.portfolio,
                    img: avatarUrl,
                    bio: formData.bio,
                    expertise: formData.expertise,
                    load: formData.load,
                    tier: formData.tier,
                    current_initiative: formData.currentInitiative || null,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }]);

            if (staffError) throw staffError;
            navigate('/admin/staff');
        } catch (error) {
            console.error('Error initializing artisan:', error);
            alert(`Initialization failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveDraft = () => {
        // Save to localStorage as draft
        localStorage.setItem('staff_draft', JSON.stringify(formData));
        alert('Draft saved successfully.');
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#F0F2F5] font-['Plus_Jakarta_Sans']">
            <AdminSidebar />
            
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                <AdminHeader />
                
                <main className="flex-grow p-8 overflow-y-auto" data-lenis-prevent>
                    {/* Page Header */}
                    <div className="mb-12">
                        <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em] mb-3 block italic">
                            Artisan Acquisition
                        </span>
                        <h2 className="text-5xl font-black text-neutral-dark tracking-tighter mb-4">
                            Curate New <span className="text-brand-primary">Talent</span>
                        </h2>
                        <p className="text-neutral-dark/40 text-[14px] font-medium max-w-2xl leading-relaxed">
                            Integrate a new specialist into the DevLabs ecosystem. Define their role, expertise, and initial project trajectory.
                        </p>
                    </div>

                    <form onSubmit={handleInitialize} className="grid grid-cols-12 gap-8 pb-20">
                        {/* ═══════════ LEFT COLUMN ═══════════ */}
                        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
                            {/* Core Identity Card */}
                            <section className="bg-white p-10 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                {/* Subtle gradient accent */}
                                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-brand-primary/5 to-transparent rounded-bl-full pointer-events-none"></div>
                                
                                <div className="flex items-center gap-3 mb-10">
                                    <div className="w-9 h-9 rounded-xl bg-neutral-bg flex items-center justify-center">
                                        <Shield className="w-4 h-4 text-brand-primary" />
                                    </div>
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Core Identity</h3>
                                </div>

                                {/* ── Avatar Upload ── */}
                                <div className="flex items-center gap-8 mb-10 pb-10 border-b border-neutral-border/10">
                                    <div 
                                        className="relative group cursor-pointer"
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={handleAvatarDrop}
                                    >
                                        <input 
                                            type="file" 
                                            accept="image/png,image/jpeg,image/webp,image/gif"
                                            onChange={handleAvatarChange}
                                            className="hidden"
                                            id="avatar-upload"
                                        />
                                        <label htmlFor="avatar-upload" className="cursor-pointer block">
                                            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl ring-1 ring-neutral-border/20 group-hover:ring-brand-primary/30 transition-all relative">
                                                {avatarPreview ? (
                                                    <img 
                                                        src={avatarPreview} 
                                                        alt="Avatar preview" 
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-neutral-bg to-neutral-border/20 flex items-center justify-center">
                                                        <User className="w-10 h-10 text-neutral-dark/15" />
                                                    </div>
                                                )}
                                                {/* Hover overlay */}
                                                <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/60 transition-all duration-300 flex items-center justify-center">
                                                    <Camera className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </div>
                                            </div>
                                        </label>
                                        {/* Active upload indicator */}
                                        {avatarPreview && (
                                            <motion.div 
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg"
                                            >
                                                <CheckCircle2 className="w-4 h-4 text-white" />
                                            </motion.div>
                                        )}
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-[13px] font-black text-neutral-dark tracking-tight mb-1">Profile Avatar</h4>
                                        <p className="text-[11px] text-neutral-dark/30 font-medium leading-relaxed mb-3">
                                            Upload a professional headshot. PNG, JPG, or WebP under 5MB.
                                        </p>
                                        <label 
                                            htmlFor="avatar-upload"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-bg hover:bg-brand-primary/5 border border-neutral-border/20 hover:border-brand-primary/20 rounded-xl text-[10px] font-black text-neutral-dark/50 hover:text-brand-primary uppercase tracking-widest cursor-pointer transition-all"
                                        >
                                            <ImagePlus className="w-3.5 h-3.5" />
                                            {avatarPreview ? 'Change Photo' : 'Upload Photo'}
                                        </label>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                    {/* Full Name */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Full Name
                                        </label>
                                        <input 
                                            type="text" 
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            placeholder="e.g., Julian Varma" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>

                                    {/* Professional Title */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Professional Title
                                        </label>
                                        <input 
                                            type="text" 
                                            value={formData.role}
                                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                                            placeholder="e.g., Senior Creative Technologist" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>

                                    {/* Email Address */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Email Address
                                        </label>
                                        <input 
                                            type="email" 
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            placeholder="julian@devlabs.io" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>

                                    {/* Portfolio / Social Link */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Portfolio/Social Link
                                        </label>
                                        <input 
                                            type="text" 
                                            value={formData.portfolio}
                                            onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                                            placeholder="https://devlabs.design/portfolio" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Password
                                        </label>
                                        <input 
                                            type="password" 
                                            value={formData.password}
                                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                                            placeholder="••••••••" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>

                                    {/* Confirm Password */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Confirm Password
                                        </label>
                                        <input 
                                            type="password" 
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                                            placeholder="••••••••" 
                                            className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Bio & Creative Philosophy Card */}
                            <section className="bg-white p-10 rounded-[2rem] border border-neutral-border/20 shadow-sm relative overflow-hidden">
                                <div className="flex items-center gap-3 mb-10">
                                    <div className="w-9 h-9 rounded-xl bg-neutral-bg flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-brand-primary" />
                                    </div>
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Bio & Creative Philosophy</h3>
                                </div>
                                <div className="space-y-4">
                                    <textarea 
                                        value={formData.bio}
                                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                                        rows="7"
                                        placeholder="Describe the artisan's technical approach and creative ethos..." 
                                        className="w-full px-6 py-5 bg-neutral-bg border-none rounded-2xl text-[13px] font-medium text-neutral-dark placeholder:text-neutral-dark/25 focus:ring-2 focus:ring-brand-primary/20 transition-all resize-none leading-relaxed outline-none"
                                    ></textarea>
                                    <div className="flex items-center gap-2 px-2">
                                        <Info className="w-3 h-3 text-neutral-dark/20" />
                                        <p className="text-[10px] text-neutral-dark/30 font-medium">
                                            This bio will be featured in client-facing proposal decks.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* ═══════════ RIGHT COLUMN ═══════════ */}
                        <div className="col-span-12 lg:col-span-4 space-y-8">
                            {/* Strategic Role Card */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm overflow-hidden relative">
                                {/* Pink gradient accent like mockup */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-100/60 to-transparent rounded-bl-full pointer-events-none"></div>

                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-9 h-9 rounded-xl bg-neutral-bg flex items-center justify-center">
                                        <Activity className="w-4 h-4 text-brand-primary" />
                                    </div>
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Strategic Role</h3>
                                </div>

                                <div className="space-y-8">
                                    {/* Laboratory Tier Dropdown */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Laboratory Tier
                                        </label>
                                        <div className="relative group">
                                            <select 
                                                value={formData.tier}
                                                onChange={(e) => setFormData({...formData, tier: e.target.value})}
                                                className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none cursor-pointer"
                                            >
                                                {tierOptions.map(tier => (
                                                    <option key={tier} value={tier}>{tier}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none group-hover:text-brand-primary transition-colors" />
                                        </div>
                                    </div>

                                    {/* Technical Stack Tags */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Technical Stack
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            <AnimatePresence>
                                                {formData.expertise.map(skill => (
                                                    <SkillTag key={skill} name={skill} onRemove={removeSkill} />
                                                ))}
                                            </AnimatePresence>

                                            {showSkillInput ? (
                                                <motion.div 
                                                    initial={{ width: 0, opacity: 0 }}
                                                    animate={{ width: 'auto', opacity: 1 }}
                                                    className="flex items-center"
                                                >
                                                    <input
                                                        type="text"
                                                        value={newSkill}
                                                        onChange={(e) => setNewSkill(e.target.value)}
                                                        onKeyDown={handleSkillKeyDown}
                                                        onBlur={() => { addSkill(); }}
                                                        placeholder="Type skill..."
                                                        autoFocus
                                                        className="w-24 px-3 py-1.5 bg-neutral-bg border border-brand-primary/20 rounded-full text-[11px] font-bold text-neutral-dark outline-none focus:ring-2 focus:ring-brand-primary/20"
                                                    />
                                                </motion.div>
                                            ) : (
                                                <motion.button
                                                    type="button"
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => setShowSkillInput(true)}
                                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-neutral-bg border border-dashed border-neutral-border/30 rounded-full text-[11px] font-bold text-neutral-dark/40 hover:text-brand-primary hover:border-brand-primary/30 transition-all"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                    Add Skill
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Initial Allocation Card */}
                            <section className="bg-white p-8 rounded-[2rem] border border-neutral-border/20 shadow-sm overflow-hidden">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-9 h-9 rounded-xl bg-neutral-bg flex items-center justify-center">
                                        <TrendingUp className="w-4 h-4 text-brand-primary" />
                                    </div>
                                    <h3 className="text-xl font-black text-neutral-dark tracking-tight">Initial Allocation</h3>
                                </div>

                                <div className="space-y-8">
                                    {/* Current Initiative Dropdown */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                            Current Initiative
                                        </label>
                                        <div className="relative group">
                                            <select 
                                                value={formData.currentInitiative}
                                                onChange={(e) => setFormData({...formData, currentInitiative: e.target.value})}
                                                className="w-full px-6 py-4 bg-neutral-bg border-none rounded-xl text-[13px] font-medium text-neutral-dark appearance-none focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none cursor-pointer"
                                            >
                                                <option value="">No assignment</option>
                                                {projects.map(name => (
                                                    <option key={name} value={name}>{name}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-dark/20 pointer-events-none group-hover:text-brand-primary transition-colors" />
                                        </div>
                                    </div>

                                    {/* Capacity Bandwidth Slider */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <label className="text-[10px] font-black text-neutral-dark/30 uppercase tracking-[0.3em] block">
                                                Capacity Bandwidth
                                            </label>
                                            <span className="text-[18px] font-black text-brand-primary">{formData.load}%</span>
                                        </div>
                                        <div className="relative pt-1">
                                            <input 
                                                type="range" 
                                                min="0" 
                                                max="100" 
                                                step="5"
                                                value={formData.load}
                                                onChange={(e) => setFormData({...formData, load: parseInt(e.target.value)})}
                                                className="w-full h-1.5 bg-neutral-bg rounded-full appearance-none cursor-pointer accent-brand-primary"
                                            />
                                            <div className="flex justify-between mt-3">
                                                <span className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-[0.15em]">Part-Time</span>
                                                <span className="text-[8px] font-black text-neutral-dark/20 uppercase tracking-[0.15em]">Full Capacity</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <motion.button 
                                    type="submit"
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={loading}
                                    className={`w-full bg-brand-primary text-white py-5 rounded-2xl font-black text-[12px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-brand-primary/20 hover:shadow-2xl transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Initializing...
                                        </>
                                    ) : (
                                        'Initialize Artisan Profile'
                                    )}
                                </motion.button>

                                <motion.button 
                                    type="button"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleSaveDraft}
                                    className="w-full bg-white text-neutral-dark py-5 rounded-2xl font-black text-[12px] uppercase tracking-widest flex items-center justify-center gap-3 border border-neutral-border/20 hover:border-brand-primary/20 hover:bg-neutral-bg/50 transition-all"
                                >
                                    Save as Draft
                                </motion.button>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default AdminStaffNew;
