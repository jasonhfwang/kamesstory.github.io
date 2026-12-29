import ReactMarkdown from "react-markdown";

export default function Prose({ children }: { children: string }) {
  return (
    <div className="prose-water">
      <ReactMarkdown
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
