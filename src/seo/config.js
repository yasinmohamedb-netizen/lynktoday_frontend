const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lynktoday.com').replace(/\/$/, '');
const SITE_NAME = 'LynkToday';
const DEFAULT_TITLE = 'LynkToday | Export Sourcing & Global Trade Solutions';
const DEFAULT_DESCRIPTION = 'Connect Indian products with global markets. LynkToday helps manufacturers find international buyers, supports global buyers sourcing from India and coordinates trade logistics.';

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE };
