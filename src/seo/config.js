const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lynktoday.com').replace(/\/$/, '');
const SITE_NAME = 'LynkToday Freight & Logistics';
const DEFAULT_TITLE = 'LynkToday Freight & Logistics | Import, Export & Global Logistics';
const DEFAULT_DESCRIPTION = 'Your partner in import, export and global logistics solutions. Explore customs clearance coordination, import-export documentation, air freight, sea freight and inland transportation with LynkToday.';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE };
