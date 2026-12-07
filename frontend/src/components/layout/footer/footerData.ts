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
    title: 'footer.sections.about',
    links: [
      { label: 'footer.links.aboutUs', href: '#' },
      { label: 'footer.links.contactUs', href: '#' },
      { label: 'footer.links.feedback', href: '#' },
    ],
  },
  {
    id: 'legal',
    title: 'footer.sections.legal',
    links: [
      { label: 'footer.links.privacy', href: '#' },
      { label: 'footer.links.terms', href: '#' },
      { label: 'footer.links.cookies', href: '#' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Facebook', href: '#', icon: SlSocialFacebook },
  { label: 'Instagram', href: '#', icon: SlSocialInstagram },
  { label: 'Twitter', href: '#', icon: SlSocialTwitter },
  { label: 'Youtube', href: '#', icon: SlSocialYoutube },
];