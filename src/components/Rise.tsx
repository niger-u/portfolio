import React from 'react';
import { useSeen } from '../hooks';

interface RiseProps {
  text: string;
  className?: string;
}

/** Display text whose letters grow up from the baseline when it scrolls into view. */
export const Rise: React.FC<RiseProps> = ({ text, className = '' }) => {
  const [ref, seen] = useSeen<HTMLSpanElement>();

  return (
    <span ref={ref} className={`rise ${seen ? 'is-ready' : ''} ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((char, i) => (
          <span key={i} className="rise-letter" style={{ '--i': i } as React.CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </span>
  );
};
