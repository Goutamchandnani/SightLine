import { useState } from "react";
import type { Lead } from "../types/lead";

interface SpecSheetProps {
  lead: Lead;
}

export function SpecSheet({ lead }: SpecSheetProps) {
  const [copied, setCopied] = useState(false);

  const lines = [
    `Customer:      ${lead.name}`,
    `Door Type:     ${lead.doorType}`,
    lead.ralColour ? `Colour:        ${lead.ralColour}` : null,
    lead.frameProfile ? `Frame Profile: ${lead.frameProfile}` : null,
    lead.handles ? `Handles:       ${lead.handles}` : null,
    `Installation:  ${lead.installation ? `Yes — ${lead.location ?? "TBC"}` : "No (Supply Only)"}`,
    `Est. Value:    £${lead.value.toLocaleString()}`,
    `Pipeline Stage:${lead.stage}`,
    lead.notes ? `Notes:         ${lead.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  async function handleCopy() {
    await navigator.clipboard.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="ai-tab-content">
      <p className="ai-tab-description">
        A clean spec summary ready to paste into a quote email or handover document.
      </p>

      <div className="ai-output">
        <div className="ai-output__header">
          <span className="ai-output__label">Spec Sheet — {lead.name}</span>
          <button
            id="btn-copy-spec"
            className={`btn btn--ghost btn--sm${copied ? " btn--copied" : ""}`}
            onClick={handleCopy}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="ai-output__content spec-content">{lines}</pre>
      </div>
    </div>
  );
}
