import { useState } from "react";
import type { Lead } from "../types/lead";
import { draftFollowUp } from "../lib/gemini";

interface FollowUpDraftProps {
  lead: Lead;
}

export function FollowUpDraft({ lead }: FollowUpDraftProps) {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    setOutput("");
    try {
      const result = await draftFollowUp(lead);
      setOutput(result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="ai-tab-content">
      <p className="ai-tab-description">
        Generate a personalised follow-up email for <strong>{lead.name.split(" ")[0]}</strong> based on their pipeline stage and history.
      </p>

      <button
        id="btn-generate-followup"
        className="btn btn--primary"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <span className="btn__loading">
            <span className="spinner" />
            Drafting email...
          </span>
        ) : (
          "Draft Follow-Up Email"
        )}
      </button>

      {error && (
        <div className="ai-error">
          <span className="ai-error__icon">⚠</span>
          {error}
        </div>
      )}

      {output && (
        <div className="ai-output">
          <div className="ai-output__header">
            <span className="ai-output__label">Draft Email</span>
            <button
              id="btn-copy-followup"
              className={`btn btn--ghost btn--sm${copied ? " btn--copied" : ""}`}
              onClick={handleCopy}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="ai-output__content">{output}</pre>
        </div>
      )}
    </div>
  );
}
