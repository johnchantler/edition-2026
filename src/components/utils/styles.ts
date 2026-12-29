import removeMarkdown from "remove-markdown";

// rendered styles for rendered content
export const renderedStyles = {
  p: "font-content text-primary even:pl-2 last:pl-0 first:indent-0 indent-2 last:indent-2 text-sm",
  h2: "text-secondary lowercase text-lg pt-4",
  h3: "text-secondary lowercase text-lg pt-4",
  ol: "list-decimal pl-8 font-content text-primary text-sm [&_p]:indent-0 [&_p]:pl-0",
  ul: "list-disc pl-4 font-content text-primary text-sm [&_p]:indent-0 [&_p]:pl-0",
  a: "underline underline-offset-4 text-primary",
  blockquote:
    "font-content text-[1.75rem] leading-snug my-2 [&_p]:indent-0 [&_p]:pl-0 [&_p]:text-[1.75rem]",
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
