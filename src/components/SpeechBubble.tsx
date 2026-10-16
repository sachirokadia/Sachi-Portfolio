import { useReducedMotion } from 'motion/react';
import { useTypewriter } from '../hooks';

interface SpeechBubbleProps {
  text: string;
  /** type the text out letter by letter */
  typewriter?: boolean;
  /** begin typing (wire to an in-view trigger) */
  started?: boolean;
  speed?: number;
  tail?: 'left' | 'right' | 'none';
  className?: string;
}

/**
 * White speech bubble with a thick black pixel border and a stepped tail.
 * Text is dark-on-white for WCAG AA contrast.
 */
export function SpeechBubble({
  text,
  typewriter = false,
  started = true,
  speed = 16,
  tail = 'left',
  className = '',
}: SpeechBubbleProps) {
  const reduce = useReducedMotion();
  const typed = useTypewriter(text, started, speed);
  const showTyping = typewriter && !reduce;
  const shown = showTyping ? typed : text;
  const done = !showTyping || typed.length >= text.length;

  return (
    <div className={`relative inline-block max-w-full ${className}`}>
      <div className="px-bubble px-notch">
        <div className="px-bubble-inner px-notch px-5 py-4 text-left">
          <p className="text-pxink" style={{ fontSize: 22, lineHeight: 1.4 }}>
            {shown}
            {!done && (
              <span
                className="px-blink ml-1 inline-block h-5 w-3 bg-pxink align-middle"
                aria-hidden="true"
              />
            )}
          </p>
        </div>
      </div>
      {tail !== 'none' && (
        <svg
          width="28"
          height="20"
          viewBox="0 0 28 20"
          shapeRendering="crispEdges"
          aria-hidden="true"
          focusable="false"
          className={`absolute -bottom-[18px] ${
            tail === 'left' ? 'left-10' : 'right-10'
          } ${tail === 'right' ? 'scale-x-[-1]' : ''}`}
        >
          <rect x="0" y="0" width="28" height="4" fill="#111" />
          <rect x="4" y="4" width="24" height="4" fill="#111" />
          <rect x="8" y="8" width="20" height="4" fill="#111" />
          <rect x="12" y="12" width="16" height="4" fill="#111" />
          <rect x="16" y="16" width="8" height="4" fill="#111" />
          <rect x="4" y="0" width="20" height="4" fill="#fff" />
          <rect x="8" y="4" width="16" height="4" fill="#fff" />
          <rect x="12" y="8" width="12" height="4" fill="#fff" />
          <rect x="16" y="12" width="8" height="4" fill="#fff" />
        </svg>
      )}
    </div>
  );
}
