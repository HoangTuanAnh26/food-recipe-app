import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS } from './navItems';

const TabBar: React.FC = () => {
  const { t } = useTranslation();
  return (
    <nav
      aria-label="Primary"
      className="flex rail:hidden fixed bottom-0 inset-x-0 bg-white"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.key}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-1 min-h-[52px] flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive ? 'text-amber-600' : 'text-slate-500'
              }`
            }
          >
            <Icon className="text-xl" />
            <span className="text-[10px] md:text-[11px] font-semibold">{t(item.labelKey)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default TabBar;