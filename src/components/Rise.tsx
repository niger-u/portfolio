import React from 'react';
import { useSeen } from '../hooks';

interface RiseProps {
  text: string;
  className?: string;
  /** Extra copies of the text stacked on top, for figures that arrive in pieces. */
  layers?: number;
}

/** Display text whose letters grow up from the baseline when it scrolls into view. */
export const Rise: React.FC<RiseProps> = ({ text, className = '', layers = 0 }) => {
  const [ref, seen] = useSeen<HTMLSpanElement>();

  return (
    <span ref={ref} className={`rise ${seen ? 'is-ready' : ''} ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="rise-base" aria-hidden="true">
        {[...text].map((char, i) => (
          <span key={i} className="rise-letter" style={{ '--i': i } as React.CSSProperties}>
            {char}
          </span>
        ))}
      </span>
      {Array.from({ length: layers }, (_, i) => (
        <span
          key={i}
          className="rise-layer"
          aria-hidden="true"
          style={{ '--i': i } as React.CSSProperties}
        >
          {text}
        </span>
      ))}
    </span>
  );
};
