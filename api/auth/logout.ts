import { SESSION_COOKIE, clearCookie, type Req, type Res } from '../_lib.js';

/** POST /api/auth/logout — clear the session cookie. */
export default function handler(_req: Req, res: Res) {
  res.setHeader('Set-Cookie', [clearCookie(SESSION_COOKIE)]);
  res.status(200).json({ ok: true });
}
