import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  prefix?: React.ReactNode;
}

type Segment =
  | { type: 'block-math'; value: string }
  | { type: 'inline-math'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'code'; value: string }
  | { type: 'text'; value: string };

function renderKatex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
}

function parseInlineSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  // Matches inline math $...$, bold **...**, italic *...*, or inline code `...`
  const tokenRegex = /(\$(?!\$)(?:\\\$|[^$])+\$|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({ type: 'inline-math', value: token.slice(1, -1) });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({ type: 'bold', value: token.slice(2, -2) });
    } else if (token.startsWith('*') && token.endsWith('*')) {
      segments.push({ type: 'italic', value: token.slice(1, -1) });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      segments.push({ type: 'code', value: token.slice(1, -1) });
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

function renderInlineNodes(text: string, keyPrefix: string): React.ReactNode[] {
  const segments = parseInlineSegments(text);
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (seg.type === 'inline-math') {
      return (
        <span
          key={key}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: renderKatex(seg.value, false) }}
        />
      );
    }
    if (seg.type === 'bold') {
      return (
        <strong key={key} className="font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
          {renderInlineNodes(seg.value, `${key}-b`)}
        </strong>
      );
    }
    if (seg.type === 'italic') {
      return (
        <em key={key} className="italic">
          {renderInlineNodes(seg.value, `${key}-i`)}
        </em>
      );
    }
    if (seg.type === 'code') {
      return (
        <code
          key={key}
          className="font-mono text-[0.9em] px-1 py-0.5 bg-neutral-100 dark:bg-neutral-900 text-[#0A0A0A] dark:text-[#F5F5F5]"
        >
          {seg.value}
        </code>
      );
    }
    return <React.Fragment key={key}>{seg.value}</React.Fragment>;
  });
}

export const InlineMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  return <span className={className}>{renderInlineNodes(text, 'inline')}</span>;
};

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  prefix,
}) => {
  // Split first by display math blocks $$...$$
  const blockParts = text.split(/(\$\$[\s\S]+?\$\$)/g);
  let prefixRendered = false;

  return (
    <div className={`space-y-3 ${className}`}>
      {blockParts.map((part, partIdx) => {
        if (!part) return null;

        if (part.startsWith('$$') && part.endsWith('$$')) {
          const tex = part.slice(2, -2).trim();
          return (
            <div
              key={`block-${partIdx}`}
              className="overflow-x-auto overflow-y-hidden no-scrollbar py-2 text-center text-[#0A0A0A] dark:text-[#FAFAFA]"
              dangerouslySetInnerHTML={{ __html: renderKatex(tex, true) }}
            />
          );
        }

        const paragraphs = part.split('\n');
        return (
          <React.Fragment key={`para-group-${partIdx}`}>
            {paragraphs.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return null;

              const shouldAttachPrefix = Boolean(prefix) && !prefixRendered;
              if (shouldAttachPrefix) {
                prefixRendered = true;
              }

              if (trimmed.startsWith('- ')) {
                return (
                  <div
                    key={`line-${partIdx}-${lineIdx}`}
                    className="flex items-baseline gap-3 pl-2 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="text-neutral-400 dark:text-neutral-600 select-none text-xs"
                    >
                      —
                    </span>
                    <span className="flex-1">
                      {shouldAttachPrefix ? prefix : null}
                      {renderInlineNodes(trimmed.slice(2), `li-${partIdx}-${lineIdx}`)}
                    </span>
                  </div>
                );
              }

              return (
                <p key={`line-${partIdx}-${lineIdx}`} className="leading-[1.75]">
                  {shouldAttachPrefix ? prefix : null}
                  {renderInlineNodes(trimmed, `p-${partIdx}-${lineIdx}`)}
                </p>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
};
