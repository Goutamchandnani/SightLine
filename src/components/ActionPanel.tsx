import { useState } from "react";
import type { Lead } from "../types/lead";
import { FollowUpDraft } from "./FollowUpDraft";
import { EnquiryParser } from "./EnquiryParser";
import { SpecSheet } from "./SpecSheet";
import { UrgencyBadge } from "./UrgencyBadge";

type Tab = "followup" | "enquiry" | "spec";

interface ActionPanelProps {
  lead: Lead | null;
}

const TABS: { id: Tab; label: string }[] = [
  { id: "followup", label: "Follow-Up Email" },
  { id: "enquiry", label: "Parse Enquiry" },
  { id: "spec", label: "Spec Sheet" },
];

export function ActionPanel({ lead }: ActionPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("followup");

  if (!lead) {
    return (
      <div className="action-panel action-panel--empty">
        <div className="action-panel__empty-state">
          <div className="action-panel__empty-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
          </div>
          <p className="action-panel__empty-title">No lead selected</p>
          <p className="action-panel__empty-sub">Click a card on the pipeline to load AI actions</p>
        </div>
      </div>
    );
  }

  return (
    <div className="action-panel">
      {/* Lead Header */}
      <div className="action-panel__lead-header">
        <div className="action-panel__lead-info">
          <div className="action-panel__lead-avatar">
            {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div>
            <p className="action-panel__lead-name">{lead.name}</p>
            <p className="action-panel__lead-door">{lead.doorType}</p>
          </div>
        </div>
        <div className="action-panel__lead-meta">
          <span className="action-panel__lead-value">£{lead.value.toLocaleString()}</span>
          <UrgencyBadge lastContactDate={lead.lastContactDate} />
        </div>
      </div>

      {/* Stage pill */}
      <div className="action-panel__stage-row">
        <span className="action-panel__stage-label">Pipeline Stage</span>
        <span className="action-panel__stage-pill">{lead.stage}</span>
      </div>

      {/* Tabs */}
      <div className="action-panel__tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className={`action-panel__tab${activeTab === tab.id ? " action-panel__tab--active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="action-panel__content">
        {activeTab === "followup" && <FollowUpDraft lead={lead} />}
        {activeTab === "enquiry" && <EnquiryParser />}
        {activeTab === "spec" && <SpecSheet lead={lead} />}
      </div>
    </div>
  );
}
