import { defineConfig } from 'astro/config';
// Pages keep the addresses they have on the live site: /team, not /team/.
export default defineConfig({ site: 'https://www.cnvrted.com', trailingSlash: 'never', build: { format: 'file' }, devToolbar: { enabled: false } });
