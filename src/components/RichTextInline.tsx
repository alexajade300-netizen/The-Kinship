import React from "react";

interface RichTextInlineProps {
  text: string;
}

/**
 * Safely renders **bold** and *italic* spans inside course outcome copy
 * without raw markdown punctuation or HTML injection.
 */
export function RichTextInline({ text }: RichTextInlineProps) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (token.startsWith("**") && token.endsWith("**")) {
          return (
            <strong key={idx} className="font-semibold text-[#251C1E]">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith("*") && token.endsWith("*")) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </>
  );
}
