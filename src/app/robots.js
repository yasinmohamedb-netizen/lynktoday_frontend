const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lynktoday.com').replace(/\/$/, '');

export default function robots() {
    return {
        rules: [
            { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/login', '/signup', '/messages', '/notifications', '/connections', '/settings', '/my-posts', '/saved', '/search', '/profile/edit'] }
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
        host: siteUrl
    };
}
