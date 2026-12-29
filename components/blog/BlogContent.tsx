import "server-only";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "./mdx-components";

// Only pass Velite output from the repository's trusted MDX files. Evaluate it
// during server rendering so browsers never need permission to execute strings.
export function BlogContent({ code }: { code: string }) {
  const { default: MDXContent } = new Function(code)(runtime);
  return (
    <article className="max-w-none">
      <MDXContent components={mdxComponents} />
    </article>
  );
}
