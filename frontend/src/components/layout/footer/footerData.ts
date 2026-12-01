import type { IconType } from 'react-icons';
import { SlSocialFacebook, SlSocialInstagram, SlSocialTwitter, SlSocialYoutube } from 'react-icons/sl';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    id: 'about',
    title: 'About',
    links: [
      { label: 'About us', href: '#' },
      { label: 'Contact us', href: '#' },
      { label: 'Feedback', href: '#' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Facebook', href: '#', icon: SlSocialFacebook },
  { label: 'Instagram', href: '#', icon: SlSocialInstagram },
  { label: 'Twitter', href: '#', icon: SlSocialTwitter },
  { label: 'Youtube', href: '#', icon: SlSocialYoutube },
];