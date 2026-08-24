import Image from "next/image";
import { PageShell } from "@/components/page-shell";

export const metadata = { title: "StarTrace" };
export default function StarTracePage() {
  return <PageShell title="StarTrace" intro="把每次奔赴，收进属于自己的音乐星图。">
    <div className="case-facts"><span>2026.08.14 上线</span><span>已备案</span><span>100+ 累计用户</span><span>Private repository</span></div>
    <section className="case-grid"><div><h2>为什么做它</h2><p>演唱会用户的票据、照片、地点与文字往往散落在不同应用中。StarTrace 希望把一次次现场重新组织成可以长期回顾的个人音乐档案。</p></div><div><h2>我的职责</h2><p>独立完成产品构思、核心流程、微信小程序前端、数据管理方案、交互视觉、上线维护与后续版本规划。</p></div></section>
    <section className="screenshot-story"><div className="shot"><Image src="/images/startrace/home.jpg" alt="StarTrace 首页" fill sizes="380px" /></div><div className="shot"><Image src="/images/startrace/memories.jpg" alt="StarTrace 现场记录" fill sizes="380px" /></div><div className="shot"><Image src="/images/startrace/map.jpg" alt="StarTrace 城市星图" fill sizes="380px" /></div></section>
    <section className="case-grid"><div><h2>产品闭环</h2><p>记录现场 → 整理档案 → 点亮城市 → 回顾旅程 → 分享表达。</p></div><div><h2>技术实现</h2><p>Vue、UniApp、微信小程序与 CloudBase，包含用户身份认证、云数据库和个人数据隔离。</p></div></section>
    <section className="qr-section"><Image src="/images/startrace/mini-program-code.jpg" alt="StarTrace 微信小程序码" width={240} height={240} /><div><h2>体验 StarTrace</h2><p>使用微信扫描小程序码。产品仍在持续迭代，年度星迹报告为后续规划功能。</p></div></section>
  </PageShell>;
}
