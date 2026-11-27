import type { SVGProps } from "react";

export const iconNames = [
  "Bell", "Zap", "Check", "Heart", "Download",
  "Sparkles", "Sun", "Moon", "Arrow Right", "Refresh",
  "Search", "Plus", "X", "Chevron Down", "Menu",
  "Ellipsis", "Settings", "Copy", "Pencil", "Trash",
] as const;
export type IconName = (typeof iconNames)[number];

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number | string;
};

// Lucide geometry. License notices are in public/lucide-license.txt.
const shapes = {
  Bell: (
    <>
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
      <path data-motion-part="primary" d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path className="bell-wave" data-motion-part="secondary" data-motion-effect="" d="M4.7 5.4a6.2 6.2 0 0 0-1.8 5.2m16.4-5.2a6.2 6.2 0 0 1 1.8 5.2" />
      <path className="bell-wave" data-motion-part="accent" data-motion-effect="" d="M2.8 3.8a8.8 8.8 0 0 0-2.4 7.3m20.8-7.3a8.8 8.8 0 0 1 2.4 7.3" />
    </>
  ),
  Zap: <path data-motion-part="primary" pathLength="1" d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />,
  Check: (
    <>
      <circle data-motion-part="secondary" data-motion-effect="" cx="12" cy="12" r="9" />
      <path data-motion-part="primary" d="M20 6 9 17l-5-5" pathLength="1" />
    </>
  ),
  Heart: (
    <>
      <circle data-motion-part="primary" data-motion-effect="" cx="12" cy="12" r="9" />
      <circle data-motion-part="secondary" data-motion-effect="" cx="12" cy="12" r="10" />
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </>
  ),
  Download: (
    <>
      <path data-motion-part="primary" d="M12 3v12m-5-5 5 5 5-5" pathLength="1" />
      <path data-motion-part="secondary" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </>
  ),
  Sparkles: (
    <>
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <path data-motion-part="primary" d="M20 2v4M22 4h-4" />
      <circle data-motion-part="secondary" cx="4" cy="20" r="2" />
    </>
  ),
  Sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <circle data-motion-part="secondary" data-motion-effect="" cx="12" cy="12" r="7" />
      <path data-motion-part="primary" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  Moon: (
    <>
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      <path data-motion-part="primary" data-motion-effect="" d="M17 3v4m-2-2h4" />
      <path data-motion-part="secondary" data-motion-effect="" d="M21 7v2m-1-1h2" />
    </>
  ),
  "Arrow Right": (
    <>
      <path data-motion-part="secondary" d="M5 12h14" pathLength="1" />
      <path data-motion-part="primary" d="m12 5 7 7-7 7" pathLength="1" />
    </>
  ),
  Refresh: (
    <>
      <path data-motion-part="secondary" d="M20 7v5h-5M4 17v-5h5" pathLength="1" />
      <path data-motion-part="primary" d="M4.93 9a8 8 0 0 1 13.2-3L20 8M4 16l1.87 2a8 8 0 0 0 13.2-3" pathLength="1" />
    </>
  ),
  Search: (
    <>
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
      <circle data-motion-part="accent" data-motion-effect="" cx="11" cy="11" r="8" />
    </>
  ),
  Plus: (
    <>
      <path data-motion-part="primary" pathLength="1" d="M5 12h14" />
      <path data-motion-part="secondary" pathLength="1" d="M12 5v14" />
    </>
  ),
  X: (
    <>
      <path data-motion-part="primary" pathLength="1" d="M18 6 6 18" />
      <path data-motion-part="secondary" pathLength="1" d="m6 6 12 12" />
    </>
  ),
  "Chevron Down": <path d="m6 9 6 6 6-6" />,
  Menu: (
    <>
      <path data-motion-part="primary" d="M4 5h16" />
      <path data-motion-part="secondary" d="M4 12h16" />
      <path data-motion-part="accent" d="M4 19h16" />
    </>
  ),
  Ellipsis: (
    <>
      <circle data-motion-part="secondary" cx="12" cy="12" r="1" />
      <circle data-motion-part="accent" cx="19" cy="12" r="1" />
      <circle data-motion-part="primary" cx="5" cy="12" r="1" />
    </>
  ),
  Settings: (
    <>
      <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
      <circle data-motion-part="primary" cx="12" cy="12" r="3" />
    </>
  ),
  Copy: (
    <>
      <rect data-motion-part="primary" width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path data-motion-part="secondary" d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  Pencil: (
    <>
      <path data-motion-part="primary" pathLength="1" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      <path data-motion-part="secondary" pathLength="1" d="m15 5 4 4" />
      <path data-motion-part="accent" data-motion-effect="" pathLength="1" d="M3 22h10" />
    </>
  ),
  Trash: (
    <>
      <g data-motion-part="secondary">
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      </g>
      <g className="trash-lid" data-motion-part="primary">
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </g>
      <path data-motion-part="accent" data-motion-effect="" d="m11 8 3 1-1 3-3-1z" />
    </>
  ),
};

export function GlintIcon({ name, size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {shapes[name]}
    </svg>
  );
}
