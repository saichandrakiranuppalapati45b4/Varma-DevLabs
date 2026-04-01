import React from 'react';

const Footer = () => {
    const links = [
        { name: 'LinkedIn', href: '#' },
        { name: 'GitHub', href: '#' },
        { name: 'Dribbble', href: '#' },
        { name: 'Contact Us', href: '#contact' },
    ];

    return (
        <footer className="py-12 bg-neutral-bg border-t border-neutral-border px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Branding and Tagline */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="flex items-center gap-2 mb-2">
                        <img
                            src="/Varma DevLabs.png"
                            alt="Varma DevLabs Logo"
                            className="h-6 w-auto object-contain"
                        />
                    </div>
                    <p className="text-sm text-neutral-dark/60">
                        © 2026 Varma DevLabs. Curating digital experiences.
                    </p>
                </div>

                {/* Social/Nav Links */}
                <div className="flex items-center gap-6">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-neutral-dark/80 hover:text-brand-primary transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
