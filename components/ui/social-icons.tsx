import type { SVGProps } from "react";
import { SiLeetcode } from "react-icons/si";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.45.11-3.03 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.74.11 3.03.74.8 1.19 1.82 1.19 3.07 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM7.93 18.7H5.06V9.7h2.87v9ZM6.5 8.48a1.66 1.66 0 1 1 0-3.32 1.66 1.66 0 0 1 0 3.32ZM18.94 18.7h-2.87v-4.39c0-1.05-.02-2.4-1.46-2.4-1.47 0-1.69 1.14-1.69 2.32v4.47H9.96V9.7h2.76v1.23h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.46 1.91 3.46 4.4v4.87Z" />
    </svg>
  );
}

export function LeetCodeIcon(props: IconProps) {
  return <SiLeetcode aria-hidden="true" {...props} />;
}

export const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/DivCodeAIBuild",
    handle: "@DivCodeAIBuild",
    Icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/divyanshu-samdani-ai/",
    handle: "divyanshu-samdani-ai",
    Icon: LinkedInIcon,
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/Divyanshu_Samdani25/",
    handle: "Divyanshu_Samdani25",
    Icon: LeetCodeIcon,
  },
] as const;
