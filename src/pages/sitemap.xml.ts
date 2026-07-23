import { branches } from '../data/site';

export const GET = () => {
  const pages = ['', 'branches', 'services', 'about', ...branches.map((branch) => `branches/${branch.slug}`)];
  const urls = pages.map((page) => `<url><loc>https://dmstyle.ge/${page}</loc></url>`).join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
