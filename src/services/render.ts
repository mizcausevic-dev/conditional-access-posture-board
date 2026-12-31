// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  controlGaps,
  exceptionPosture,
  payload,
  policyLane,
  summary,
  verification
} from "./conditionalAccessPostureBoardService.js";

const defaultHeading =
  "Conditional Access policy drift, admin exclusions, and device/risk posture that stay operator-readable.";

const pageMeta: Record<string, { heading: string; description: string }> = {
  "/": {
    heading: defaultHeading,
    description: "Conditional Access posture on synthetic sample data: gaps, admin exclusions, device trust and sign-in risk coverage in one view."
  },
  "/policy-lane": {
    heading: "Conditional Access policy lanes: owner, status and next action.",
    description: "Policy lanes with owner, status, related findings and next remediation action, built on synthetic sample data."
  },
  "/control-gaps": {
    heading: "Conditional Access control gaps by severity, owner and resource.",
    description: "Control gaps listed by severity, owner, control family and subject, built on synthetic sample data."
  },
  "/exception-posture": {
    heading: "Exception packets: readiness, blockers and remediation windows.",
    description: "Exception packets with completeness score, blocker, status and next checkpoint, built on synthetic sample data."
  },
  "/verification": {
    heading: "What this Conditional Access board verifies.",
    description: "What the Conditional Access Posture Board checks and what its synthetic sample data does not contain."
  },
  "/docs": {
    heading: "Routes, API files and CLI for the Conditional Access board.",
    description: "Routes, static JSON files and the offline command line analyzer for the Conditional Access Posture Board."
  },
  "/404": {
    heading: "Page not found.",
    description: "The requested page does not exist on the Conditional Access Posture Board."
  }
};

function layout(title: string, active: string, body: string) {
  const page = pageMeta[active];
  const nav = [
    { href: "/", label: "Overview" },
    { href: "/policy-lane", label: "Policy Lane" },
    { href: "/control-gaps", label: "Control Gaps" },
    { href: "/exception-posture", label: "Exception Posture" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ];

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${page.description}" />
    ${active === "/404" ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="https://access.kineticgain.com${active === "/" ? "/" : `${active}/`}" />`}
    <link rel="icon" href="data:," />
    <style>
      :root{
        --bg:#070a0f; --panel:#0b1220; --panel2:#0a1426;
        --line:rgba(120,255,170,.18); --line2:rgba(120,255,170,.10);
        --text:#e9f3ff; --muted:rgba(233,243,255,.72); --muted2:rgba(233,243,255,.55);
        --bert:#37ff8b; --bert2:#19c7ff;
        --warn:#ffcc66; --bad:#ff5c7a; --good:#37ff8b; --plum:#b88cff;
        --shadow: 0 18px 60px rgba(0,0,0,.55);
        --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        --sans: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
      }
      *{box-sizing:border-box}
      html,body{height:100%}
      body{
        margin:0; font-family:var(--sans); color:var(--text);
        background:
          radial-gradient(1200px 600px at 20% -10%, rgba(55,255,139,.18), transparent 60%),
          radial-gradient(900px 520px at 90% 0%, rgba(25,199,255,.16), transparent 55%),
          radial-gradient(1000px 600px at 50% 110%, rgba(55,255,139,.10), transparent 60%),
          linear-gradient(180deg, #05070c 0%, #070a0f 35%, #05070c 100%);
        overflow-x:hidden;
      }
      .grid-bg{
        position:fixed; inset:0; pointer-events:none; opacity:.12; z-index:-1;
        background-image:
          linear-gradient(to right, rgba(55,255,139,.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(55,255,139,.10) 1px, transparent 1px);
        background-size: 46px 46px;
        mask-image: radial-gradient(900px 600px at 40% 10%, #000 60%, transparent 100%);
      }
      .wrap{max-width:1280px; margin:0 auto; padding:24px 22px 80px}
      .topbar{
        display:flex; justify-content:space-between; align-items:flex-start; gap:14px;
        border-bottom:1px solid var(--line2); padding-bottom:14px; margin-bottom:22px;
        font-family:var(--mono); font-size:11px; letter-spacing:.16em; color:var(--muted);
        text-transform:uppercase;
      }
      .topbar .left{color:var(--bert)}
      .topbar .right{text-align:right; color:var(--muted)}
      .topbar .right div{margin-bottom:4px}
      .herorow{display:grid; grid-template-columns: 1.5fr .9fr; gap:18px}
      @media (max-width:1000px){.herorow{grid-template-columns:1fr}}
      .hero{
        background: linear-gradient(180deg, rgba(11,18,32,.95), rgba(8,14,26,.92));
        border:1px solid var(--line); border-radius:22px; padding:28px 28px 24px;
        box-shadow: var(--shadow); position:relative; overflow:hidden;
        border-top:2px solid var(--bert2);
      }
      .hero h1{ font-size:64px; line-height:.95; margin:0 0 18px; letter-spacing:-.5px; font-weight:800; }
      @media (max-width:700px){.hero h1{font-size:42px}}
      .hero p{color:var(--muted); font-size:15px; line-height:1.55; max-width:680px; margin:0 0 18px}
      .chiprow{display:flex; flex-wrap:wrap; gap:8px}
      .meta-chip{
        font-family:var(--mono); font-size:11px; color:var(--muted);
        padding:7px 12px; border-radius:999px; border:1px solid var(--line);
        background:rgba(6,10,18,.4);
      }
      .navrow{display:flex; flex-wrap:wrap; gap:10px; margin-top:18px}
      .navchip{
        font-family:var(--mono); font-size:12px; color:var(--muted);
        padding:10px 14px; border-radius:999px; border:1px solid var(--line);
        background:rgba(6,10,18,.4); text-decoration:none;
      }
      .navchip.active{color:#071017;background:linear-gradient(135deg,var(--bert),var(--bert2));font-weight:700}
      .side{display:flex; flex-direction:column; gap:14px}
      .bluf{
        border:1px solid var(--warn); border-left:4px solid var(--warn);
        background: linear-gradient(180deg, rgba(255,204,102,.06), rgba(11,18,32,.92));
        border-radius:14px; padding:16px 18px;
      }
      .bluf .lbl, .corr .lbl{font-family:var(--mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase}
      .bluf .lbl{color:var(--warn)} .corr .lbl{color:var(--bert)}
      .bluf p, .corr p{color:var(--muted); font-size:13.5px; line-height:1.55; margin:6px 0 0}
      .corr{
        border:1px solid var(--bert); border-left:4px solid var(--bert);
        background: linear-gradient(180deg, rgba(55,255,139,.06), rgba(11,18,32,.92));
        border-radius:14px; padding:16px 18px;
      }
      .section{margin-top:34px}
      .sh{
        display:flex; justify-content:space-between; align-items:baseline; gap:14px;
        padding-bottom:10px; border-bottom:1px solid var(--line2); margin-bottom:14px;
      }
      .sh h2{margin:0; font-size:24px; font-weight:600; letter-spacing:-.2px}
      .sh .note{font-family:var(--mono); font-size:11px; color:var(--muted2); letter-spacing:.16em; text-transform:uppercase}
      .kpis{display:grid; grid-template-columns: repeat(6, 1fr); gap:12px}
      @media (max-width:1100px){.kpis{grid-template-columns: repeat(3, 1fr)}}
      @media (max-width:640px){.kpis{grid-template-columns: repeat(2, 1fr)}}
      .kpi{
        border:1px solid var(--line); border-radius:14px; padding:14px 14px 12px;
        background: linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65));
        position:relative; overflow:hidden;
      }
      .kpi .v{font-family:var(--mono); font-size:26px; font-weight:600; letter-spacing:-.5px}
      .kpi .lbl{font-family:var(--mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); margin-top:6px}
      .kpi .h{font-size:12px; color:var(--muted); line-height:1.45; margin-top:8px}
      .green .v{color:var(--good)} .amber .v{color:var(--warn)} .cyan .v{color:var(--bert2)} .red .v{color:var(--bad)} .plum .v{color:var(--plum)}
      .stack{display:grid; grid-template-columns: repeat(3,1fr); gap:12px}
      @media (max-width:1100px){.stack{grid-template-columns: repeat(2,1fr)}}
      @media (max-width:640px){.stack{grid-template-columns: 1fr}}
      .src{
        border:1px solid var(--line); border-radius:16px; padding:16px;
        background: linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65));
      }
      .src .src-name{font-family:var(--mono); font-size:11px; color:var(--bert); letter-spacing:.2em; text-transform:uppercase}
      .src .src-tit{margin:8px 0 6px; font-size:17px; font-weight:600}
      .src p{margin:0; font-size:13px; color:var(--muted); line-height:1.55}
      .ttbl{
        width:100%; border-collapse:separate; border-spacing:0;
        border:1px solid var(--line); border-radius:14px; overflow:hidden;
      }
      .ttbl th, .ttbl td{padding:13px 14px; text-align:left; font-size:13.5px; vertical-align:top}
      .ttbl thead th{
        font-family:var(--mono); font-size:11px; letter-spacing:.16em; text-transform:uppercase;
        color:var(--muted2); border-bottom:1px solid var(--line); background:rgba(11,18,32,.5);
      }
      .ttbl tbody tr:hover{background:rgba(55,255,139,.03)}
      .ttbl td, .ttbl td *{color:var(--muted)}
      .ttbl b{color:var(--text)}
      .st{font-family:var(--mono); font-size:10px; padding:4px 9px; border-radius:6px; letter-spacing:.1em; text-transform:uppercase; border:1px solid currentColor; display:inline-block}
      .st.red{color:var(--bad)} .st.yellow{color:var(--warn)} .st.green{color:var(--good)} .st.info{color:var(--bert2)}
      .board{display:grid; grid-template-columns: repeat(3,1fr); gap:14px}
      @media (max-width:1000px){.board{grid-template-columns: 1fr}}
      .pcard{
        border:1px solid var(--line); border-radius:16px; padding:18px 20px;
        background: linear-gradient(180deg, rgba(11,18,32,.85), rgba(8,14,26,.65));
        display:flex; flex-direction:column;
      }
      .pcard .ptop{display:flex; justify-content:space-between; align-items:center; margin-bottom:8px}
      .pcard .pnum{font-family:var(--mono); font-size:22px; font-weight:600; color:var(--bert)}
      .pcard .ppri{font-family:var(--mono); font-size:10px; padding:5px 10px; border-radius:999px; border:1px solid var(--line); color:var(--bert); letter-spacing:.14em; background:rgba(55,255,139,.06)}
      .pcard h3{margin:6px 0 8px; font-size:19px; font-weight:600}
      .pcard .pdesc{font-size:13.5px; color:var(--muted); line-height:1.55; margin:0 0 14px}
      .pcard ul.check{list-style:none; padding:0; margin:0 0 14px}
      .pcard ul.check li{display:grid; grid-template-columns: 18px 1fr; gap:10px; padding:6px 0; font-size:13.5px; color:var(--muted); line-height:1.45}
      .pcard ul.check li:before{content:""; width:14px; height:14px; border:1px solid var(--line); border-radius:3px; background:rgba(6,10,18,.4); margin-top:3px;}
      .footer{
        margin-top:30px; padding-top:14px; border-top:1px dashed var(--line2);
        display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;
        font-family:var(--mono); font-size:11px; color:var(--muted2); letter-spacing:.08em;
      }
      a{color:inherit}
      @media (max-width:900px){.ttbl{display:block; overflow-x:auto}}
      .herorow>*{min-width:0} code{overflow-wrap:anywhere}
      code{font-family:var(--mono); font-size:12px; color:var(--bert2); background:rgba(25,199,255,.08); padding:1px 6px; border-radius:5px; border:1px solid rgba(25,199,255,.18);}
    </style>
  </head>
  <body>
    <div class="grid-bg"></div>
    <div class="wrap">
      <div class="topbar">
        <div class="left">Kinetic Gain · Conditional Access Posture Board</div>
        <div class="right">
          <div>synthetic policy exports · gap packets</div>
          <div>entra conditional access · device trust · sign-in risk</div>
        </div>
      </div>
      <div class="herorow">
        <section class="hero">
          <div class="chiprow">
            <span class="meta-chip">Microsoft Entra Conditional Access</span>
            <span class="meta-chip">Synthetic policy snapshots + exception exports</span>
          </div>
          <h1>${page.heading}</h1>
          <p>This control plane turns Conditional Access snapshots into one identity-governance surface: report-only admin policies, exclusion sprawl, device-trust gaps, missing sign-in risk coverage, weak session controls, and the remediation packets needed before audit or incident windows drift.</p>
          <div class="navrow">
            ${nav.map((link) => `<a class="navchip${active === link.href ? " active" : ""}" href="${link.href}">${link.label}</a>`).join("")}
          </div>
        </section>
        <aside class="side">
          <div class="bluf">
            <div class="lbl">Scope</div>
            <p><strong>Conditional Access, identity protection, and tenant-governance operations for platform, IAM, and security teams.</strong><br />Audit-safe visibility into policy enforcement, exclusions, device trust, and app-targeting posture without exposing tenant credentials.</p>
          </div>
          <div class="corr">
            <div class="lbl">Proof Layer</div>
            <p><strong>Offline posture analyzer + CLI + dashboard surface.</strong><br />This repo includes a reusable analyzer that reads Conditional Access exports and turns them into owner, control-gap, and remediation packets.</p>
          </div>
          <div class="corr">
            <div class="lbl">Next step</div>
            <p><strong>Need a Conditional Access review?</strong><br /><a href="https://kineticgain.com/contact/">Contact Kinetic Gain</a> · <a href="https://github.com/mizcausevic-dev/conditional-access-posture-board">Source on GitHub</a></p>
          </div>
        </aside>
      </div>
      ${body}
      <div class="footer">
        <div>conditional-access-posture-board · synthetic sample data only</div>
        <div><a href="https://kineticgain.com/">Kinetic Gain</a> · <a href="https://kineticgain.com/contact/">Contact us</a></div>
        <div>routes: / · /policy-lane · /control-gaps · /exception-posture · /verification · /docs</div>
      </div>
    </div>
  </body>
</html>`;
}

function severityClass(value: string) {
  if (value === "high" || value === "red") return "red";
  if (value === "medium" || value === "yellow") return "yellow";
  if (value === "green" || value === "low") return "green";
  return "info";
}

export function renderOverview() {
  const metrics = summary();
  return layout(
    "Conditional Access Posture Board",
    "/",
    `<section class="section">
        <div class="sh"><h2>Operator Snapshot</h2><div class="note">policy enforcement · exclusions · device trust · risk coverage</div></div>
        <div class="kpis">
          <div class="kpi cyan"><div class="v">${metrics.bundles}</div><div class="lbl">policy bundles</div><div class="h">Synthetic Conditional Access bundles across workforce and privileged-admin scopes.</div></div>
          <div class="kpi green"><div class="v">${metrics.currentBundles}</div><div class="lbl">current bundles</div><div class="h">Snapshots fresh enough to trust for enforcement and audit decisions.</div></div>
          <div class="kpi plum"><div class="v">${metrics.gaps}</div><div class="lbl">gaps</div><div class="h">Observed control deviations across policy, device, risk, session, and app targeting.</div></div>
          <div class="kpi red"><div class="v">${metrics.blockingGaps}</div><div class="lbl">blocking gaps</div><div class="h">Control changes actively weakening the expected Conditional Access posture.</div></div>
          <div class="kpi amber"><div class="v">${metrics.deviceGaps}</div><div class="lbl">device gaps</div><div class="h">Compliant-device enforcement or unmanaged endpoint gates still missing.</div></div>
          <div class="kpi red"><div class="v">${metrics.riskGaps}</div><div class="lbl">risk gaps</div><div class="h">Sign-in risk coverage that needs repair before the policy set is called healthy.</div></div>
        </div>
      </section>
      <section class="section">
        <div class="sh"><h2>Why operators care</h2><div class="note">conditional access</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">guardrails first</div><div class="src-tit">Repair the posture before certifying the tenant</div><p>${metrics.recommendation}</p></div>
          <div class="src"><div class="src-name">control evidence</div><div class="src-tit">Turn policy bundles into operator proof</div><p>Every lane stays tied to owner, control family, resource path, and the next concrete remediation move.</p></div>
        </div>
      </section>`
  );
}

export function renderPolicyLane() {
  return layout(
    "Conditional Access Posture Board — Policy Lane",
    "/policy-lane",
    `<section class="section">
        <div class="sh"><h2>Policy Lane</h2><div class="note">owner · focus · next action</div></div>
        <table class="ttbl" tabindex="0">
          <thead>
            <tr>
              <th>Policy lane</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Related findings</th>
              <th>Focus</th>
              <th>Next action</th>
            </tr>
          </thead>
          <tbody>
            ${policyLane()
              .map(
                (lane) => `<tr>
                    <td><b>${lane.lane}</b><br />${lane.note}</td>
                    <td>${lane.owner}</td>
                    <td><span class="st ${severityClass(lane.status)}">${lane.status}</span></td>
                    <td>${lane.relatedFindings}</td>
                    <td>${lane.focus}</td>
                    <td>${lane.nextAction}</td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderControlGaps() {
  return layout(
    "Conditional Access Posture Board — Control Gaps",
    "/control-gaps",
    `<section class="section">
        <div class="sh"><h2>Control Gaps</h2><div class="note">${controlGaps().length} findings · severity · owner · resource</div></div>
        <table class="ttbl" tabindex="0">
          <thead>
            <tr>
              <th>Risk</th>
              <th>Owner</th>
              <th>Control family</th>
              <th>Subject</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            ${controlGaps()
              .map(
                (finding) => `<tr>
                    <td><span class="st ${severityClass(finding.severity)}">${finding.severity}</span><br /><b>${finding.code}</b></td>
                    <td>${finding.owner}</td>
                    <td>${finding.controlFamily ?? "—"}</td>
                    <td>${finding.subjectName ?? finding.subject}</td>
                    <td>${finding.message}</td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderExceptionPosture() {
  return layout(
    "Conditional Access Posture Board — Exception Posture",
    "/exception-posture",
    `<section class="section">
        <div class="sh"><h2>Exception Posture</h2><div class="note">packet readiness · blocker · launch window</div></div>
        <div class="board">
          ${exceptionPosture()
            .map(
              (packet) => `<article class="pcard">
                  <div class="ptop">
                    <div class="pnum">${packet.completenessScore}%</div>
                    <div class="ppri">${packet.owner}</div>
                  </div>
                  <h3>${packet.lane}</h3>
                  <p class="pdesc">${packet.decisionNote}</p>
                  <ul class="check">
                    <li>${packet.blocker}</li>
                    <li>${packet.launchWindowHours} hours to the next remediation checkpoint</li>
                    <li>Status: <span class="st ${severityClass(packet.status)}">${packet.status}</span></li>
                  </ul>
                  <div class="pfoot"><code>${packet.packetId}</code></div>
                </article>`
            )
            .join("")}
        </div>
      </section>`
  );
}

export function renderVerification() {
  return layout(
    "Conditional Access Posture Board — Verification",
    "/verification",
    `<section class="section">
        <div class="sh"><h2>Verification</h2><div class="note">operator-safe claims only</div></div>
        <div class="stack">
          ${verification()
            .map(
              (item, index) => `<div class="src"><div class="src-name">verification ${index + 1}</div><div class="src-tit">${item}</div><p>This surface is built to stay honest about offline exports, synthetic sample data, and real Conditional Access posture.</p></div>`
            )
            .join("")}
        </div>
      </section>`
  );
}

export function renderDocs() {
  return layout(
    "Conditional Access Posture Board — Docs",
    "/docs",
    `<section class="section">
        <div class="sh"><h2>Docs</h2><div class="note">routes · cli · api</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">routes</div><div class="src-tit">Public control surface</div><p><code>/</code>, <code>/policy-lane</code>, <code>/control-gaps</code>, <code>/exception-posture</code>, <code>/verification</code>, <code>/docs</code></p></div>
          <div class="src"><div class="src-name">api</div><div class="src-tit">Structured payloads</div><p>${["/api/dashboard/summary.json", "/api/policy-lane.json", "/api/control-gaps.json", "/api/exception-posture.json", "/api/verification.json", "/api/sample.json"].map((path) => `<a href="${path}"><code>${path}</code></a>`).join(", ")}</p></div>
          <div class="src"><div class="src-name">cli</div><div class="src-tit">Offline Conditional Access analysis</div><p>From a clone of the repository, run <code>npm ci</code> and <code>npm run build</code>, then <code>node dist/cli.js fixtures/conditional-access-posture.json --format summary</code> to print the posture the dashboard shows.</p></div>
        </div>
      </section>`
  );
}

export function renderNotFound() {
  return layout(
    "Page not found | Conditional Access Posture Board",
    "/404",
    `<section class="section">
        <div class="sh"><h2>That address is not on this site</h2></div>
        <p><a href="/">Back to the overview</a></p>
      </section>`
  );
}

export function renderSample() {
  return JSON.stringify(payload(), null, 2);
}
