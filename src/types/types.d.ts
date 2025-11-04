export type ProgressStatus = 'not_started' | 'in_progress' | 'completed' | 'pending';

export interface TimelineStage {
  id: string;
  title: string;
  description?: string;
  status: ProgressStatus;
  icon?: React.ReactNode; // optional custom icon
  steps?: string[]
}

export interface Article {
  id: string;
  title: string;
  researchArea: string;
  status: 'Published' | 'Pending' | 'Rejected' | 'In Progress';
}
