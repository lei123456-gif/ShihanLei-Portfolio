import { PageShell } from "@/components/page-shell";
import { skills } from "@/data/site";

export const metadata = { title: "About" };
export default function AboutPage() {
  return <PageShell title="About Shihan" intro="一个在 AI、软件产品与科研实践之间持续学习和构建的本科生。">
    <section className="prose-block"><h2>我正在成为怎样的开发者</h2><p>我希望技术不只停留在代码里。StarTrace 让我学习如何理解用户、设计体验并把产品真正上线；灵巧手数据集项目则让我开始面对更开放、更不确定的研究问题。</p><p>目前就读于安徽大学人工智能专业，关注人工智能、灵巧手机器人、AI 工程实践与数据集生成。</p></section>
    <section className="skill-columns">{Object.entries(skills).map(([group, items]) => <div key={group}><h3>{group}</h3>{items.map(item => <span key={item}>{item}</span>)}</div>)}</section>
  </PageShell>;
}
