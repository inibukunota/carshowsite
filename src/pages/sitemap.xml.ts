import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const modifications = await getCollection('modifications');
  const posts = await getCollection('journal');
  const paths = [
    '/',
    '/build/',
    '/journal/',
    '/build/engine/',
    '/build/drivetrain/',
    '/build/wheels-tyres/',
    '/build/suspension-brakes/',
    '/build/exterior/',
    '/build/interior/',
    ...modifications.map((entry) => `/build/${entry.data.slug}/`),
    ...posts.map((entry) => `/journal/${entry.data.slug}/`),
  ];
  const origin = site?.toString() ?? 'https://projectcla.example/';
  const urls = paths
    .map((path) => `<url><loc>${new URL(path, origin).toString()}</loc></url>`)
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
