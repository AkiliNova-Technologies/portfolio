import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

// Renders the Lexical JSON produced by the BlogPosts.content field.
// The default converters handle headings, paragraphs, lists, links, quotes,
// and code blocks out of the box — no custom serializer needed for now.
// Styling comes from @tailwindcss/typography's `prose` classes; tweak the
// `prose-*` modifiers below to match your brand (headings, links, code, etc).
export function BlogContent({ content }: { content: unknown }) {
  return (
    <div
      className="
        prose prose-lg max-w-none
        prose-headings:font-extrabold prose-headings:tracking-tight
        prose-p:text-content-secondary prose-p:leading-[1.85]
        prose-a:text-brand-orange prose-a:no-underline hover:prose-a:underline
        prose-strong:text-content-primary
        prose-code:text-brand-orange prose-code:bg-brand-orange-tint prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-surface-dark prose-pre:rounded-xl
        prose-blockquote:border-brand-orange prose-blockquote:text-content-secondary
        prose-li:text-content-secondary
      "
    >
      <RichText data={content as SerializedEditorState} />
    </div>
  );
}
