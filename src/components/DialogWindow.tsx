import type { ReactNode } from 'react';

interface DialogWindowProps {
  title: string;
  onClose?: () => void;
  children: ReactNode;
  className?: string;
}

/** Retro OS dialog: grey window, blue title bar, pixel borders. */
export function DialogWindow({ title, onClose, children, className = '' }: DialogWindowProps) {
  return (
    <div
      className={`px-window ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="px-titlebar flex items-center justify-between gap-4 px-3 py-2">
        <span className="truncate text-[11px] md:text-xs">{title}</span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="px-btn btn-grey shrink-0 px-2 py-1 text-[10px]"
            style={{ borderWidth: 2 }}
          >
            ✕
          </button>
        )}
      </div>
      <div className="p-4 text-pxink md:p-6">{children}</div>
    </div>
  );
}
