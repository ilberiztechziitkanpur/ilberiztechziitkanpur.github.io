window.NM_DPP_PATTERN = {
  ui: { title: "English DPP", subject: "English", storePrefix: "engdpp_", soundBase: "../../sounds/" },
  paper: "ICSE English: Paper 1 English Language (011) and Paper 2 Literature in English (012)", duration: "2 hours each (+15 min reading time, no writing)", marks: 160, internal: 40,
  dppSections: [
    { id: "mcq", full: "MCQs and objective items", short: "MCQ", sub: "Objective", icon: "checklist", noun: "MCQ" },
    { id: "short", full: "Short answers (extracts, comprehension, grammar)", short: "Short", sub: "1–4 marks", icon: "short_text", noun: "short answer" },
    { id: "long", full: "Long answers (composition, letter, notice, email, summary)", short: "Long", sub: "5+ marks", icon: "edit_note", noun: "long answer" }
  ],
  sections: [
    { name: "Paper 1 · English Language (80 marks)", marks: 80, items: [
      { q: "Q1", what: "Composition (300–350 words): one of five topics: narrative, descriptive, argumentative, story, picture", marks: 20 },
      { q: "Q2", what: "Letter: one formal or informal letter", marks: 10 },
      { q: "Q3", what: "Notice and email on the same situation", marks: 10 },
      { q: "Q4", what: "Unseen comprehension: vocabulary, short questions, MCQs and a summary", marks: 20 },
      { q: "Q5", what: "Grammar: verb forms, prepositions, joining sentences, transformation", marks: 20 }
    ] },
    { name: "Paper 2 · Literature in English (80 marks)", marks: 80, items: [
      { q: "Q1", what: "16 MCQs on the drama, poems and short stories", marks: 16 },
      { q: "Section A–C", what: "Extract questions (16 marks each) on Julius Caesar, Treasure Chest poems and short stories; attempt the required number", marks: 64 }
    ] }
  ],
  secMap: {
    mcq: "Literature Q1 MCQs, reading-comprehension MCQs, grammar MCQs (2024 onwards), Semester 1 2022, specimens and CFPQ",
    short: "Literature extract questions, comprehension questions, written grammar items",
    long: "Composition, letter, notice, email, summary and older long literature answers"
  },
  marking: [
    "Composition: content and relevance, organisation, expression and accuracy of language; keep to the word limit",
    "Letter: correct format (address, date, salutation, subject for formal letters, closing) and content in the right tone",
    "Notice: boxed, title, date, all the details, issuing authority; email: To, Subject, and short, clear content",
    "Comprehension answers in your own words; summary within the word limit",
    "Grammar: write the full correct sentence or word exactly; one error loses the mark",
    "Literature: answer from the text, with quotes where useful and the context of the extract"
  ],
  timePerMark: 1.5,
  history: [
    { years: "2016–2020", pattern: "Language: composition, letter, notice + email (from 2019), comprehension, grammar. Literature: essay-type questions on The Merchant of Venice / Julius Caesar and Treasure Trove texts." },
    { years: "2021", pattern: "No board exam (COVID); no paper." },
    { years: "2022", pattern: "Two semesters. Semester 1: objective papers. Semester 2: written papers." },
    { years: "2023–2024", pattern: "Language as before, grammar partly MCQ. Literature: Q1 MCQs plus extract questions (Treasure Trove texts)." },
    { years: "2025–2027", pattern: "Literature on Julius Caesar Acts III–V and the Treasure Chest Class X poems and stories: Q1 MCQs plus 16-mark extract questions. Language unchanged." }
  ],
  syllabus: {},
  sourcesNote: "Sources: ICSE board papers 2016–2026 (no exam 2021; 2022 = Semester 1 + 2), all official CISCE specimen papers of the last 10 years, and the CISCE Competency Focused Practice Questions. Official answers from the CISCE Analysis of Pupil Performance and specimen marking schemes. Model answers for compositions, letters, notices and emails are written by us. Questions on texts no longer prescribed are left out. Improvement papers are not used."
};
