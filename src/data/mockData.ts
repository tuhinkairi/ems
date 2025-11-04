import type { Article, TimelineStage } from "../types/types";

export const mockStats = {
  submitted: 20,
  pending: 10,
  accepted: 10,
  published: 8,
};

export const mockArticles: Article[] = [
  { id: 'INDJEC-0000533', title: 'In the current work an endeavor has been made to concentrate', researchArea: 'Engineering (All Branch)', status: 'Published' },
  { id: 'INDJEC-0000534', title: 'test_26.04.2024', researchArea: 'Physics', status: 'Pending' },
  { id: 'INDJEC-0000535', title: 'Another short title', researchArea: 'Engineering (All Branch)', status: 'Rejected' },
];



export const exampleStages: TimelineStage[] = [
  { id: "1", title: "Editorial Check", description: "Editor verifies scope, formatting and basic suitability.", status: "completed" },
  { id: "2", title: "Plagiarism Check", description: "Manuscript scanned for originality.", status: "completed" },
  { id: "3", title: "Peer Review Status", description: "Expert evaluation and feedback process.", status: "in_progress", steps:['Under Review', 'Reviewers Assigned', 'Review in Progress', 'Reviews Completed', 'Decision Pending'] },
  { id: "4", title: "Article Acceptance", description: "Editor issues acceptance after reviews and revisions.", status: "not_started" },
  { id: "5", title: "Proofreading", description: "Language, grammar and reference corrections.", status: "not_started" },
  { id: "6", title: "Layout Editing", description: "Format to the journal's template (figures, tables, styles).", status: "not_started" },
  { id: "7", title: "Galley Correction", description: "Author checks final proof and requests minor fixes.", status: "not_started" },
  { id: "8", title: "Publishing", description: "Article published, assigned DOI, and indexed.", status: "not_started" },
];