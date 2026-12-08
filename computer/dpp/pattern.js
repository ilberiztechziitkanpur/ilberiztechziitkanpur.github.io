window.NM_DPP_PATTERN = {
  ui: { title: "Computer DPP", subject: "Computer Applications", storePrefix: "compdpp_", soundBase: "../../sounds/" },
  paper: "ICSE Computer Applications (code 861, Java)", duration: "2 hours (+15 min reading time, no writing)", marks: 100, internal: 100,
  dppSections: [
    { id: "mcq", full: "MCQ (Q1)", short: "MCQ", sub: "Q1", icon: "checklist", noun: "MCQ" },
    { id: "short", full: "Short answers (Q2: output, expressions, errors)", short: "Short", sub: "Q2", icon: "short_text", noun: "short answer" },
    { id: "programs", full: "Programs (Section B)", short: "Programs", sub: "Q3–Q8", icon: "code", noun: "program" }
  ],
  sections: [
    { name: "Section A (compulsory)", marks: 40, items: [
      { q: "Q1", what: "20 MCQs, 1 mark each: Java concepts, data types and sizes, Math and String methods, output of code, assertion-reason", marks: 20 },
      { q: "Q2", what: "10 short items of 2 marks: predict the output, write a Java expression, rewrite a loop, find the error, dry run, arrays", marks: 20 }
    ] },
    { name: "Section B (attempt any 4 of 6)", marks: 60, items: [
      { q: "Q3–Q8", what: "15-mark programs: class with methods, 1-D and 2-D arrays, strings, number logic, overloading and patterns", marks: 15 }
    ] }
  ],
  secMap: {
    mcq: "Section A · Q1 and every other multiple-choice item (Semester 1 2022, specimens, CFPQ)",
    short: "Section A · Q2 written items of 1–3 marks (output, expressions, errors, theory)",
    programs: "Section B · full programs (15 marks each; 10 or 5 marks in some older papers)"
  },
  marking: [
    "Write only the option letter and answer for MCQs; no negative marking",
    "Output questions: write the exact output, line by line, exactly as print / println would show it",
    "Programs: marks for the class and variables, input with Scanner, the logic, the output and the main method / object creation",
    "Any correct logic earns marks, not only the one in the marking scheme; use meaningful variable names",
    "Use only the methods in the syllabus (Math, String, Character, wrapper classes, Scanner)",
    "Attempt all of Section A and exactly four programs of Section B"
  ],
  timePerMark: 1.2,
  history: [
    { years: "2016–2020", pattern: "Section A (40, compulsory): Q1–Q4 of short written parts (theory, output, expressions). Section B (60): any four of Q4–Q9 programs, 15 marks each." },
    { years: "2021", pattern: "No board exam (COVID); no paper." },
    { years: "2022", pattern: "Two semesters. Semester 1: all-MCQ paper (50 marks). Semester 2: short items and programs (70 marks)." },
    { years: "2023–2026", pattern: "Section A (40): Q1 20 MCQs, Q2 ten 2-mark items. Section B (60): any four of Q3–Q8 programs, 15 marks each." },
    { years: "2027", pattern: "Same as 2023–26 (no 2026 or 2027 specimen published by CISCE)." }
  ],
  syllabus: {},
  sourcesNote: "Sources: ICSE board papers 2016–2026 (no exam 2021; 2022 = Semester 1 + 2), all official CISCE specimen papers of the last 10 years, and the CISCE Competency Focused Practice Questions. Official answers from the CISCE Analysis of Pupil Performance and specimen marking schemes. Model programs for questions without an official answer are written and test-run by us. Improvement papers are not used."
};
