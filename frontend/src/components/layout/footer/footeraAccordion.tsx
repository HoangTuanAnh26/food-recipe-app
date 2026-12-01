import React, { useState } from 'react';
import type { FooterSection } from './footerData';

type Props = {
    section: FooterSection;
};

const FooterAccordion: React.FC<Props> = ({ section }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <div className="border-b border-slate-200">
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-slate-900"
            >
                {section.title}
                <span>{isOpen ? '−' : '+'}</span>
            </button>

            {isOpen && (
                <div className="flex flex-col gap-2 pb-3">
                    {section.links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-xs text-slate-500 hover:text-amber-600 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
};

export default FooterAccordion;
