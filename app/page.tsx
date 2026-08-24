import Image from "next/image";
import Link from "next/link";
import { OrbitMark } from "@/components/orbit-mark";
import { SectionHeading } from "@/components/section-heading";
import { projects, skills, timeline } from "@/data/site";

export default function Home() {
  return (
    <main>
      <section className="hero page-shell">
        <div className="hero-copy">
          <h1>Shihan Lei<span>雷诗涵</span></h1>
          <p className="hero-degree">Artificial Intelligence Undergraduate · Anhui University</p>
          <p className="hero-thesis">在产品、代码与科研之间，<br />持续构建属于自己的表达。</p>
          <p className="hero-intro">安徽大学人工智能专业本科生。正在学习如何把好奇心变成代码，把代码变成产品，再把问题带进科研。</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#work">探索我的作品</Link>
            <a className="text-link" href="https://github.com/lei123456-gif" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
          </div>
          <div className="identity-line" aria-label="个人方向">
            <span>AI Engineer</span><span>Developer</span><span>Researcher</span><span>Product Builder</span>
          </div>
        </div>
        <div className="hero-visual">
          <OrbitMark />
          <Image src="/images/brand/shihan-hero.png" alt="Shihan 坐在电脑前编程的原创卡通形象" width={1200} height={1200} priority />
          <p className="hand-note">building, learning,<br />growing softly ✦</p>
        </div>
      </section>

      <section className="now-strip">
        <p>Now / 当前探索</p>
        <div><span>AI 学习</span><span>软件开发</span><span>灵巧手科研</span><span>产品创造</span></div>
      </section>

      <section className="projects-section page-shell" id="work">
        <SectionHeading title="Built in the real world." note="不只完成作业，也尝试把想法带到真实用户与真实问题面前。" />
        <article className="startrace-feature">
          <div className="project-story">
            <div className="project-title-row"><h3>StarTrace</h3><span>Live product</span></div>
            <p className="project-subtitle">演唱会追星记录微信小程序</p>
            <p className="project-lead">把分散的演出信息、城市足迹与现场回忆，沉淀成可回顾、可分享的个人音乐旅程。</p>
            <div className="fact-line"><strong>100+</strong><span>截至 2026.08.24<br />累计用户</span></div>
            <ul className="clean-list">
              <li>2026.08.14 正式上线并完成备案</li>
              <li>从产品构思到开发维护均由个人主导</li>
              <li>Vue · UniApp · CloudBase</li>
            </ul>
            <Link className="button button-dark" href="/projects/startrace">查看完整案例</Link>
          </div>
          <div className="product-gallery">
            <div className="phone phone-main"><Image src="/images/startrace/home.jpg" alt="StarTrace 小程序首页，展示演唱会记录和城市足迹" fill sizes="(max-width: 800px) 62vw, 300px" /></div>
            <div className="phone phone-map"><Image src="/images/startrace/map.jpg" alt="StarTrace 城市星图界面" fill sizes="(max-width: 800px) 40vw, 220px" /></div>
            <p>one show,<br />one city,<br />one more star.</p>
          </div>
        </article>

        <article className="research-feature">
          <div className="research-copy">
            <div className="project-title-row"><h3>{projects[1].title}</h3><span>Research in progress</span></div>
            <p>{projects[1].description}</p>
            <Link className="text-link" href="/research">查看研究记录 <span>→</span></Link>
          </div>
          <div className="pipeline" aria-label="当前研究进度">
            {["Simulation setup", "Grasp configuration", "Data generation", "Dataset pipeline"].map((item, index) => (
              <div className="pipeline-step" key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p>{index === 3 && <b>Current stage</b>}</div>
            ))}
            <p className="pipeline-note">具体模型、数据规模与评估结果将在研究确认后补充。</p>
          </div>
        </article>
      </section>

      <section className="thinking-section page-shell">
        <SectionHeading title="Code is only one part of building." note="我关注一个产品如何被理解、被使用，也如何在反馈中继续变好。" />
        <div className="making-path">
          {[
            ["发现问题", "演唱会回忆分散，缺少长期整理方式"],
            ["设计体验", "把记录、城市与分享组织成个人旅程"],
            ["开发上线", "完成身份、数据隔离和核心流程"],
            ["持续迭代", "根据真实反馈降低记录成本"],
          ].map(([title, text], i) => <div key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className="journey-section page-shell">
        <SectionHeading title="A growing archive." note="这里记录已经发生的事，也为还没有发生的事留下位置。" />
        <div className="timeline">
          {timeline.map((item) => <article key={`${item.date}-${item.title}`}><time>{item.date}</time><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
        </div>
      </section>

      <section className="evidence-section page-shell">
        <div className="academic-copy">
          <SectionHeading title="Learning, measured honestly." note="大一第一学年的课程与排名记录。" />
          <div className="rank"><strong>7</strong><span>/ 299<br />年级排名</span></div>
        </div>
        <div className="scores">
          <div><span>99</span><p>线性代数</p></div><div><span>97</span><p>高等数学</p></div><div><span>95</span><p>数据结构</p></div>
        </div>
        <div className="achievement-list">
          <p>安徽大学校级优秀团员</p><p>计算机二级 WPS 优秀证书</p><p>普通话二级甲等</p>
        </div>
      </section>

      <section className="skills-section page-shell">
        <SectionHeading title="Tools I’m growing with." />
        <div className="skill-columns">
          {Object.entries(skills).map(([group, items]) => <div key={group}><h3>{group}</h3>{items.map(item => <span key={item}>{item}</span>)}</div>)}
        </div>
      </section>

      <section className="notes-contact page-shell">
        <div><h2>Notes, soon.</h2><p>未来记录 AI 学习、科研过程、项目开发日志和比赛复盘。</p><Link className="text-link" href="/notes">查看 Notes 结构 <span>→</span></Link></div>
        <div><h2>Let’s connect.</h2><p>如果你也在探索 AI、软件产品或机器人研究，欢迎与我交流。</p><a className="button button-primary" href="mailto:2784735471@qq.com">发送邮件</a></div>
      </section>
    </main>
  );
}
