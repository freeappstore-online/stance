import { useState } from "react";
import FederalCompass from "./FederalCompass";
import { initApp } from "@freeappstore/sdk";
import { PageHeader, Shell } from "@freeappstore/sdk/ui";

export const fas = initApp({ appId: "stance" });
type Evidence = { type: "Statement" | "Recorded vote"; title: string; date: string; source: string; record: string; relevance: string };
type Position = { verdict: string; summary: string; evidence: Evidence[] };
const subjects = ["Liora Fen — Cobalt Party legislator", "Tavin Rook — Vermilion Party legislator", "Cobalt Party", "Vermilion Party"] as const;
const statement = (title: string, date: string, source: string, record: string, relevance: string): Evidence => ({ type: "Statement", title, date, source, record, relevance });
const vote = (title: string, date: string, source: string, record: string, relevance: string): Evidence => ({ type: "Recorded vote", title, date, source, record, relevance });
const topics: { title: string; question: string; positions: Position[] }[] = [
  { title: "Universal basic income", question: "Should every adult receive a regular, unconditional income payment?", positions: [
    { verdict: "Supports", summary: "Fen has called for a universal payment.", evidence: [statement("Fen on income security", "12 March 2025", "Fictional Alder Assembly, income security hearing", "Liora Fen: ?Every adult should receive a regular unconditional income payment.?", "The statement supports the payment in the question.")] },
    { verdict: "Insufficient evidence", summary: "No direct evidence is available in this demo.", evidence: [] },
    { verdict: "Supports", summary: "The party calls for a universal payment.", evidence: [statement("Cobalt income proposal", "13 March 2025", "Fictional Cobalt Party platform, income section", "Cobalt Party: ?We support an unconditional income payment for every adult.?", "The statement supports the payment in the question.")] },
    { verdict: "Opposes", summary: "The party prefers targeted support to a universal payment.", evidence: [statement("Vermilion income proposal", "2 April 2025", "Fictional Vermilion Party platform, income section", "Vermilion Party: ?We oppose a universal payment and prefer targeted income support.?", "The statement opposes the payment in the question.")] },
  ] },
  { title: "Carbon tax", question: "Should a fee be charged on greenhouse gas emissions?", positions: [
    { verdict: "Insufficient evidence", summary: "No direct evidence is available in this demo.", evidence: [] },
    { verdict: "Opposes", summary: "Rook voted against the proposed emissions fee.", evidence: [vote("Rook votes against emissions fee", "21 May 2025", "Fictional Alder Assembly, Emissions Fee Motion, final vote", "Recorded vote: Tavin Rook voted No on charging a fee on greenhouse gas emissions.", "The vote opposed the fee in the question.")] },
    { verdict: "Supports", summary: "The party proposes an emissions fee.", evidence: [statement("Cobalt emissions plan", "8 May 2025", "Fictional Cobalt Party platform, energy section", "Cobalt Party: ?We support a fee on greenhouse gas emissions.?", "The statement supports the fee in the question.")] },
    { verdict: "Insufficient evidence", summary: "No direct evidence is available in this demo.", evidence: [] },
  ] },
  { title: "Local transit", question: "Should funding for local transit be increased?", positions: [
    { verdict: "Mixed evidence", summary: "Fen called for more transit funding, then voted against a motion to increase it. The records point in different directions; they do not explain the reason for the vote.", evidence: [
      statement("Fen calls for more transit funding", "4 June 2025", "Fictional Alder Assembly, public hearing on local transport", "Liora Fen: “We should increase funding for local buses so every district has a reliable service.”", "The statement directly supports increased local transit funding."),
      vote("Fen votes against the transit funding motion", "18 June 2025", "Fictional Alder Assembly, Local Transit Funding Motion, final vote", "Recorded vote: Liora Fen voted No on the motion to increase local transit funding.", "The recorded vote opposed an increase, in tension with Fen’s earlier statement.") ] },
    { verdict: "Supports", summary: "Rook voted for an increase in local transit funding.", evidence: [vote("Rook votes for transit funding", "18 June 2025", "Fictional Alder Assembly, Local Transit Funding Motion, final vote", "Recorded vote: Tavin Rook voted Yes on the motion to increase local transit funding.", "The vote directly supports an increase.")] },
    { verdict: "Supports", summary: "The party’s own statement calls for increased transit funding.", evidence: [statement("Cobalt transit statement", "6 June 2025", "Fictional Cobalt Party platform, transport section", "Cobalt Party: “We support increasing local transit funding for more frequent buses.”", "This is the party’s stated position on the question.")] },
    { verdict: "Insufficient evidence", summary: "The available statement discusses service quality but does not establish a position on increased funding.", evidence: [statement("Vermilion on transit service", "8 June 2025", "Fictional Vermilion Party briefing, transport section", "Vermilion Party: “Local buses should be reliable and easy to use.”", "The statement says nothing about whether funding should increase.")] },
  ] },
  { title: "Clean energy", question: "Should the assembly fund a community solar program?", positions: [
    { verdict: "Supports", summary: "Fen voted for the proposed program.", evidence: [vote("Fen votes for community solar", "12 September 2025", "Fictional Alder Assembly, Community Solar Motion, final vote", "Recorded vote: Liora Fen voted Yes on funding the community solar program.", "The vote supports funding the program.")] },
    { verdict: "Insufficient evidence", summary: "No direct statement or recorded vote on this question is available in this demo.", evidence: [] },
    { verdict: "Supports", summary: "The party explicitly supports funding the program.", evidence: [statement("Cobalt on community solar", "1 September 2025", "Fictional Cobalt Party platform, energy section", "Cobalt Party: “We support public funding for community solar.”", "The party’s statement addresses the proposed funding directly.")] },
    { verdict: "Opposes", summary: "The party explicitly opposes funding the program.", evidence: [statement("Vermilion on community solar", "2 September 2025", "Fictional Vermilion Party briefing, energy section", "Vermilion Party: “We oppose public funding for the community solar program.”", "The party’s statement addresses the proposed funding directly.")] },
  ] },
];

export default function App() {
  return <Shell app={fas} appName="Stance" nav={[{ label: "Compare", href: "/", title: "Stance — Parliamentary Records" }]} about="Stance separates sourced real parliamentary records from an invented demonstration."><Comparison /></Shell>;
}
function Comparison() {
  const [mode, setMode] = useState<"real" | "demo" | "federal">("federal");
  return <><div className="comparison mode-switch" aria-label="Evidence mode"><div className="topic-buttons"><button type="button" aria-pressed={mode === "federal"} onClick={() => setMode("federal")}>Federal comparison</button><button type="button" aria-pressed={mode === "real"} onClick={() => setMode("real")}>Real records</button><button type="button" aria-pressed={mode === "demo"} onClick={() => setMode("demo")}>Fictional demo</button></div></div>{mode === "real" ? <RealRecords /> : mode === "federal" ? <FederalCompass /> : <DemoComparison />}</>;
}

const hansard = "https://www.parliament.vic.gov.au/parliamentary-activity/hansard/hansard-details/HANSARD-974425065-34033";
const minutes = "https://www.parliament.vic.gov.au/492e02/globalassets/house-paper-documents/house-paper-7043/m150m151m152.pdf";
const members = [
  { name: "Harriet Shing", vote: "Aye", statement: "Shing moved the motion and said the government continued to support the amendments. She described the affordable housing contribution provision as a new power whose details and regulations remained to be worked through." },
  { name: "Sarah Mansfield", vote: "Aye", statement: "Mansfield welcomed the affordable housing amendment and said its effect would depend on regulations and use of the new power." },
  { name: "Jeff Bourman", vote: "No", statement: "" },
  { name: "David Davis", vote: "Aye", statement: "Davis criticised the bill, welcomed some amendments and said he would not oppose the amendments and would allow them to pass." },
];
function RealRecords() {
  const [dimension, setDimension] = useState("Housing and planning");
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(2);
  const [filter, setFilter] = useState("All evidence");
  return <main className="comparison">
    <p className="eyebrow">REAL RECORDS ? VICTORIA</p>
    <PageHeader title="Parliamentary records" description="A small, manually reviewed pilot. The fictional demo is separate." />
    <div className="intro">These records describe one division, not an overall housing position. No party position or ideology is inferred. A member not named in a division has an unknown vote here; absence is not inferred.</div>
    <section><div className="section-heading"><h2>Dimensions</h2><span>Choose a topic</span></div><div className="topic-buttons">{["Housing and planning", "Universal basic income", "Carbon tax", "Local transit", "Clean energy"].map(item => <button key={item} type="button" aria-pressed={dimension === item} onClick={() => setDimension(item)}>{item}</button>)}</div></section>
    {dimension !== "Housing and planning" ? <section className="question-section"><h2>{dimension}</h2><p>No reviewed real records for this dimension.</p></section> : <section className="question-section">
      <p className="eyebrow">THE DIVISION ? 4 FEBRUARY 2026</p>
      <h2>How did each member vote on the Council?s and Assembly?s amendments?</h2>
      <p>Victorian Parliament ? Legislative Council ? consideration of Assembly message and further amendments ? <em>Planning Amendment (Better Decisions Made Faster) Bill 2025</em>.</p>
      <p><strong>Motion:</strong> That the Council does not insist on its amendments 1, 2, 5 and 6 to the bill, and agrees to the further amendments made by the Assembly.</p>
      <p>The motion passed: 35 Ayes, 1 No. <a href={hansard}>Official Hansard and named division</a> ? <a href={minutes}>Official Council minutes, item 16</a></p>
      <div className="controls"><label>Compare first member<select value={left} onChange={e => setLeft(Number(e.target.value))}>{members.map((m,i) => <option value={i} key={m.name}>{m.name}</option>)}</select></label><label>Compare second member<select value={right} onChange={e => setRight(Number(e.target.value))}>{members.map((m,i) => <option value={i} key={m.name}>{m.name}</option>)}</select></label><label>Evidence type<select value={filter} onChange={e => setFilter(e.target.value)}><option>All evidence</option><option>Statement</option><option>Recorded vote</option></select></label></div>
      <div className="positions">{[left,right].map((index, side) => { const member = members[index]; return <article className="position" key={side}><div className="position-heading"><h3>{member.name}</h3><span className="stance">{member.vote}</span></div><p>Recorded {member.vote} on this motion only.</p><h4>Reviewed evidence</h4><div className="evidence-list">
        {filter !== "Statement" && <details><summary>Named division <small>Recorded vote ? 4 February 2026</small></summary><p>{member.name} is listed among the {member.vote === "Aye" ? "Ayes" : "Noes"}. The motion concerned the specific amendment package described above.</p><p><a href={hansard}>Read the official Hansard division</a> ? <a href={minutes}>Read the official minutes</a></p></details>}
        {filter !== "Recorded vote" && (member.statement ? <details><summary>Contribution to debate <small>Statement ? 4 February 2026</small></summary><p>{member.statement}</p><p><a href={hansard}>Read the statement in its Hansard context</a></p></details> : <p className="helper">No reviewed statement for this member in this debate. This does not imply a position.</p>)}
      </div></article>; })}</div>
      <p className="footnote">Only four named members are included in this pilot. The official division lists all recorded votes; other members? votes have not been reviewed here. No party scores or overall assessments are calculated.</p>
    </section>}
  </main>;
}
function DemoComparison() {
  const [selected, setSelected] = useState(2);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(2);
  const [filter, setFilter] = useState("All evidence");
  const topic = topics[selected];
  return <main className="comparison">
    <p className="eyebrow">A CIVIC COMPARISON DEMO</p>
    <PageHeader title="Stance — Fictional Policy Comparison" description="Everything here is invented: people, parties, legislature, questions and records." />
    <div className="intro"><strong>Explore the evidence.</strong> Compare fictional people and parties on the same question. Open each demo record for its source and relevance. No records link to external sources.</div>
    <section aria-labelledby="topics-title"><div className="section-heading"><h2 id="topics-title">Policy questions</h2><span>Choose a topic</span></div>
      <div className="topic-buttons" aria-label="Policy topics">{topics.map((item, index) => <button key={item.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.title}</button>)}</div>
    </section>
    <section aria-labelledby="question-title" className="question-section">
      <p className="eyebrow">THE QUESTION</p><h2 id="question-title">{topic.question}</h2>
      <div className="controls"><label>Compare first subject<select value={left} onChange={event => setLeft(Number(event.target.value))}>{subjects.map((subject, i) => <option value={i} key={subject}>{subject}</option>)}</select></label>
      <label>Compare second subject<select value={right} onChange={event => setRight(Number(event.target.value))}>{subjects.map((subject, i) => <option value={i} key={subject}>{subject}</option>)}</select></label>
      <label>Evidence type<select value={filter} onChange={event => setFilter(event.target.value)}><option>All evidence</option><option>Statement</option><option>Recorded vote</option></select></label></div>
      <p className="helper">Verdicts reflect all demo records for this question, including evidence hidden by the filter. Party affiliation alone does not establish a person’s position.</p>
      <div className="positions">{[left, right].map((subjectIndex, side) => {
        const position = topic.positions[subjectIndex];
        const visible = position.evidence.filter(item => filter === "All evidence" || item.type === filter);
        return <article className="position" key={side}><div className="position-heading"><h3>{subjects[subjectIndex]}</h3><span className="stance">{position.verdict}</span></div>
          <p>{position.summary}</p><h4>Fictional evidence</h4>
          {visible.length ? <div className="evidence-list">{visible.map(item => <details key={item.title}><summary><span>{item.title}</span><small>{item.type} · {item.date}</small></summary><p><strong>Demo source:</strong> {item.source}</p><p><strong>Record:</strong> {item.record}</p><p><strong>Why it matters:</strong> {item.relevance}</p></details>)}</div> : <p className="helper">{position.evidence.length ? "No records match this evidence filter." : "No records available for this question."}</p>}
        </article>;
      })}</div>
    </section>
    <p className="footnote">All content is fictional and for demonstration only. A lack of evidence is not a position; source counts do not indicate confidence.</p>
  </main>;
}


