import type { Metadata } from "next";
import "./globals.css";
import "./theme.css";
import "./about-overrides.css";

export const metadata: Metadata = {
  title: "Winner Huang — Designer Portfolio",
  description: "黄婉怡（Winner）的视觉与数字体验设计作品集。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
