import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';


const NAV_LINKS = [
    { to: '/', labelKey: 'nav.home' },
    { to: '/favorites', labelKey: 'nav.favorites' },
    { to: '/categories', labelKey: 'nav.category' },
    { to: '/profile', labelKey: 'nav.profile' },
];

const Header: React.FC = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { pathname } = useLocation();
    const isHome = pathname === '/';

    return (
        <header className={`${isHome ? '' : 'hidden'} md:hidden xl:block max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40`}>
            <div className="flex h-15 md:h-24 lg:h-32 items-center justify-between">
                <Link to="/" className="text-xl md:text-3xl lg:text-5xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
                    Food Recipe
                </Link>
                <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-base lg:text-lg font-semibold">
                    {NAV_LINKS.map((link) => (
                        <Link key={link.to} to={link.to} className="text-slate-800 hover:text-amber-600 transition-colors">
                            {t(link.labelKey)}
                        </Link>
                    ))}

                    <Link
                        to="/search"
                        aria-label="Search"
                        className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-slate-100 text-slate-800 hover:text-amber-600 transition-colors"
                    >
                        <FaSearch className="text-base" />
                    </Link>
                </nav>

                <div className="md:hidden flex items-center gap-4">
                    <Link to="/search" aria-label="Search" className="text-slate-900 text-lg p-1">
                        <FaSearch />
                    </Link>
                    <button type="button" aria-label="Open menu" onClick={() => setIsOpen((prev) => !prev)} className="text-slate-900 text-xl p-1">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <nav className="md:hidden flex flex-col gap-4 pb-6 pt-2 text-sm font-semibold text-slate-800 border-t border-slate-100">
                    {NAV_LINKS.map((link) => (
                        <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}>
                            {t(link.labelKey)}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Header;
