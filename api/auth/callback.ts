import {
  OWNER,
  STATE_COOKIE,
  clearCookie,
  configured,
  githubUser,
  originOf,
  parseCookies,
  sessionCookie,
  type Req,
  type Res,
} from '../_lib.js';

/** GET /api/auth/callback — finish OAuth, verify owner, set session cookie. */
export default async function handler(req: Req, res: Res) {
  const fail = (reason: string) => {
    res.setHeader('Location', `/#/admin?error=${encodeURIComponent(reason)}`);
    res.status(302).end();
  };

  if (!configured()) return fail('not-configured');

  const url = new URL(req.url ?? '/', originOf(req));
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expectedState = parseCookies(req)[STATE_COOKIE];
  if (!code || !state || !expectedState || state !== expectedState) {
    return fail('state-mismatch');
  }

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${originOf(req)}/api/auth/callback`,
    }),
  });
  if (!tokenRes.ok) return fail('token-exchange');
  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) return fail('token-exchange');

  const login = await githubUser(tokenData.access_token);
  if (login !== OWNER) return fail('not-owner');

  res.setHeader('Set-Cookie', [sessionCookie(tokenData.access_token), clearCookie(STATE_COOKIE)]);
  res.setHeader('Location', '/#/admin');
  res.status(302).end();
}
