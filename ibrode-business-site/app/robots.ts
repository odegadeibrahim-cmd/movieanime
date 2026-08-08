export const metadata = {
  title: 'IBRODE - Your Trusted Business Partner',
  description: 'IBRODE offers exceptional services tailored to meet your business needs. Contact us for more information.',
};

export const robots = {
  rules: [
    {
      userAgent: '*',
      allow: '/',
    },
    {
      userAgent: 'Googlebot',
      allow: '/',
    },
    {
      userAgent: 'Bingbot',
      disallow: '/private',
    },
  ],
};