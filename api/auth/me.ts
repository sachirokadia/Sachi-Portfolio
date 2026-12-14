import { OWNER, configured, requireOwner, type Req, type Res } from '../_lib.js';

/** GET /api/auth/me — is the visitor signed in as the owner? */
export default async function handler(req: Req, res: Res) {
  const token = await requireOwner(req);
  res.status(200).json({
    configured: configured(),
    signedIn: Boolean(token),
    login: token ? OWNER : null,
  });
}
