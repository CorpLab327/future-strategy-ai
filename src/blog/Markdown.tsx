import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Children, ReactNode, isValidElement } from "react";

const textOf = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(textOf).join("") : isValidElement(n) ? textOf((n.props as { children?: ReactNode }).children) : "";
export const headingId = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");

export const extractToc = (md: string) =>
  md.split("\n").filter((l) => /^#{2,3}\s/.test(l)).map((l) => {
    const level = l.startsWith("###") ? 3 : 2;
    const text = l.replace(/^#+\s/, "").replace(/[*_`]/g, "").trim();
    return { level, text, id: headingId(text) };
  });

const H = (Tag: "h2" | "h3") => ({ children }: { children?: ReactNode }) => <Tag id={headingId(textOf(Children.toArray(children)))} className="scroll-mt-24">{children}</Tag>;

const Markdown = ({ content }: { content: string }) => (
  <div className="prose-blog">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
      h2: H("h2"), h3: H("h3"),
      table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
      img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />,
      a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{children}</a>,
    }}>{content}</ReactMarkdown>
  </div>
);
export default Markdown;
