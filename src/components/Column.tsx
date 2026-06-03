import { useDroppable } from "@dnd-kit/core";
import type { Lead, Stage } from "../types/lead";
import { LeadCard } from "./LeadCard";

interface ColumnProps {
  stage: Stage;
  leads: Lead[];
  selectedLeadId: string | null;
  onSelectLead: (id: string) => void;
}

const STAGE_COLORS: Record<Stage, string> = {
  Enquiry: "#4a9ebb",
  Quoted: "#7c6bbf",
  "Survey Booked": "#bf7c6b",
  Ordered: "#bf9d6b",
  "In Production": "#6bbfb0",
  Installed: "#6bbf7c",
};

export function Column({ stage, leads, selectedLeadId, onSelectLead }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });

  const totalValue = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <div
      ref={setNodeRef}
      className={`pipeline-column${isOver ? " pipeline-column--over" : ""}`}
      style={{ "--stage-color": STAGE_COLORS[stage] } as React.CSSProperties}
    >
      <div className="pipeline-column__header">
        <div className="pipeline-column__title-row">
          <span
            className="pipeline-column__dot"
            style={{ background: STAGE_COLORS[stage] }}
          />
          <span className="pipeline-column__title">{stage}</span>
          <span className="pipeline-column__count">{leads.length}</span>
        </div>
        {leads.length > 0 && (
          <span className="pipeline-column__value">
            £{totalValue.toLocaleString()}
          </span>
        )}
      </div>

      <div className="pipeline-column__cards">
        {leads.length === 0 ? (
          <div className="pipeline-column__empty">Drop cards here</div>
        ) : (
          leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              isSelected={lead.id === selectedLeadId}
              onClick={() => onSelectLead(lead.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
