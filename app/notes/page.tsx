import { PageShell } from "@/components/page-shell";
export const metadata = { title: "Notes" };
export default function NotesPage() { return <PageShell title="Notes / Blog" intro="这里将记录 AI 学习笔记、科研过程、开发日志与比赛复盘。"><div className="empty-notes"><p>第一篇笔记正在路上。</p><span>MDX · Code · Math · Research log</span></div></PageShell>; }
