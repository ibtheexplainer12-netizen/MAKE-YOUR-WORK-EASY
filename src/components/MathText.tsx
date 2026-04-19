/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

interface MathTextProps {
  text: string;
}

/**
 * A component that renders a string containing LaTeX math in $...$ or $$...$$
 */
export const MathText: React.FC<MathTextProps> = ({ text }) => {
  if (!text) return null;

  // This regex matches $...$ and $$...$$
  // It captures the content inside.
  // We use split with a capturing group to keep the delimiters for processing.
  const parts = text.split(/(\$\$.*?\$\$|\$.*?\$)/gs);

  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const content = part.slice(2, -2);
          return <BlockMath key={i} math={content} />;
        } else if (part.startsWith('$') && part.endsWith('$')) {
          const content = part.slice(1, -1);
          return <InlineMath key={i} math={content} />;
        } else {
          return <span key={i}>{part}</span>;
        }
      })}
    </span>
  );
};
