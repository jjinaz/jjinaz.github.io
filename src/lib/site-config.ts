import { env } from '@/env.mjs';

export const siteConfig = {
  title: 'Justin Jin | SDE',
  description:
    'Justin Jin - @jjinaz | Full-Stack Developer | Personal Portfolio Website',
  keywords: [
    'Justin Jin',
    'Full-Stack Developer',
    'Software Engineer',
    'AI',
    'Microservices',
    'Web3',
    'Programming',
    'Portfolio',
    'Projects',
    'Website',
  ],
  url: env.SITE_URL || 'https://jjinaz.github.io/',
  googleSiteVerificationId: env.GOOGLE_SITE_VERIFICATION_ID || '',
};
