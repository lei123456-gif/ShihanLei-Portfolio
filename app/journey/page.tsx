import { PageShell } from "@/components/page-shell";
import { timeline } from "@/data/site";
export const metadata = { title: "Journey" };
export default function JourneyPage() { return <PageShell title="Journey" intro="成长不是完成清单，而是一次次把新的问题接进自己的轨迹。"><div className="timeline">{timeline.map(item => <article key={`${item.date}-${item.title}`}><time>{item.date}</time><div><h2>{item.title}</h2><p>{item.text}</p></div></article>)}</div></PageShell>; }
