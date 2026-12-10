// Brief coverage checklist for XYZ Req Corp: every instruction in the exercise brief, its status, and where it is answered.
const path=require("path");
const fs=require("fs");
const {Document,Packer,Paragraph,TextRun,ExternalHyperlink,HeadingLevel,Footer,AlignmentType,PageNumber,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,PageOrientation}=require("docx");
const OUT=path.join(__dirname,"..","Ram Dwivedi_AI Review Readiness Brief Coverage.docx"),F="Calibri";
const L={proto:"https://claude.ai/artifact/M6aNpVrLsM5jKAGNB5u7Jv",deck:"https://claude.ai/artifact/BZrdKN2MKwBcD531We5GPq"};
const runs=s=>s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\w+\))/).filter(Boolean).map(x=>{let m;
 if(x.startsWith("**"))return new TextRun({text:x.slice(2,-2),bold:true,font:F});
 if(m=x.match(/^\[([^\]]+)\]\((\w+)\)$/))return new ExternalHyperlink({link:L[m[2]],children:[new TextRun({text:m[1],font:F,color:"0B5563",underline:{}})]});
 return new TextRun({text:x,font:F})});
const h=t=>new Paragraph({heading:HeadingLevel.HEADING_1,keepNext:true,spacing:{before:240,after:80},children:[new TextRun({text:t,font:F,bold:true,color:"0B4653",size:26})]});
const p=s=>new Paragraph({spacing:{after:100,line:264},children:runs(s)});
const edge={style:BorderStyle.SINGLE,size:4,color:"C5D3D7"};
const W=13680,COLS=[27,9,24,15,25],NA="Not applicable";
const table=rows=>{const ws=COLS.map(c=>Math.round(W*c/100));rows=[["What the brief asks","Status","Memo","Deck (slide)","Prototype"],...rows.map(r=>[r[0],"Addressed",...r.slice(1)])];
 return new Table({width:{size:W,type:WidthType.DXA},columnWidths:ws,rows:rows.map((r,i)=>new TableRow({tableHeader:i===0,cantSplit:true,children:r.map((c,j)=>new TableCell({width:{size:ws[j],type:WidthType.DXA},borders:{top:edge,bottom:edge,left:edge,right:edge},margins:{top:50,bottom:50,left:90,right:90},shading:i===0?{type:ShadingType.CLEAR,fill:"E0EDEF"}:(j===1?{type:ShadingType.CLEAR,fill:"E2F2E7"}:undefined),children:[new Paragraph({keepNext:i===0,children:runs(i===0?"**"+c+"**":c)})]}))}))})};
const sec=(t,rows)=>[h(t),table(rows)];
const c=[
new Paragraph({spacing:{after:40},children:[new TextRun({text:"How this submission follows the exercise brief",font:F,bold:true,size:36,color:"0B4653"})]}),
p("Ram Dwivedi. Senior Product Manager exercise, December 2026."),
p("This checklist lists every question, constraint, and instruction in the exercise brief, and shows where each one is answered. **Memo** is “Ram Dwivedi_AI Review Readiness” (section names given). **Deck** is the presentation, by slide number. **Prototype** is the [Review Readiness Check](proto), also attached as “Review Readiness Check.html”, by tab. All data is synthetic."),
p("Deck slides. 1 Cover, 2 Recommendation, 3 Why requirements readiness, 4 Who it serves and what I assume, 5 Existing XYZ Req Corp features, 6 How it fits today’s work, 7 What the AI needs and the first release, 8 Test results, 9 Arden’s constraints, 10 The 90-day pilot, 11 Evals and guardrails, 12 From pilot to product, 13 Why XYZ Req Corp should invest, 14 What would change my recommendation, 15 Thank you, and the appendix with 16 Who sets the production bar, 17 How I would decide packaging, and 18 Problem A’s requirements."),

...sec("A. Assignment rules",[
["Recommend a scalable XYZ Req capability, not a custom solution or tool advice","Recommendation; §2, How it addresses Arden’s constraints","2, 9","Two business units served by configuration (unit rules panel), not custom code"],
["Choose exactly one problem and address it as presented, with no fourth problem","§1, Problem A","2, 3",NA],
["Explain how the chosen problem relates to the other two","§1, Why this problem; §4, What XYZ Req Corp would not build now","3, 13, 14",NA],
["Clearly state assumptions","§1, Evidence and assumptions; Appendix A","4","Test results, Limits of this test"],
["Show measurable value within 12 months","§3, timeline (months 4 to 12) and Measures of success","10, 12",NA],
["Use only synthetic or publicly available data","Header; §5","8","Header, “All data is synthetic”"],
["Describe which AI tools were used and how they influenced the work","§5, How I used AI","8","Quality record, Versions used (AI model)"]]),

...sec("B. Arden’s constraints and the shared customer constraints",[
["Formal design-control and risk-management processes","§2, constraints table; Appendix B","9","Prepare review (drafts only, safety-related label, hazard link)"],
["Important decisions reviewed, approved, attributable, and available for audits","§2, constraints table; §3, stop rules","9, 18","Quality record (decision log, item-by-item reviewer decisions, and review decisions with who, when, and why)"],
["Product data may contain sensitive intellectual property","§2, constraints table; What the IT and security assessment would review","9",NA],
["Teams and business units follow different workflows","§2, constraints table","9, 18","Prepare review, switch business unit"],
["The CIO wants a pilot running within 90 days","§3, timeline","10",NA],
["Quality leaders are concerned about unverified AI content, and AI output cannot be treated as correct","§2, Where people decide; §3, Evals and guardrails","9, 11","“Author to decide” gaps, no AI wording for safety items, cannot save until decided"],
["Engineers do not want another standalone tool or extra admin work","§2, The core workflow; constraints table","6, 9","Check runs in the review step, and the record fills in automatically"],
["Any solution requires a formal IT and security assessment","§2, What the IT and security assessment would review; §3, timeline","9, 10","Hidden-instruction test (RM-213)"],
["Leadership expects a measurable gain in development velocity","§3, Measures of success","10, 12",NA],
["Arden makes connected medical devices","§2, How AI contributes; §5","8","Header; connection-loss and data-access rules (RM-R3, RM-R4)"]]),

...sec("C. Problem A requirements",[
["Help engineers judge whether requirements are clear, complete, consistent, and ready for review","§2, The core workflow","6, 18","Prepare review"],
["Adapt to the applicable process (templates, terms, fields, workflows)","§2, constraints table","9, 18","Prepare review, unit rules panel, switch unit (RM-208)"],
["Preserve the author’s accountability","§2, constraints table and Where people decide","9, 18","Only the author edits or saves (INF-105); fields the author promises stay “To complete” until filled in"],
["Record how AI suggestions affected controlled content","§2, constraints table (Record of AI influence)","9, 18","Quality record, decision log and How AI affected the requirements"],
["Quality leaders can verify that required reviews and approvals were not bypassed","§2, constraints table","9, 18","Quality record, Required reviews and approvals (quality approval blocked while required fields are empty), item-by-item systems review (approve, send back, or reject each requirement), and Review decisions"]]),

...sec("D. Question 1. Which problem would you prioritize?",[
["Why this problem over the other two","§1, Why this problem","3",NA],
["Which users and stakeholders to prioritize","§1, Users and stakeholders","4",NA],
["Evidence and assumptions behind the decision","§1, Evidence and assumptions; Appendix A","4",NA],
["Uncertainties to investigate first","§1, What I would investigate first, and why; §3, What would change my recommendation","4, 14",NA],
["What to leave out of the initial scope","§1, What I would leave out at first","7",NA]]),

...sec("E. Question 2. What would you propose?",[
["How it fits into the user’s existing work","§2, The core workflow","6","Prepare review"],
["The core user experience or workflow","§2, The core workflow","6","Prepare review"],
["How AI contributes","§2, How AI contributes and what it needs","6, 7","Prepare review, AI suggestions"],
["What information or context the AI requires","§2, How AI contributes and what it needs","7","Prepare review, unit rules panel (rules, required fields, glossary), and the rule cited on each finding"],
["Where human review or decision-making is necessary","§2, Where people decide","6, 9","Edit, dismiss, and safety-related items"],
["How it addresses the enterprise constraints","§2, constraints table and IT and security review","9","Quality record"],
["Recognize where review, traceability, security, governance, process controls, or human accountability shape the product","§2; Appendix B, Quality and regulatory practices","9, 11, 18","Required fields and links, decision log, approvals table, review decisions"],
["What is included in and excluded from the first release","§2, First release","7",NA]]),

...sec("F. Question 3. How would you validate and deliver it?",[
["Most important discovery or validation activities","§3, timeline","10, 14",NA],
["How to evaluate the quality and safety of the AI experience","§3, Evals, production bar, and guardrails","11, 16","Test results"],
["Pilot scope and participants","§3, Pilot scope and participants","10, 12",NA],
["Measures of customer and business success","§3, Measures of success","10, 12",NA],
["Major risks, dependencies, or reasons to stop","§3, Risks, dependencies, and reasons to stop","10, 12, 14",NA],
["Approach to adoption and change management","§3, Adoption and change management","12",NA],
["What must be true to expand beyond the pilot","§3, What must be true to expand","12",NA]]),

...sec("G. Question 4. What is the commercial case?",[
["Customer segment and buyer","§4, Segment and buyer","13",NA],
["Contribution to retention, expansion, new customers, or differentiation","§4, Contribution to growth","13",NA],
["Commercial hypothesis and its assumptions","§4, Commercial hypothesis","13, 17",NA],
["Evidence to seek before a packaging or monetization decision","§4, Evidence before a packaging decision","17",NA],
["How to decide between core platform and separate offering","§4, Core or separate","13, 17",NA],
["The competing investment XYZ Req Corp would not make","§4, What XYZ Req Corp would not build now","13",NA],
["Commercial evidence possible within 90 days","§4, Evidence within 90 days","13",NA]]),

...sec("H. Question 5. Build something",[
["What I built","§5, What I built","6, 8","All four tabs"],
["Why I chose this artifact","§5, Why this artifact","8","Test results, Why I built this"],
["The product assumption it tested","§5, The assumption I tested","8","Test results, Assumption tested"],
["What I learned from building it","§5, What I learned","Not in the deck","Test results, What building it taught us"],
["How I assessed the quality of its output","§5, How I assessed quality","8","Test results, scores for each run"],
["Where it failed or required human judgment","§5, Where it failed or needed people","8","Test results, Limits of this test"],
["What I would test next","§5, What I would test next","8","Test results, What I would test next"]]),

...sec("I. Deliverables",[
["A document or presentation with the findings","The memo (Word and PDF)","The deck",NA],
["A link, recording, or files to demonstrate the artifact","Header, prototype link and attached file",'6, “Open the prototype” link',"Link and attached “Review Readiness Check.html”"],
["An optional appendix with supporting detail","Appendices A, B, and C","16, 17, 18",NA]]),
];
const doc=new Document({creator:"Ram Dwivedi",title:"How this submission follows the exercise brief",styles:{default:{document:{run:{font:F,size:19}}}},sections:[{properties:{page:{size:{width:12240,height:15840,orientation:PageOrientation.LANDSCAPE},margin:{top:900,bottom:800,left:1080,right:1080}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:["Ram Dwivedi  |  Brief coverage  |  Page ",PageNumber.CURRENT," of ",PageNumber.TOTAL_PAGES],font:F,size:16,color:"5B6B70"})]})]})},children:c}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(OUT,b);console.log(OUT)});
