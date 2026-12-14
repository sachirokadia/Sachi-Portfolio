/**
 * Shared helpers for the admin API routes.
 * Auth model: GitHub OAuth. The access token lives in an httpOnly cookie
 * and never reaches page JavaScript. Every route re-verifies that the
 * token belongs to the site owner before touching the repo.
 */

export const OWNER = 'sachirokadia';
export const REPO = 'sachirokadia/Sachi-Portfolio';
export const CONTENT_PATH = 'public/content.json';
export const SESSION_COOKIE = 'px_admin';
export const STATE_COOKIE = 'px_admin_state';

export interface Req {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface Res {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string | string[]) => void;
  end: (body?: string) => void;
}

export function parseCookies(req: Req): Record<string, string> {
  const header = req.headers.cookie;
  const out: Record<string, string> = {};
  if (typeof header !== 'string') return out;
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function originOf(req: Req): string {
  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  return `${proto}://${host}`;
}

export function sessionCookie(token: string): string {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${7 * 24 * 60 * 60}`;
}

export function clearCookie(name: string): string {
  return `${name}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}

export async function githubUser(token: string): Promise<string | null> {
  const res = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'sachi-portfolio-admin',
    },
  });
  if (!res.ok) return null;
  const user = (await res.json()) as { login?: string };
  return user.login ?? null;
}

/** Returns the session token only if it belongs to the site owner. */
export async function requireOwner(req: Req): Promise<string | null> {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const login = await githubUser(token);
  return login === OWNER ? token : null;
}

export function configured(): boolean {
  return Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
}
