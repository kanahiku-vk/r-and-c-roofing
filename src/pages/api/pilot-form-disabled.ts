import type { APIRoute } from 'astro';

export const POST: APIRoute = () =>
  Response.json({ error: 'Contact submissions are disabled on this test site.' }, { status: 503 });
