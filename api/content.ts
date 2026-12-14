import { CONTENT_PATH, REPO, requireOwner, type Req, type Res } from './_lib.js';

/**
 * /api/content — owner-only proxy for public/content.json in the repo.
 * GET returns { sha, content } (base64, as GitHub serves it).
 * PUT accepts { sha, content } (base64) and commits it.
 * Repo and path are hardcoded: this endpoint can touch nothing else.
 */
export default async function handler(req: Req, res: Res) {
  const token = await requireOwner(req);
  if (!token) {
    res.status(401).json({ error: 'Not signed in.' });
    return;
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'sachi-portfolio-admin',
  };
  const url = `https://api.github.com/repos/${REPO}/contents/${CONTENT_PATH}`;

  if (req.method === 'GET') {
    const gh = await fetch(url, { headers });
    if (!gh.ok) {
      res.status(502).json({ error: 'GitHub read failed.' });
      return;
    }
    const file = (await gh.json()) as { sha: string; content: string };
    res.status(200).json({ sha: file.sha, content: file.content });
    return;
  }

  if (req.method === 'PUT') {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as {
      sha?: string;
      content?: string;
    } | null;
    if (!body?.sha || !body?.content) {
      res.status(400).json({ error: 'Missing sha or content.' });
      return;
    }
    const gh = await fetch(url, {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Update portfolio content via admin portal',
        content: body.content,
        sha: body.sha,
      }),
    });
    if (gh.status === 409) {
      res.status(409).json({ error: 'Content changed elsewhere.' });
      return;
    }
    if (!gh.ok) {
      res.status(502).json({ error: 'GitHub write failed.' });
      return;
    }
    const out = (await gh.json()) as { content?: { sha?: string } };
    res.status(200).json({ sha: out.content?.sha ?? null });
    return;
  }

  res.status(405).json({ error: 'Method not allowed.' });
}
