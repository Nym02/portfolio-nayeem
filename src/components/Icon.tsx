import type { ReactNode } from "react";

export default function Icon({ name }: { name: string }) {
  const icons: Record<string, ReactNode> = {
    arrow: <path d="M5 19 19 5M7 5h12v12" />,
    document: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h4M9 12h6M9 16h6" /></>,
    moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
    layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />,
    pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.5 8.1c.3-.4.6-.4.9-.1l1 1.5c.2.3.1.6-.2.9l-.5.5c.5 1.1 1.3 1.9 2.4 2.4l.5-.5c.3-.3.6-.4.9-.2l1.5 1c.3.3.3.6-.1.9l-.5.4c-.7.5-1.6.4-2.4.1a8.5 8.5 0 0 1-4-4c-.3-.8-.4-1.7.1-2.4Z" /></>,
    github: <path d="M9 19c-4 1-4-2-6-2m12 5v-3a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 7a4.4 4.4 0 0 0-.1-3.3S17.2 3.3 15 5a12 12 0 0 0-6 0C6.8 3.3 5.7 3.7 5.7 3.7A4.4 4.4 0 0 0 5.6 7a4.7 4.7 0 0 0-1.3 3.7c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 19v3" />,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7m0-10v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}


