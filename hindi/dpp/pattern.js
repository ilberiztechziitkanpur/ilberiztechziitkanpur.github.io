window.NM_DPP_PATTERN = {
  ui: { title: "Hindi DPP", subject: "Hindi", storePrefix: "hindpp_", soundBase: "../../sounds/" },
  paper: "ICSE Hindi (Second Language, code 051)", duration: "3 hours (+15 min reading time, no writing)", marks: 80, internal: 20,
  dppSections: [
    { id: "mcq", full: "MCQs and objective items", short: "MCQ", sub: "Objective", icon: "checklist", noun: "MCQ" },
    { id: "short", full: "Short answers (extracts, unseen passage, grammar)", short: "Short", sub: "1–10 marks", icon: "short_text", noun: "short answer" },
    { id: "long", full: "Long answers (nibandh, patra)", short: "Long", sub: "7–15 marks", icon: "edit_note", noun: "long answer" }
  ],
  sections: [
    { name: "Section A · Language (compulsory)", marks: 40, items: [
      { q: "Q1", what: "Nibandh (composition, about 250 words): one of the given topics, including a picture or story topic", marks: 15 },
      { q: "Q2", what: "Patra: one formal or informal letter", marks: 7 },
      { q: "Q3", what: "Apathit gadyansh: unseen passage with questions", marks: 10 },
      { q: "Q4", what: "Vyakaran: grammar items (vilom, paryayvachi, muhavare, vakya parivartan, shuddh vartani and others)", marks: 8 }
    ] },
    { name: "Section B · Literature (attempt four questions)", marks: 40, items: [
      { q: "Q5–Q16", what: "Extract-based questions of 10 marks on Sahitya Sagar (stories and poems), Ekanki Sanchay and Naya Raasta", marks: 40 }
    ] }
  ],
  secMap: {
    mcq: "Semester 1 2022 objective paper, specimen objective items and grammar MCQs",
    short: "Section B extract questions, unseen-passage questions and written grammar items",
    long: "Nibandh and patra (Section A Q1 and Q2)"
  },
  marking: [
    "Nibandh: content, organisation and correct, fluent Hindi; keep to the word limit",
    "Patra: correct format (address, date, sambodhan, vishay for formal letters, closing) and content in the right tone",
    "Apathit gadyansh: answer in your own words from the passage",
    "Vyakaran: write the full correct word or sentence; spelling must be exact",
    "Section B: answer from the text, with the context of the extract where asked"
  ],
  timePerMark: 2.2,
  history: [
    { years: "2016–2020", pattern: "Section A (40) as today. Section B (40): questions on Sahitya Sagar, Ekanki Sanchay and Naya Raasta; older papers used texts that are no longer prescribed." },
    { years: "2021", pattern: "No board exam (COVID); no paper." },
    { years: "2022", pattern: "Two semesters. Semester 1: objective paper. Semester 2: written paper." },
    { years: "2023–2027", pattern: "Section A (40) + Section B (40, attempt four 10-mark questions) on the texts prescribed for Class X." }
  ],
  syllabus: {},
  sourcesNote: "Sources: ICSE board papers 2016–2026 (no exam 2021; 2022 = Semester 1 + 2), all official CISCE specimen papers of the last 10 years. Hindi text retyped in Unicode from the printed pages. Official answers from the CISCE Analysis of Pupil Performance and specimen marking schemes. Model nibandh and patra are written by us. Questions on texts no longer prescribed are left out. Improvement papers are not used."
};
