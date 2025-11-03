import type { Article } from "../types/types";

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