import type { APIRoute } from 'astro';
import { buildSearchDocuments } from '../search.json';

export const GET: APIRoute = async () => {
  const docs = await buildSearchDocuments('en');
  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
