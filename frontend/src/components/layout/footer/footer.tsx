import React from 'react';
import { useTranslation } from 'react-i18next';
import { FOOTER_SECTIONS, SOCIAL_LINKS } from './footerData';

const Footer: React.FC = () => {
    const { t } = useTranslation();
    return (
        <footer className="hidden xl:block bg-slate-50 border-t border-slate-200">
            <div className="max-w-[1950px] mx-auto px-40 pt-[52px] pb-10">
                <div className="flex justify-between gap-[60px]">
                    <div className="max-w-[320px]">
                        <span className="block text-[22px] font-extrabold tracking-tight text-slate-900">{t('footer.title')}</span>
                        <p className="mt-2.5 text-sm text-slate-500">{t('footer.tagline')}</p>
                    </div>

                    <div className="flex gap-20">
                        {FOOTER_SECTIONS.map((section) => (
                            <div key={section.id} className="flex flex-col gap-2.5">
                                <span className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-slate-900">
                                    {t(section.title)}
                                </span>

                                {section.links.map((link) => (
                                    <a key={link.label} href={link.href} className="text-sm text-slate-500 hover:text-amber-600 transition-colors">
                                        {t(link.label)}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>

                </div>

                <div className="mt-10 flex items-center justify-between gap-4">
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
                    <p className="flex text-xs text-slate-400">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;