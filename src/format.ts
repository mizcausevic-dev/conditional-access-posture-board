import type { FindingSeverity, PostureReport } from "./types.js";

const SEVERITY_LABEL: Record<FindingSeverity, string> = {
  high: "🔴 high",
  medium: "🟠 medium",
  low: "🟡 low",
  info: "ℹ️ info"
};

const SEVERITY_RANK: Record<FindingSeverity, number> = {
  high: 0,
  medium: 1,
  low: 2,
  info: 3
};

export function toMarkdown(report: PostureReport): string {
  const lines: string[] = [];
  lines.push(report.ok ? "# Conditional Access posture ✅" : "# Conditional Access posture ❌");
  lines.push("");
  lines.push(`Generated: \`${report.generatedAt}\``);
  lines.push("");
  lines.push("## Coverage");
  lines.push("");
  lines.push(`- Policy bundles: **${report.bundles}**`);
  lines.push(`- Current bundles: **${report.currentBundles}**`);
  lines.push(`- Gaps: **${report.gaps}**`);
  lines.push(`- Blocking gaps: **${report.blockingGaps}**`);
  lines.push(`- Device gaps: **${report.deviceGaps}**`);
  lines.push(`- Risk gaps: **${report.riskGaps}**`);

  const ranked = [...report.findingsList].sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
  if (ranked.length > 0) {
    lines.push("");
    lines.push(`## Findings (${ranked.length})`);
    lines.push("");
    lines.push("| severity | code | subject | message |");
    lines.push("|---|---|---|---|");
    for (const finding of ranked) {
      lines.push(
        `| ${SEVERITY_LABEL[finding.severity]} | \`${finding.code}\` | ${finding.subjectName ?? finding.subject} | ${finding.message} |`
      );
    }
  } else {
    lines.push("");
    lines.push("No findings.");
  }

  return lines.join("\n");
}

export function toSummary(report: PostureReport): string {
  const counts: Record<FindingSeverity, number> = { high: 0, medium: 0, low: 0, info: 0 };
  for (const finding of report.findingsList) counts[finding.severity] += 1;
  return `${report.bundles} bundles · ${report.gaps} gaps · ${counts.high} high-severity findings · ${counts.medium} medium-severity findings (${report.ok ? "ok" : "fail"})`;
}
