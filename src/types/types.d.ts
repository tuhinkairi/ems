
export type ArticleStatus = 'Published' | 'Pending' | 'Rejected' | 'In Progress';

export interface Article {
  id: string;
  title: string;
  researchArea: string;
  status: ArticleStatus;
}
