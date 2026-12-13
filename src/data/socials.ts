// src/data/socials.ts

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/alterashy',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/syifamaulaya',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:maulayasyifa.mail@gmail.com',
    external: false,
  },
];
