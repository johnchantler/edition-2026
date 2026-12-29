import removeMarkdown from "remove-markdown";

// rendered styles for rendered content
export const renderedStyles = {
  p: "font-content text-primary text-sm",
  h2: "text-secondary lowercase text-lg pt-4",
  h3: "text-secondary lowercase text-lg pt-4",
  ol: "list-decimal pl-8 font-content text-primary text-sm",
  ul: "list-disc pl-4 font-content text-primary text-sm",
  a: "underline underline-offset-4 text-primary",
  blockquote:
    "font-content text-[1.75rem] leading-snug my-2 [&_p]:text-[1.75rem]",
};

export const getExcerpt = (content?: string | null) => {
  if (!content) {
    return "";
  }

  const text = removeMarkdown(content);

  if (text.length > 300) {
    return `${text.slice(0, 300)}...`;
  }

  return text;
};
