import { useEffect, useState } from "react";
import { profile } from "../data/resumeData";
import "./EditorPanel.css";

const lines = [
  { indent: 0, text: '{' },
  { indent: 1, text: `"name": "${profile.name}",` },
  { indent: 1, text: `"role": "${profile.title}",` },
  { indent: 1, text: `"location": "${profile.location}",` },
  { indent: 1, text: `"stack": ["React", "Spring Boot", "MySQL"],` },
  { indent: 1, text: `"status": "open_to_work",` },
  { indent: 1, text: `"problemsSolved": 300` },
  { indent: 0, text: '}' },
];

const FULL_TEXT = lines.map((l) => "  ".repeat(l.indent) + l.text).join("\n");

export default function EditorPanel() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    let timeoutId;

    const tick = () => {
      i += 1;
      setTyped(FULL_TEXT.slice(0, i));
      if (i < FULL_TEXT.length) {
        const char = FULL_TEXT[i - 1];
        const delay = char === "\n" ? 120 : 16 + Math.random() * 22;
        timeoutId = setTimeout(tick, delay);
      }
    };

    timeoutId = setTimeout(tick, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  const typedLines = typed.split("\n");

  return (
    <div className="editor" role="img" aria-label="Code editor displaying a JSON summary of Vishwas Gour's profile">
      <div className="editor__titlebar">
        <div className="editor__dots">
          <span className="editor__dot editor__dot--red" />
          <span className="editor__dot editor__dot--yellow" />
          <span className="editor__dot editor__dot--green" />
        </div>
        <span className="editor__filename">profile.json</span>
      </div>

      <div className="editor__body">
        <div className="editor__gutter">
          {lines.map((_, idx) => (
            <span key={idx}>{idx + 1}</span>
          ))}
        </div>
        <pre className="editor__code">
          <code>
            {typedLines.map((line, idx) => (
              <span className="editor__line" key={idx}>
                {renderTokens(line)}
                {idx === typedLines.length - 1 && (
                  <span className="editor__caret" aria-hidden="true" />
                )}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <div className="editor__statusbar">
        <span className="editor__status-item">
          <span className="editor__status-dot" /> connected
        </span>
        <span className="editor__status-item">UTF-8</span>
        <span className="editor__status-item">JSON</span>
      </div>
    </div>
  );
}

function renderTokens(line) {
  // very small, purely presentational "syntax highlight" for the JSON-like text
  const match = line.match(/^(\s*)("(?:[^"\\]|\\.)*")(:?)(\s*)(.*)$/);
  if (!match) return <span className="tok-punct">{line}</span>;
  const [, indent, key, colon, space, rest] = match;
  const restMatch = rest.match(/^("(?:[^"\\]|\\.)*"|\[[^\]]*\]|\d+|[{}])?(,?)$/);
  return (
    <>
      {indent}
      <span className="tok-key">{key}</span>
      <span className="tok-punct">{colon}</span>
      {space}
      {restMatch ? (
        <>
          <span className="tok-val">{restMatch[1]}</span>
          <span className="tok-punct">{restMatch[2]}</span>
        </>
      ) : (
        <span className="tok-punct">{rest}</span>
      )}
    </>
  );
}
