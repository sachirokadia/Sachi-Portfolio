import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  CONTENT_URL,
  fallbackContent,
  isContentData,
  type ContentData,
  type Project,
} from './content';

/** Content with project level numbers derived from list order. */
export type ResolvedContent = Omit<ContentData, 'projects'> & { projects: Project[] };

function resolve(data: ContentData): ResolvedContent {
  return {
    ...data,
    projects: data.projects.map((p, i) => ({ ...p, level: i + 1 })),
  };
}

const ContentContext = createContext<ResolvedContent>(resolve(fallbackContent));

/**
 * Serves the bundled content immediately, then swaps in the editable copy
 * from GitHub (public/content.json, managed via the admin portal) once it
 * loads. Any failure keeps the bundled copy — the site never breaks.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ResolvedContent>(() => resolve(fallbackContent));

  useEffect(() => {
    let cancelled = false;
    fetch(CONTENT_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: unknown) => {
        if (!cancelled && isContentData(data)) setContent(resolve(data));
      })
      .catch(() => {
        /* keep bundled fallback */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent(): ResolvedContent {
  return useContext(ContentContext);
}
