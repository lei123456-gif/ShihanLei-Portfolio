import type { Metadata } from "next";
import { Manrope, Noto_Sans_SC } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const noto = Noto_Sans_SC({ subsets: ["latin"], variable: "--font-noto", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Shihan Lei · AI Engineer & Product Builder", template: "%s · Shihan Lei" },
  description: "雷诗涵的个人作品档案：人工智能、软件开发、科研实践与产品创造。",
  metadataBase: new URL("https://shihan-lei.vercel.app"),
  openGraph: { title: "Shihan Lei", description: "AI + 软件工程 + 科研创新个人档案", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${manrope.variable} ${noto.variable}`}>
        {/*
          THESIS: A growing AI builder's soft lab notebook; refuses the conventional resume grid.
          OWN-WORLD: Milk paper, ink plum, lavender, powder pink, clear blue, sage; editorial surfaces and orbit-line geometry.
          STORY: Meet Shihan, inspect real product and research evidence, follow her growth, then make contact.
          FIRST VIEWPORT: Name and thesis at left, original coding portrait at right, one orbit trail connecting Product, Code, AI, Research.
          FORM: Soft Lab Notebook, pinned user direction; seed e3db218e.
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
        */}
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <p>在产品、代码与科研之间，持续构建属于自己的表达。</p>
          <span>© 2026 Shihan Lei</span>
        </footer>
      </body>
    </html>
  );
}
