/**
 * Handlers for content nodes the SDK's renderer does not draw itself.
 *
 * Without one, the renderer drops the node and leaves a gap where the author
 * put it. Pass this to VenueContent's `components` wherever `renderedStyles`
 * goes to `contentStyles`, so a content body renders the same blocks everywhere.
 *
 * Kept out of the `utils` barrel so modules that only need styles or helpers
 * don't pull in the signup form.
 */
import type { NodeHandlers, NodeProps } from "@venuecms/sdk-next";
import { createElement } from "react";

import { EmailListSignupBlock } from "@/components/EmailSignup";
import { renderedStyles } from "@/components/utils/styles";

// The SDK's JSON renderer has no blockquote handler and drops quotes entirely.
const Blockquote = ({ children }: NodeProps) =>
  createElement(
    "blockquote",
    { className: renderedStyles.blockquote },
    children,
  );

export const contentHandlers: NodeHandlers = {
  emailListSignup: EmailListSignupBlock,
  blockquote: Blockquote,
};
