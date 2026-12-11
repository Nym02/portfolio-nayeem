import type { Metadata } from "next";
import data from "@/utils/data.json";
import "./globals.scss";

export const metadata: Metadata = {
  title: data.site.title,
  description: `Portfolio of ${data.profile.name}, ${data.profile.title}.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
