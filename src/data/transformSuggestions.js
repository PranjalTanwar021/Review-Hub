const CONFIDENCE_MAP = { high: 90, medium: 70, low: 45 };

function derivePriority(impactEstimate = "") {
  const first = impactEstimate.split(":")[0]?.trim().toLowerCase();
  if (first === "high" || first === "medium" || first === "low") return first;
  return "medium";
}

export function transformSuggestions(rawSuggestions) {
  if (!Array.isArray(rawSuggestions)) {
    console.warn("transformSuggestions: expected an array, got", rawSuggestions);
    return [];
  }
  return rawSuggestions.map((s) => ({
    id: s.id,
    title: s.title,
    reason: s.issue,
    file: s.codePatch?.file || s.affectedPage || "—",
    confidence: CONFIDENCE_MAP[s.confidence] ?? 60,
    priority: derivePriority(s.impactEstimate),
    tag: (s.category || "general").toUpperCase(),
    status: "pending",
    why: s.recommendation,
    patch: s.codePatch?.code || "",
  }));
}
