import React from 'react';

interface ArticleMarkdownProps {
  content: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-[#242321]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyIdx++} className="italic text-[#702D36]">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export const ArticleMarkdown: React.FC<ArticleMarkdownProps> = ({ content }) => {
  const blocks = content.split(/\n{2,}/).filter((b) => b.trim().length > 0);

  return (
    <div className="space-y-5 text-[#242321]/90 leading-relaxed text-base md:text-[17px] font-light">
      {blocks.map((block, index) => {
        const trimmed = block.trim();

        // Image syntax: ![alt](url)
        const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (imgMatch) {
          return (
            <figure key={index} className="my-6">
              <img
                src={imgMatch[2]}
                alt={imgMatch[1] || 'Article illustration'}
                className="w-full max-h-[460px] object-cover rounded-2xl border border-[#242321]/10 shadow-md"
              />
              {imgMatch[1] && (
                <figcaption className="text-xs font-mono text-[#85817A] text-center mt-2">
                  {imgMatch[1]}
                </figcaption>
              )}
            </figure>
          );
        }

        // H2 / H3 headings
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={index} className="font-serif text-xl md:text-2xl font-bold text-[#242321] pt-3">
              {renderInlineFormatting(trimmed.slice(4))}
            </h4>
          );
        }

        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={index} className="font-serif text-2xl md:text-3xl font-bold text-[#242321] pt-4">
              {renderInlineFormatting(trimmed.slice(3))}
            </h3>
          );
        }

        // Blockquote
        if (trimmed.startsWith('> ')) {
          const quoteText = trimmed
            .split('\n')
            .map((line) => line.replace(/^>\s?/, ''))
            .join(' ');
          return (
            <blockquote
              key={index}
              className="border-l-2 border-[#702D36] pl-5 py-2 my-6 font-serif italic text-xl text-[#702D36] bg-[#F2EFE8]/60 rounded-r-xl pr-4"
            >
              {renderInlineFormatting(quoteText)}
            </blockquote>
          );
        }

        // Bullet list
        const lines = trimmed.split('\n');
        if (lines.every((l) => l.trim().startsWith('- ') || l.trim().startsWith('* '))) {
          return (
            <ul key={index} className="list-disc pl-6 space-y-2">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineFormatting(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        // Standard paragraph
        return <p key={index}>{renderInlineFormatting(trimmed.replace(/\n/g, ' '))}</p>;
      })}
    </div>
  );
};
