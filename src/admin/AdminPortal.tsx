import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { DialogWindow } from '../components/DialogWindow';
import { PixelButton } from '../components/PixelButton';
import { isContentData, type ContentData } from '../data/content';

/**
 * Admin portal (#/admin): edit every piece of portfolio content in forms
 * and save it straight to public/content.json in the GitHub repo. The live
 * site reads that file, so changes appear in about a minute — no code, no
 * redeploy. Auth is a fine-grained GitHub token (Contents read+write on
 * the Sachi-Portfolio repo only), kept in this browser's localStorage.
 */

const REPO = 'sachirokadia/Sachi-Portfolio';
const API = `https://api.github.com/repos/${REPO}`;
const TOKEN_KEY = 'px-admin-token';

function b64encodeUtf8(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function b64decodeUtf8(b64: string): string {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const lines = (arr: string[]) => arr.join('\n');
const unlines = (s: string) =>
  s
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);

/* ---------- small form primitives ---------- */
const inputCls =
  'w-full border-2 border-pxink bg-white px-3 py-2 text-pxink outline-none focus:bg-pxyellow/20';
const inputStyle = { fontSize: 20, lineHeight: 1.25 } as const;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block font-pixel text-[9px] text-pxink/70">{label}</span>
      {children}
    </label>
  );
}

function Text({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      className={inputCls}
      style={inputStyle}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Area({
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      className={inputCls}
      style={inputStyle}
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <DialogWindow title={title} className="w-full">
      <div className="flex flex-col gap-4">{children}</div>
    </DialogWindow>
  );
}

function RowButtons({
  onUp,
  onDown,
  onDelete,
  first,
  last,
}: {
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
  first: boolean;
  last: boolean;
}) {
  const btn = 'px-btn btn-grey px-2 py-1 text-[10px] disabled:opacity-40';
  return (
    <div className="flex gap-2">
      <button type="button" className={btn} style={{ borderWidth: 2 }} disabled={first} onClick={onUp} aria-label="Move up">
        ↑
      </button>
      <button type="button" className={btn} style={{ borderWidth: 2 }} disabled={last} onClick={onDown} aria-label="Move down">
        ↓
      </button>
      <button
        type="button"
        className="px-btn btn-pink px-2 py-1 text-[10px]"
        style={{ borderWidth: 2 }}
        onClick={() => {
          if (window.confirm('Delete this item?')) onDelete();
        }}
        aria-label="Delete"
      >
        ✕
      </button>
    </div>
  );
}

function move<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'category';

/* ---------- main portal ---------- */
export function AdminPortal() {
  const [token, setToken] = useState<string>(() => localStorage.getItem(TOKEN_KEY) ?? '');
  const [tokenInput, setTokenInput] = useState('');
  const [draft, setDraft] = useState<ContentData | null>(null);
  const [sha, setSha] = useState('');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const headers = useCallback(
    (t: string) => ({
      Authorization: `Bearer ${t}`,
      Accept: 'application/vnd.github+json',
    }),
    [],
  );

  const load = useCallback(
    async (t: string) => {
      setBusy(true);
      setMessage(null);
      try {
        const repoRes = await fetch(API, { headers: headers(t) });
        if (!repoRes.ok) throw new Error('token');
        const repo = (await repoRes.json()) as { permissions?: { push?: boolean } };
        if (!repo.permissions?.push) throw new Error('token');

        const fileRes = await fetch(`${API}/contents/public/content.json`, {
          headers: headers(t),
        });
        if (!fileRes.ok) throw new Error('load');
        const file = (await fileRes.json()) as { sha: string; content: string };
        const parsed: unknown = JSON.parse(b64decodeUtf8(file.content));
        if (!isContentData(parsed)) throw new Error('shape');
        setDraft(parsed);
        setSha(file.sha);
        setDirty(false);
      } catch (e) {
        const kind = e instanceof Error ? e.message : '';
        if (kind === 'token') {
          localStorage.removeItem(TOKEN_KEY);
          setToken('');
          setMessage({
            kind: 'err',
            text: 'That token was rejected. It needs Contents read+write access to the Sachi-Portfolio repo.',
          });
        } else {
          setMessage({ kind: 'err', text: 'Could not load the current content. Try again.' });
        }
      } finally {
        setBusy(false);
      }
    },
    [headers],
  );

  useEffect(() => {
    if (token) void load(token);
  }, [token, load]);

  const connect = () => {
    const t = tokenInput.trim();
    if (!t) return;
    localStorage.setItem(TOKEN_KEY, t);
    setToken(t);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setDraft(null);
    setMessage(null);
  };

  const update = (fn: (d: ContentData) => ContentData) => {
    setDraft((d) => (d ? fn(structuredClone(d)) : d));
    setDirty(true);
    setMessage(null);
  };

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    setMessage(null);
    try {
      const clean: ContentData = structuredClone(draft);
      clean.projects = clean.projects.map((p) => {
        const next = { ...p };
        if (!next.github?.trim()) delete next.github;
        if (!next.demo?.trim()) delete next.demo;
        if (!next.locked) delete next.locked;
        return next;
      });
      const body = JSON.stringify(clean, null, 2) + '\n';
      const res = await fetch(`${API}/contents/public/content.json`, {
        method: 'PUT',
        headers: { ...headers(token), 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Update portfolio content via admin portal',
          content: b64encodeUtf8(body),
          sha,
        }),
      });
      if (res.status === 409) {
        setMessage({
          kind: 'err',
          text: 'The content changed somewhere else since you opened this page. Reload the page and re-apply your edits.',
        });
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const out = (await res.json()) as { content?: { sha?: string } };
      if (out.content?.sha) setSha(out.content.sha);
      setDirty(false);
      setMessage({
        kind: 'ok',
        text: 'Saved! The live site picks this up in about a minute.',
      });
    } catch {
      setMessage({ kind: 'err', text: 'Save failed. Check your connection and try again.' });
    } finally {
      setBusy(false);
    }
  };

  /* ---------- login ---------- */
  if (!token || !draft) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-deep p-4">
        <div className="w-full max-w-lg">
          <h1 className="mb-6 text-center font-pixel text-lg text-pxyellow [text-shadow:3px_3px_0_#111]">
            ADMIN PORTAL
          </h1>
          <DialogWindow title="LOGIN">
            <div className="flex flex-col gap-4">
              <p className="text-pxink" style={{ fontSize: 21, lineHeight: 1.3 }}>
                Paste your GitHub token to edit the portfolio. It needs{' '}
                <strong>Contents: read and write</strong> on the{' '}
                <strong>Sachi-Portfolio</strong> repo only. The token stays in this
                browser — treat it like a password.
              </p>
              <Field label="GITHUB TOKEN">
                <input
                  type="password"
                  className={inputCls}
                  style={inputStyle}
                  value={tokenInput}
                  placeholder="github_pat_…"
                  onChange={(e) => setTokenInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') connect();
                  }}
                />
              </Field>
              {message && (
                <p
                  className={message.kind === 'err' ? 'text-red-700' : 'text-green-700'}
                  style={{ fontSize: 20 }}
                  role="alert"
                >
                  {message.text}
                </p>
              )}
              <PixelButton variant="green" onClick={connect} disabled={busy || !tokenInput.trim()}>
                {busy ? 'CONNECTING…' : 'CONNECT'}
              </PixelButton>
              <a
                href="#"
                className="text-center font-pixel text-[10px] text-pxink/70 underline-offset-4 hover:underline"
              >
                ← BACK TO SITE
              </a>
            </div>
          </DialogWindow>
        </div>
      </main>
    );
  }

  const d = draft;

  return (
    <main className="min-h-dvh bg-deep px-3 pb-32 pt-8 md:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-pixel text-base text-pxyellow [text-shadow:3px_3px_0_#111] md:text-lg">
            ADMIN PORTAL
          </h1>
          <div className="flex gap-2">
            <a href="#" className="px-btn btn-grey px-3 py-2 text-[10px]">
              VIEW SITE
            </a>
            <button type="button" onClick={logout} className="px-btn btn-pink px-3 py-2 text-[10px]">
              LOG OUT
            </button>
          </div>
        </header>

        {/* profile */}
        <Section title="PROFILE">
          <Field label="NAME">
            <Text value={d.profile.name} onChange={(v) => update((x) => ((x.profile.name = v), x))} />
          </Field>
          <Field label="TAGLINE (TITLE SCREEN)">
            <Text value={d.profile.tagline} onChange={(v) => update((x) => ((x.profile.tagline = v), x))} />
          </Field>
          <Field label="LOCATION">
            <Text value={d.profile.location} onChange={(v) => update((x) => ((x.profile.location = v), x))} />
          </Field>
          <Field label="EDUCATION">
            <Text value={d.profile.education} onChange={(v) => update((x) => ((x.profile.education = v), x))} />
          </Field>
          <Field label="LOOKING FOR">
            <Text value={d.profile.lookingFor} onChange={(v) => update((x) => ((x.profile.lookingFor = v), x))} />
          </Field>
          <Field label="ABOUT (SPEECH BUBBLE)">
            <Area rows={5} value={d.profile.about} onChange={(v) => update((x) => ((x.profile.about = v), x))} />
          </Field>
        </Section>

        {/* contact */}
        <Section title="CONTACT">
          <Field label="EMAIL">
            <Text value={d.contact.email} onChange={(v) => update((x) => ((x.contact.email = v), x))} />
          </Field>
          <Field label="LINKEDIN URL">
            <Text value={d.contact.linkedinUrl} onChange={(v) => update((x) => ((x.contact.linkedinUrl = v), x))} />
          </Field>
          <Field label="GITHUB USERNAME">
            <Text value={d.contact.githubUsername} onChange={(v) => update((x) => ((x.contact.githubUsername = v), x))} />
          </Field>
        </Section>

        {/* projects */}
        <Section title="PROJECTS (LEVELS)">
          {d.projects.map((p, i) => (
            <div key={i} className="border-2 border-pxink bg-white/60 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bg-pxink px-2 py-1 font-pixel text-[10px] text-pxyellow">
                  LEVEL {i + 1}
                </span>
                <RowButtons
                  first={i === 0}
                  last={i === d.projects.length - 1}
                  onUp={() => update((x) => ((x.projects = move(x.projects, i, -1)), x))}
                  onDown={() => update((x) => ((x.projects = move(x.projects, i, 1)), x))}
                  onDelete={() => update((x) => (x.projects.splice(i, 1), x))}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Field label="TITLE">
                  <Text value={p.title} onChange={(v) => update((x) => ((x.projects[i].title = v), x))} />
                </Field>
                <Field label="TECH (ONE PER LINE)">
                  <Area rows={3} value={lines(p.tech)} onChange={(v) => update((x) => ((x.projects[i].tech = unlines(v)), x))} />
                </Field>
                <Field label="BULLETS (ONE PER LINE)">
                  <Area rows={4} value={lines(p.bullets)} onChange={(v) => update((x) => ((x.projects[i].bullets = unlines(v)), x))} />
                </Field>
                <Field label="GITHUB URL (EMPTY = NO BUTTON)">
                  <Text value={p.github ?? ''} onChange={(v) => update((x) => ((x.projects[i].github = v), x))} />
                </Field>
                <Field label="LIVE DEMO URL (EMPTY = NO BUTTON)">
                  <Text value={p.demo ?? ''} onChange={(v) => update((x) => ((x.projects[i].demo = v), x))} />
                </Field>
                <label className="flex items-center gap-2 text-pxink" style={{ fontSize: 20 }}>
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[#FF4FA3]"
                    checked={!!p.locked}
                    onChange={(e) => update((x) => ((x.projects[i].locked = e.target.checked), x))}
                  />
                  Locked level (padlock card)
                </label>
              </div>
            </div>
          ))}
          <PixelButton
            variant="blue"
            onClick={() =>
              update((x) => (
                x.projects.push({ title: 'New Project', tech: [], bullets: [''] }),
                x
              ))
            }
          >
            + ADD PROJECT
          </PixelButton>
        </Section>

        {/* skills */}
        <Section title="SKILLS (CHARACTERS)">
          {d.skillCategories.map((c, i) => (
            <div key={i} className="border-2 border-pxink bg-white/60 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bg-pxink px-2 py-1 font-pixel text-[10px] text-pxyellow">
                  {c.name || 'CATEGORY'}
                </span>
                <RowButtons
                  first={i === 0}
                  last={i === d.skillCategories.length - 1}
                  onUp={() => update((x) => ((x.skillCategories = move(x.skillCategories, i, -1)), x))}
                  onDown={() => update((x) => ((x.skillCategories = move(x.skillCategories, i, 1)), x))}
                  onDelete={() => update((x) => (x.skillCategories.splice(i, 1), x))}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Field label="CATEGORY NAME">
                  <Text
                    value={c.name}
                    onChange={(v) =>
                      update((x) => {
                        x.skillCategories[i].name = v;
                        x.skillCategories[i].id = slug(v);
                        return x;
                      })
                    }
                  />
                </Field>
                <Field label="CHARACTER">
                  <select
                    className={inputCls}
                    style={inputStyle}
                    value={c.character}
                    onChange={(e) =>
                      update(
                        (x) => (
                          (x.skillCategories[i].character = e.target
                            .value as typeof c.character),
                          x
                        ),
                      )
                    }
                  >
                    <option value="wizard">Wizard</option>
                    <option value="artist">Artist</option>
                    <option value="engineer">Engineer</option>
                    <option value="librarian">Librarian</option>
                    <option value="robot">Robot</option>
                  </select>
                </Field>
                <Field label="BLURB">
                  <Text value={c.blurb} onChange={(v) => update((x) => ((x.skillCategories[i].blurb = v), x))} />
                </Field>
                <Field label="SKILLS (ONE PER LINE)">
                  <Area rows={4} value={lines(c.skills)} onChange={(v) => update((x) => ((x.skillCategories[i].skills = unlines(v)), x))} />
                </Field>
              </div>
            </div>
          ))}
          <PixelButton
            variant="blue"
            onClick={() =>
              update((x) => (
                x.skillCategories.push({
                  id: 'new-category',
                  name: 'NEW CATEGORY',
                  character: 'robot',
                  blurb: '',
                  skills: [],
                }),
                x
              ))
            }
          >
            + ADD CATEGORY
          </PixelButton>
        </Section>

        {/* rules */}
        <Section title="RULES (HOW I WORK)">
          <Field label="ONE RULE PER LINE">
            <Area rows={4} value={lines(d.rules)} onChange={(v) => update((x) => ((x.rules = unlines(v)), x))} />
          </Field>
        </Section>

        {/* achievements */}
        <Section title="ACHIEVEMENTS">
          {d.achievements.map((a, i) => (
            <div key={i} className="border-2 border-pxink bg-white/60 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bg-pxink px-2 py-1 font-pixel text-[10px] text-pxyellow">
                  {a.title || 'ACHIEVEMENT'}
                </span>
                <RowButtons
                  first={i === 0}
                  last={i === d.achievements.length - 1}
                  onUp={() => update((x) => ((x.achievements = move(x.achievements, i, -1)), x))}
                  onDown={() => update((x) => ((x.achievements = move(x.achievements, i, 1)), x))}
                  onDelete={() => update((x) => (x.achievements.splice(i, 1), x))}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Field label="TITLE">
                  <Text value={a.title} onChange={(v) => update((x) => ((x.achievements[i].title = v), x))} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="ORGANISER">
                    <Text value={a.org} onChange={(v) => update((x) => ((x.achievements[i].org = v), x))} />
                  </Field>
                  <Field label="YEAR">
                    <Text value={a.year} onChange={(v) => update((x) => ((x.achievements[i].year = v), x))} />
                  </Field>
                </div>
                <Field label="ICON">
                  <select
                    className={inputCls}
                    style={inputStyle}
                    value={a.icon}
                    onChange={(e) =>
                      update((x) => ((x.achievements[i].icon = e.target.value as typeof a.icon), x))
                    }
                  >
                    <option value="trophy">Trophy</option>
                    <option value="medal">Medal</option>
                    <option value="mushroom">Mushroom</option>
                  </select>
                </Field>
                <Field label="TEXT">
                  <Area rows={3} value={a.text} onChange={(v) => update((x) => ((x.achievements[i].text = v), x))} />
                </Field>
              </div>
            </div>
          ))}
          <PixelButton
            variant="blue"
            onClick={() =>
              update((x) => (
                x.achievements.push({ title: 'New Achievement', org: '', year: '', text: '', icon: 'trophy' }),
                x
              ))
            }
          >
            + ADD ACHIEVEMENT
          </PixelButton>
        </Section>

        {/* certifications */}
        <Section title="CERTIFICATIONS">
          {d.certifications.map((c, i) => (
            <div key={i} className="border-2 border-pxink bg-white/60 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bg-pxink px-2 py-1 font-pixel text-[10px] text-pxyellow">
                  {c.title || 'CERTIFICATION'}
                </span>
                <RowButtons
                  first={i === 0}
                  last={i === d.certifications.length - 1}
                  onUp={() => update((x) => ((x.certifications = move(x.certifications, i, -1)), x))}
                  onDown={() => update((x) => ((x.certifications = move(x.certifications, i, 1)), x))}
                  onDelete={() => update((x) => (x.certifications.splice(i, 1), x))}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Field label="TITLE">
                  <Text value={c.title} onChange={(v) => update((x) => ((x.certifications[i].title = v), x))} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="ISSUER">
                    <Text value={c.org} onChange={(v) => update((x) => ((x.certifications[i].org = v), x))} />
                  </Field>
                  <Field label="YEAR">
                    <Text value={c.year} onChange={(v) => update((x) => ((x.certifications[i].year = v), x))} />
                  </Field>
                </div>
              </div>
            </div>
          ))}
          <PixelButton
            variant="blue"
            onClick={() =>
              update((x) => (x.certifications.push({ title: 'New Certification', org: '', year: '' }), x))
            }
          >
            + ADD CERTIFICATION
          </PixelButton>
        </Section>

        {/* journey */}
        <Section title="QUEST LOG (JOURNEY)">
          {d.journey.map((j, i) => (
            <div key={i} className="border-2 border-pxink bg-white/60 p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bg-pxink px-2 py-1 font-pixel text-[10px] text-pxyellow">
                  {j.year || 'YEAR'}
                </span>
                <RowButtons
                  first={i === 0}
                  last={i === d.journey.length - 1}
                  onUp={() => update((x) => ((x.journey = move(x.journey, i, -1)), x))}
                  onDown={() => update((x) => ((x.journey = move(x.journey, i, 1)), x))}
                  onDelete={() => update((x) => (x.journey.splice(i, 1), x))}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Field label="YEAR">
                  <Text value={j.year} onChange={(v) => update((x) => ((x.journey[i].year = v), x))} />
                </Field>
                <Field label="TEXT">
                  <Area rows={3} value={j.text} onChange={(v) => update((x) => ((x.journey[i].text = v), x))} />
                </Field>
              </div>
            </div>
          ))}
          <PixelButton
            variant="blue"
            onClick={() => update((x) => (x.journey.push({ year: '', text: '' }), x))}
          >
            + ADD ENTRY
          </PixelButton>
        </Section>
      </div>

      {/* sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-pxink bg-panel px-3 py-3 md:px-6">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-3">
          <PixelButton variant="green" onClick={save} disabled={busy || !dirty}>
            {busy ? 'SAVING…' : dirty ? 'SAVE CHANGES' : 'SAVED ✓'}
          </PixelButton>
          {message && (
            <p
              className={message.kind === 'err' ? 'text-pxpink' : 'text-pxyellow'}
              style={{ fontSize: 20 }}
              role="alert"
            >
              {message.text}
            </p>
          )}
          {dirty && !message && (
            <p className="text-white/80" style={{ fontSize: 20 }}>
              Unsaved changes
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
