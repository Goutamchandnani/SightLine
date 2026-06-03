import { useDraggable } from "@dnd-kit/core";
import type { Lead } from "../types/lead";
import { UrgencyBadge } from "./UrgencyBadge";

interface LeadCardProps {
  lead: Lead;
  isSelected: boolean;
  onClick: () => void;
}

export function LeadCard({ lead, isSelected, onClick }: LeadCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: lead.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;


  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={onClick}
      className={`lead-card${isSelected ? " lead-card--selected" : ""}${isDragging ? " lead-card--dragging" : ""}`}
    >
      <div className="lead-card__header">
        <span className="lead-card__name">{lead.name}</span>
        <UrgencyBadge lastContactDate={lead.lastContactDate} />
      </div>
      <p className="lead-card__door-type">{lead.doorType}</p>
      <div className="lead-card__footer">
        <span className="lead-card__value">~£{lead.value.toLocaleString()}</span>
        {lead.location && (
          <span className="lead-card__location">{lead.location}</span>
        )}
      </div>
      {isSelected && <div className="lead-card__selected-indicator" />}
    </div>
  );
}
