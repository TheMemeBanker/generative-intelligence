import type { Icon } from "@/lib/docs";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function DocIcon({ name, className }: { name: Icon; className?: string }) {
  switch (name) {
    case "wand":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <path d="M4 20 15 9" /><path d="m13.5 7.5 3 3" /><path d="M17 2.5v3M15.5 4h3M20 8.5v2M19 9.5h2M9 3v2M8 4h2" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <path d="M5 15c-1.5 1-2 4-2 6 2 0 5-.5 6-2" /><path d="M9 15 6.5 12.5C8 7 12 3.5 20.5 3.5 20.5 12 17 16 11.5 17.5L9 15Z" /><circle cx="15" cy="9" r="1.6" />
        </svg>
      );
    case "flask":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 14h9" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" />
        </svg>
      );
    case "coins":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <ellipse cx="9" cy="6.5" rx="6" ry="2.5" /><path d="M3 6.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4" /><path d="M9 13v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4c0-1.4-2.7-2.5-6-2.5" />
        </svg>
      );
    case "link":
      return (
        <svg viewBox="0 0 24 24" className={className} {...P}>
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L11.8 5.8" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4" />
        </svg>
      );
  }
}

export const Ext = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...P}><path d="M7 17 17 7M9 7h8v8" /></svg>
);
export const Chev = ({ open }: { open?: boolean }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...P} style={{ transform: open ? "rotate(90deg)" : undefined, transition: "transform .15s" }}><path d="m9 6 6 6-6 6" /></svg>
);
