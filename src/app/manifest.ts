import type { MetadataRoute } from 'next';
import { WEDDING_CONFIG } from '@/config/wedding';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en} Wedding`,
    short_name: WEDDING_CONFIG.couple.monogram,
    description: WEDDING_CONFIG.seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF6EE',
    theme_color: '#5B1422',
    icons: [
      {
        src: '/icons/monogram.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
