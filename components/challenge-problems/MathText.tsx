import katex from "katex";
import styles from "./ChallengeProblems.module.css";

// Render math on the server; no external request or client-side script is needed.
// Editors can write $x^2$ inline or $$\frac{a}{b}$$ on its own line.
export default function MathText({ text }: { text: string }) {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!part.startsWith("$") || !part.endsWith("$") || part.length < 3) return part;
        const display = part.startsWith("$$") && part.endsWith("$$");
        const delimiter = display ? 2 : 1;
        const expression = part.slice(delimiter, -delimiter);
        return (
          <span
            key={i}
            className={display ? styles.displayMath : undefined}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(expression, {
                displayMode: display,
                throwOnError: false,
                trust: false,
                output: "htmlAndMathml",
              }),
            }}
          />
        );
      })}
    </>
  );
}
