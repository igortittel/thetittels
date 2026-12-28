import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { handleLead } from '../../server/lead';

export const prerender = false;

// Premenné čítame až pri požiadavke, nie pri builde: po zmene na Verceli stačí nový deploy bez úprav kódu.
const env = (key: string) => getSecret(key) || process.env[key] || '';

export const POST: APIRoute = ({ request }) => handleLead(request, { env, fetch });
