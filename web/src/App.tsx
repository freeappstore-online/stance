import { useState } from "react";
import { initApp } from "@freeappstore/sdk";
import { PageHeader, Shell, useSetting, type SettingDefinition } from "@freeappstore/sdk/ui";

export const fas = initApp({ appId: "stance" });
const settings: SettingDefinition[] = [
  { key: "papers", label: "Evidence types: Policy Papers", description: "Show fictional policy paper citations.", type: "toggle", default: true },
  { key: "quotes", label: "Evidence types: Expert Quotes", description: "Show fictional expert quote citations.", type: "toggle", default: true },
];
type Evidence = { type: "Policy Papers" | "Expert Quotes"; label: string; date: string; detail: string };
type Position = { party: string; stance: string; summary: string; evidence: Evidence[] };
const topics: { title: string; question: string; positions: Position[] }[] = [
  { title: "Universal Basic Income", question: "Should every adult receive a regular, unconditional income payment?", positions: [
    { party: "Party Cobalt", stance: "Supports", summary: "Proposes a universal monthly payment funded through a fictional tax reform.", evidence: [{ type: "Policy Papers", label: "Cobalt income proposal", date: "12 March 2025", detail: "Invented policy paper describing a universal payment." }, { type: "Expert Quotes", label: "Mira Vale on income security", date: "20 March 2025", detail: "Invented expert quote discussing the proposal's potential effects." }] },
    { party: "Party Vermillion", stance: "Opposes", summary: "Prefers targeted income support for people with the greatest need.", evidence: [{ type: "Policy Papers", label: "Vermillion support framework", date: "2 April 2025", detail: "Invented policy paper outlining targeted support." }] },
  ] },
  { title: "Carbon Tax", question: "Should a fee be charged on greenhouse gas emissions?", positions: [
    { party: "Party Cobalt", stance: "Supports", summary: "Proposes a gradually increasing emissions fee with household rebates.", evidence: [{ type: "Policy Papers", label: "Cobalt emissions plan", date: "8 May 2025", detail: "Invented policy paper proposing an emissions fee and rebates." }] },
    { party: "Party Vermillion", stance: "Mixed evidence", summary: "Has discussed pricing emissions but also proposed exemptions for some sectors.", evidence: [{ type: "Expert Quotes", label: "Ari Bell on exemptions", date: "17 May 2025", detail: "Invented expert quote describing the tension between pricing and exemptions." }, { type: "Policy Papers", label: "Vermillion industry plan", date: "21 May 2025", detail: "Invented policy paper describing proposed exemptions." }] },
  ] },
  { title: "Public Transit Funding", question: "Should public funding for local transit be increased?", positions: [
    { party: "Party Cobalt", stance: "Supports", summary: "Proposes increased funding for frequent local bus services.", evidence: [{ type: "Policy Papers", label: "Cobalt transit outline", date: "4 June 2025", detail: "Invented policy paper proposing additional bus funding." }] },
    { party: "Party Vermillion", stance: "Insufficient evidence", summary: "The fictional materials do not establish a position on increased funding.", evidence: [{ type: "Expert Quotes", label: "Noor Finch on transit", date: "11 June 2025", detail: "Invented expert quote notes that the party has not specified a funding position." }] },
  ] },
];

export default function App() {
  return <Shell app={fas} appName="Stance" nav={[{ label: "Compare", href: "/", title: "Stance — Fictional Policy Comparison" }]} settings={settings} about="Stance is a fictional demonstration; its parties, sources, and assessments are invented."><Comparison /></Shell>;
}
function Comparison() {
  const [selected, setSelected] = useState(0);
  const [papers] = useSetting<boolean>("papers");
  const [quotes] = useSetting<boolean>("quotes");
  const topic = topics[selected];
  return <main className="comparison">
    <p className="eyebrow">A CIVIC COMPARISON DEMO</p>
    <PageHeader title="Stance — Fictional Policy Comparison" description="All parties, positions, people and sources are invented for demonstration." />
    <div className="intro"><strong>Explore the evidence.</strong> Choose a question to compare two fictional parties. Evidence labels are illustrative and do not link to real sources.</div>
    <section aria-labelledby="topics-title">
      <div className="section-heading"><h2 id="topics-title">Policy questions</h2><span>Choose a topic</span></div>
      <div className="topic-buttons" aria-label="Policy topics">{topics.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.title}</button>)}</div>
    </section>
    <section aria-labelledby="question-title" className="question-section">
      <p className="eyebrow">THE QUESTION</p><h2 id="question-title">{topic.question}</h2>
      <p className="helper">Assessments apply only to this question. Change visible evidence types in Settings.</p>
      <div className="positions">{topic.positions.map((position) => {
        const visible = position.evidence.filter((item) => item.type === "Policy Papers" ? papers : quotes);
        return <article className="position" key={position.party}>
          <div className="position-heading"><h3>{position.party}</h3><span className="stance">{position.stance}</span></div>
          <p>{position.summary}</p><h4>Fictional evidence</h4>
          {visible.length ? <div className="evidence-list">{visible.map((item) => <details key={item.label}><summary><span>{item.label}</span><small>{item.type} · {item.date}</small></summary><p>{item.detail} This citation is fictional and has no external link.</p></details>)}</div> : <p className="helper">No evidence shown with the current Settings filters.</p>}
        </article>;
      })}</div>
    </section>
    <p className="footnote">A demonstration of comparison, not a guide to real people or parties. Source counts do not indicate confidence.</p>
  </main>;
}

