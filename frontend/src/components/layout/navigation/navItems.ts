import type { IconType } from 'react-icons';
import { FiHome, FiGrid, FiSearch, FiHeart, FiUser } from 'react-icons/fi';

export interface NavItem {
  key: string;
  labelKey: string;   // khóa i18n, như header.tsx
  to: string;
  icon: IconType;
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', labelKey: 'nav.home', to: '/', icon: FiHome },
  { key: 'category', labelKey: 'nav.category', to: '/categories', icon: FiGrid },
  { key: 'search', labelKey: 'nav.search', to: '/search', icon: FiSearch },
  { key: 'favorites', labelKey: 'nav.favorites', to: '/favorites', icon: FiHeart },
  { key: 'profile', labelKey: 'nav.profile', to: '/profile', icon: FiUser }
];