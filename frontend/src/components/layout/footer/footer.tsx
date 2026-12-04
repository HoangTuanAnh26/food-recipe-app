import React from 'react';
import FooterAccordion from './footeraAccordion';
import { FOOTER_SECTIONS, SOCIAL_LINKS } from './footerData';

const Footer: React.FC = () => {
    return (
        <footer className="hidden bg-slate-50 border-t border-slate-200">
            <div className="max-w-[1945px] mx-auto px-4 md:px-40 pt-6 md:pt-[52px] pb-2 md:pb-10">
                <div className="flex flex-col md:flex-row md:justify-between gap-4 md:gap-[60px]">
                    <div className="max-w-[320px]">
                        <span className="block text-sm md:text-[22px] font-extrabold tracking-tight text-slate-900">Food Recipe</span>
                        <p className="mt-1 md:mt-2.5 text-xs md:text-sm text-slate-500">Delicious recipes for everyday cooking.</p>
                    </div>

                    <div className="hidden md:flex gap-10 md:gap-20">
                        {FOOTER_SECTIONS.map((section) => (
                            <div key={section.id} className="flex flex-col gap-2.5">
                                <span className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-slate-900">
                                    {section.title}
                                </span>

                                {section.links.map((link) => (
                                    <a key={link.label} href={link.href} className="text-sm text-slate-500 hover:text-amber-600 transition-colors">
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="md:hidden">
                        {FOOTER_SECTIONS.map((section) => (
                            <FooterAccordion key={section.id} section={section} />
                        ))}
                    </div>
                </div>

                <div className="mt-4 md:mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                    <div className="flex items-center gap-4">
                        {SOCIAL_LINKS.map((social) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-500 hover:text-amber-600 transition-colors"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            )
                        })}
                    </div>
                    <p className="hidden md:flex text-xs text-slate-400">©2026 Food Recipe. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;