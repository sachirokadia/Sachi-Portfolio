import { randomBytes } from 'node:crypto';
import { STATE_COOKIE, configured, originOf, type Req, type Res } from '../_lib.js';

/** GET /api/auth/login — start the GitHub OAuth flow. */
export default function handler(req: Req, res: Res) {
  if (!configured()) {
    res.status(503).json({ error: 'GitHub sign-in is not configured yet.' });
    return;
  }
  const state = randomBytes(16).toString('hex');
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID as string,
    redirect_uri: `${originOf(req)}/api/auth/callback`,
    scope: 'public_repo',
    state,
  });
  res.setHeader('Set-Cookie', [
    `${STATE_COOKIE}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`,
  ]);
  res.setHeader('Location', `https://github.com/login/oauth/authorize?${params}`);
  res.status(302).end();
}
