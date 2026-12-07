import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from './navItems';

const NavRail: React.FC = () => {
    const { t } = useTranslation();
    return (
        <nav
            aria-label="Primary"
            className="fixed inset-y-0 left-0 z-50 hidden w-24 flex-col items-center gap-2 border-r border-slate-200 bg-white px-2 py-4 rail:flex xl:hidden"
        >
            <div
                aria-hidden="true"
                className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xl font-extrabold text-white"
            >
                F
            </div>
            {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                    <NavLink key={item.key} to={item.to} end={item.to === '/'} className={({ isActive }) =>
                        `flex w-full flex-col items-center justify-center gap-1 rounded-xl py-3 transition-colors ${isActive ? 'bg-amber-50 text-amber-600' : 'text-slate-500 hover:text-amber-600'
                        }`
                    }
                    >
                        <Icon className="text-2xl" />
                        <span className="text-[11px] font-semibold">{t(item.labelKey)}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
};

export default NavRail;