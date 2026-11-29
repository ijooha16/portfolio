import type { CSSProperties } from "react";
import { TAGS, TagType } from "@/constants/tags.constant";

const Tag = ({
  tag,
  label = tag,
  active = true,
  button = false,
  onClick,
  noDecoration = false,
}: {
  tag?: TagType;
  label?: string;
  active?: boolean;
  button?: boolean;
  onClick?: () => void;
  noDecoration?: boolean;
}) => {
  if (tag === TAGS.AI) return null;

  const Element = button ? "button" : "div";
  const [background, foreground, border] = tagColor[tag ?? TAGS.NEXTJS];
  const palette = {
    "--tag-background": background,
    "--tag-foreground": foreground,
    "--tag-border": border,
  } as CSSProperties;

  return (
    <Element
      type={button ? "button" : undefined}
      aria-pressed={button ? active : undefined}
      onClick={onClick}
      style={noDecoration ? undefined : palette}
      className={`box-border font-semibold ${
        noDecoration
          ? "text-gray-700 border rounded-full py-1 px-2 border-gray-200 backdrop-blur-sm bg-white/60 "
          : active
          ? "rounded-md border border-[color:var(--tag-border)] bg-[var(--tag-background)] py-0.5 text-[color:var(--tag-foreground)]"
          : "text-gray-400 border border-gray-200 rounded-md py-0.5"
      } px-2 text-xs ${button ? "cursor-pointer transition-colors" : ""} ${
        button && !active && !noDecoration
          ? "hover:border-[color:var(--tag-border)] hover:bg-[var(--tag-background)] hover:text-[color:var(--tag-foreground)]"
          : ""
      }`}
    >
      {noDecoration && "# "}
      {label}
    </Element>
  );
};

export default Tag;

const tagColor: Record<TagType, [background: string, foreground: string, border: string]> = {
  Award: ["#f7f1e3", "#7a5f1c", "#e9dcb8"],
  AI: ["#f3eff9", "#5b3f94", "#ddd2f0"],
  Team: ["#e8f5f1", "#2a6a5a", "#c5e4db"],
  Personal: ["#f6eef5", "#7a466c", "#e8d2e2"],
  Leader: ["#eceff9", "#3e4d8c", "#d0d7ef"],
  NextJs: ["#f1f2f4", "#3a4654", "#dcdfe5"],
  React: ["#e9f3f9", "#2c5f80", "#c8e0ee"],
  Js: ["#f6f4e4", "#6a6122", "#e3dfb8"],
};
