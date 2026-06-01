const caseModel = {
  student: {
    name: "Jordan M.",
    id: "STU-4421",
    course: "ENGL 2201",
    assignment: "Essay 3",
    submittedAt: "May 29, 2026 · 11:58 PM"
  },
  analysis: {
    similarityScore: 74,
    aiConfidence: "medium",
    sources: [
      { name: "Wikipedia · Romanticism", match: 31 },
      { name: "SparkNotes · Keats", match: 22 },
      { name: "Prior submission (Essay 1)", match: 12 }
    ],
    explanation: null
  },
  writingProfile: {
    submissions: [],
    driftIndicators: [
      { label: "Sentence length", delta: 0 },
      { label: "Vocab complexity", delta: 0 },
      { label: "Passive voice use", delta: 0 },
      { label: "Citation pattern", delta: 0 }
    ]
  },
  auditTrail: [
  { time: "May 29 · 11:59 PM", actor: "AI", text: "Case created. Awaiting submission upload and analysis." }],
};

export default caseModel;