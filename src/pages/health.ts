import type { APIRoute } from 'astro';

// Figala's health check (figala.toml: health = "/health").
export const GET: APIRoute = () => Response.json({ ok: true });
