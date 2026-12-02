import staticRoutes from '@/data/generatedStaticRoutes.json';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lynktoday.com').replace(/\/$/, '');
const apiUrl = (process.env.NEXT_PUBLIC_API_URL || 'https://lynktoday-backend.onrender.com/api/v1').replace(/\/$/, '');

async function fetchAll(endpoint, keys) {
    const results = [];
    for (let page = 1; page <= 100; page += 1) {
        try {
            const response = await fetch(`${apiUrl}${endpoint}?page=${page}&limit=100`, { next: { revalidate: 3600 } });
            if (!response.ok) break;
            const data = await response.json();
            const list = keys.map(key => data?.[key]).find(Array.isArray) || [];
            if (!list.length) break;
            results.push(...list);
            if (list.length < 100) break;
        } catch {
            break;
        }
    }
    return results;
}

function entry(url, modified, frequency, priority) {
    const date = modified ? new Date(modified) : new Date();
    return {
        url,
        lastModified: Number.isNaN(date.getTime()) ? new Date() : date,
        changeFrequency: frequency,
        priority
    };
}

export default async function sitemap() {
    const staticPages = staticRoutes.map(route => entry(
        `${siteUrl}${route === '/' ? '' : route}`,
        null,
        ['/documentation', '/hs-codes'].includes(route) ? 'weekly' : 'monthly',
        route === '/' ? 1 : route === '/services' ? 0.9 : 0.7
    ));

    const [documents, hsCodes] = await Promise.all([
        fetchAll('/documentation', ['documentation', 'documentations', 'documents', 'items']),
        fetchAll('/hs-codes', ['hsCodes', 'items'])
    ]);

    const documentationPages = documents
        .filter(item => item && item.isActive !== false && item.isDeleted !== true && (item.slug || item._id || item.id))
        .map(item => {
            const key = item.slug || item._id || item.id;
            return entry(`${siteUrl}/documentation/${encodeURIComponent(String(key))}`, item.updatedAt || item.createdAt, 'weekly', 0.8);
        });

    const hsCodePages = hsCodes
        .filter(item => item && item.isActive !== false && item.isDeleted !== true && (item.hsCode || item.code || item.hscode))
        .map(item => {
            const code = item.hsCode || item.code || item.hscode;
            return entry(`${siteUrl}/hs-codes/${encodeURIComponent(String(code))}`, item.updatedAt || item.createdAt, 'monthly', 0.7);
        });

    const unique = new Map();
    [...staticPages, ...documentationPages, ...hsCodePages].forEach(item => unique.set(item.url, item));
    return [...unique.values()];
}
