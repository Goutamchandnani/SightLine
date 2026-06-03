import { useState } from "react";
import type { Lead } from "./types/lead";
import { SAMPLE_LEADS } from "./data/sampleLeads";
import { PipelineBoard } from "./components/PipelineBoard";
import { ActionPanel } from "./components/ActionPanel";

export default function App() {
  const [leads, setLeads] = useState<Lead[]>(SAMPLE_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) ?? null;

  const totalPipelineValue = leads
    .filter((l) => l.stage !== "Installed")
    .reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="app-root">
      {/* Top Bar */}
      <header className="topbar">
        <div className="topbar__brand">
          <div className="topbar__logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <span className="topbar__company">SightLine</span>
            <span className="topbar__product">by Steel Door Company</span>
          </div>
        </div>

        <div className="topbar__stats">
          <div className="topbar__stat">
            <span className="topbar__stat-value">{leads.length}</span>
            <span className="topbar__stat-label">Active Leads</span>
          </div>
          <div className="topbar__divider" />
          <div className="topbar__stat">
            <span className="topbar__stat-value">£{totalPipelineValue.toLocaleString()}</span>
            <span className="topbar__stat-label">Pipeline Value</span>
          </div>
        </div>

        <div className="topbar__team">
          {["J", "J", "B"].map((initial, i) => (
            <div key={i} className="topbar__avatar" title={["Jack", "Jess", "Bart"][i]}>
              {initial}
            </div>
          ))}
        </div>
      </header>

      {/* Main Layout */}
      <main className="app-main">
        <div className="app-board">
          <PipelineBoard
            leads={leads}
            setLeads={setLeads}
            selectedLeadId={selectedLeadId}
            setSelectedLeadId={setSelectedLeadId}
          />
        </div>
        <aside className="app-panel">
          <ActionPanel lead={selectedLead} />
        </aside>
      </main>
    </div>
  );
}
