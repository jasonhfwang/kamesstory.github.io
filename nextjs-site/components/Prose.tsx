import ReactMarkdown from "react-markdown";
import remarkSmartypants from "remark-smartypants";

export default function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkSmartypants]} // curly quotes and apostrophes
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
