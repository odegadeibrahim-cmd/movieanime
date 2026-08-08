import { NextApiRequest, NextApiResponse } from 'next';

const sitemap = async (req: NextApiRequest, res: NextApiResponse) => {
    const baseUrl = 'https://yourdomain.com'; // Replace with your actual domain
    const pages = [
        { path: '/', lastModified: new Date().toISOString() },
        { path: '/about', lastModified: new Date().toISOString() },
        { path: '/contact', lastModified: new Date().toISOString() },
        { path: '/services', lastModified: new Date().toISOString() },
        { path: '/privacy', lastModified: new Date().toISOString() },
    ];

    res.setHeader('Content-Type', 'text/xml');
    res.write(`
        <?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap-image/1.1">
            ${pages
                .map(({ path, lastModified }) => `
                <url>
                    <loc>${baseUrl}${path}</loc>
                    <lastmod>${lastModified}</lastmod>
                </url>
            `)
                .join('')}
        </urlset>
    `);
    res.end();
};

export default sitemap;