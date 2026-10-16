import { useEffect, useRef } from 'react';
import { DialogWindow } from './DialogWindow';
import { PixelButton, type ButtonVariant } from './PixelButton';

const ITEMS: { label: string; id: string; variant: ButtonVariant }[] = [
  { label: 'ABOUT', id: 'about', variant: 'pink' },
  { label: 'SKILLS', id: 'skills', variant: 'orange' },
  { label: 'PROJECTS', id: 'projects', variant: 'green' },
  { label: 'ACHIEVEMENTS', id: 'achievements', variant: 'blue' },
  { label: 'CONTACT', id: 'contact', variant: 'grey' },
];

/** The MAIN MENU dialog: a section list that jumps to any game screen. */
export function SectionMenu({
  open,
  onClose,
  goTo,
}: {
  open: boolean;
  onClose: () => void;
  goTo: (id: string) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    boxRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div ref={boxRef} onClick={(e) => e.stopPropagation()}>
        <DialogWindow title="MAIN MENU" onClose={onClose} className="w-[320px] md:w-[400px]">
          <p className="mb-4 text-center" style={{ fontSize: 22 }}>
            Select a stage:
          </p>
          <div className="flex flex-col gap-3">
            {ITEMS.map((item) => (
              <PixelButton
                key={item.id}
                variant={item.variant}
                className="w-full"
                onClick={() => {
                  onClose();
                  goTo(item.id);
                }}
              >
                {item.label}
              </PixelButton>
            ))}
          </div>
        </DialogWindow>
      </div>
    </div>
  );
}
