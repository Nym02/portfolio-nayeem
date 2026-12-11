import type { Metadata } from "next";
import data from "@/utils/data.json";
import "./globals.scss";

export const metadata: Metadata = {
  title: data.site.title,
  description: `Portfolio of ${data.profile.name}, ${data.profile.title}.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `try { if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch {}`;
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}</body></html>;
}
