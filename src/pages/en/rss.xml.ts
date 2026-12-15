import type { APIRoute } from 'astro';
import { generateLangRss } from '../rss.xml';

export const GET: APIRoute = async () => {
  const xml = await generateLangRss('en');
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
