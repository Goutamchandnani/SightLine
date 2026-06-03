import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import type { Lead, Stage } from "../types/lead";
import { Column } from "./Column";
import { LeadCard } from "./LeadCard";
import { useState } from "react";

const STAGES: Stage[] = [
  "Enquiry",
  "Quoted",
  "Survey Booked",
  "Ordered",
  "In Production",
  "Installed",
];

interface PipelineBoardProps {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  selectedLeadId: string | null;
  setSelectedLeadId: (id: string | null) => void;
}

export function PipelineBoard({ leads, setLeads, selectedLeadId, setSelectedLeadId }: PipelineBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const activeLead = activeId ? leads.find((l) => l.id === activeId) : null;

  function handleDragStart(event: { active: { id: string | number } }) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === active.id ? { ...lead, stage: over.id as Stage } : lead
      )
    );
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="pipeline-board">
        {STAGES.map((stage) => (
          <Column
            key={stage}
            stage={stage}
            leads={leads.filter((l) => l.stage === stage)}
            selectedLeadId={selectedLeadId}
            onSelectLead={(id) => setSelectedLeadId(id === selectedLeadId ? null : id)}
          />
        ))}
      </div>

      <DragOverlay>
        {activeLead ? (
          <LeadCard
            lead={activeLead}
            isSelected={false}
            onClick={() => {}}
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
