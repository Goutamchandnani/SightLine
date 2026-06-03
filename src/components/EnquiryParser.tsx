import { useState } from "react";
import type { ParsedEnquiry } from "../types/lead";
import { parseEnquiry } from "../lib/gemini";

export function EnquiryParser() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ParsedEnquiry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleParse() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const parsed = await parseEnquiry(text);
      setResult(parsed);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to parse enquiry. Check your API key.");
    } finally {
      setLoading(false);
    }
  }

  const urgencyConfig = {
    Low: { color: "#4ade80", bg: "rgba(34,197,94,0.12)", border: "rgba(34,197,94,0.3)" },
    Medium: { color: "#fbbf24", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)" },
    High: { color: "#f87171", bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)" },
  };

  return (
    <div className="ai-tab-content">
      <p className="ai-tab-description">
        Paste a raw customer enquiry message below. Gemini will extract structured lead data instantly.
      </p>

      <textarea
        id="enquiry-input"
        className="enquiry-textarea"
        placeholder="e.g. Hi, I'm looking for a double steel door for my kitchen extension. The opening is about 1800 x 2100mm. I'd love something in black with reeded glass — budget around £3–4k. We're hoping to have it fitted before Christmas..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
      />

      <button
        id="btn-parse-enquiry"
        className="btn btn--primary"
        onClick={handleParse}
        disabled={loading || !text.trim()}
      >
        {loading ? (
          <span className="btn__loading">
            <span className="spinner" />
            Parsing enquiry...
          </span>
        ) : (
          "Parse Enquiry"
        )}
      </button>

      {error && (
        <div className="ai-error">
          <span className="ai-error__icon">⚠</span>
          {error}
        </div>
      )}

      {result && (
        <div className="ai-output">
          <div className="ai-output__header">
            <span className="ai-output__label">Extracted Data</span>
            {result.urgencyScore && (
              <span
                style={{
                  padding: "2px 10px",
                  borderRadius: "999px",
                  fontSize: "11px",
                  fontWeight: 700,
                  background: urgencyConfig[result.urgencyScore]?.bg,
                  border: `1px solid ${urgencyConfig[result.urgencyScore]?.border}`,
                  color: urgencyConfig[result.urgencyScore]?.color,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {result.urgencyScore} Priority
              </span>
            )}
          </div>
          <div className="parsed-card">
            {[
              { label: "Door Type", value: result.doorType },
              { label: "Glass Preference", value: result.glassPref },
              { label: "Size", value: result.size },
              { label: "Budget", value: result.budget },
              { label: "Timeline", value: result.timeline },
            ].map(({ label, value }) =>
              value ? (
                <div key={label} className="parsed-row">
                  <span className="parsed-row__label">{label}</span>
                  <span className="parsed-row__value">{value}</span>
                </div>
              ) : null
            )}
            {result.summary && (
              <div className="parsed-summary">
                <span className="parsed-row__label">Summary</span>
                <p className="parsed-summary__text">{result.summary}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
