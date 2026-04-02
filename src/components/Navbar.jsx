import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setIsScrolled(latest > 20);
    });

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Work', href: '/work' },
        { name: 'Services', href: '/services' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    const MotionLink = motion.create(Link);

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: -100 },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 ${isScrolled ? 'py-3' : 'py-6'
                }`}
        >
            <div className={`max-w-7xl mx-auto px-6 py-3 flex items-center justify-between rounded-full transition-all duration-300 ${isScrolled ? 'bg-white/70 backdrop-blur-xl border border-white/20 shadow-lg' : 'bg-transparent'
                }`}>
                {/* Logo */}
                <Link to="/">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <img
                            src="/Varma DevLabs.png"
                            alt="Varma DevLabs Logo"
                            className="h-8 md:h-10 w-auto object-contain"
                        />
                    </motion.div>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-1 bg-neutral-dark/5 p-1 rounded-full border border-neutral-dark/5">
                    {navLinks.map((link) => (
                        <MotionLink
                            key={link.name}
                            to={link.href}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-1.5 text-sm font-semibold text-neutral-dark/70 hover:text-neutral-dark hover:bg-white rounded-full transition-all duration-200"
                        >
                            {link.name}
                        </MotionLink>
                    ))}
                </div>


                <MotionLink
                    to="/signin"
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(129, 38, 207, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-linear-to-r from-brand-primary to-brand-purple text-white px-6 py-2 rounded-full text-sm font-extrabold hover:opacity-90 transition-all shadow-md"
                >
                    Sign In
                </MotionLink>
            </div>
        </motion.nav>
    );
};

export default Navbar;
