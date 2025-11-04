import { Card } from './ui/Card';

interface ReviewStatusProps {
  steps: string[];
  title:string
}

// const steps = ['Under Review', 'Reviewers Assigned', 'Review in Progress', 'Reviews Completed', 'Decision Pending'];

export function ReviewStatus({ steps, title }: ReviewStatusProps) {
  if (steps.length==0) {
    return null
  }
  return (
    <Card>
      <div className="text-sm font-semibold mb-3">{title}</div>
      <ol className="space-y-3 text-sm">
        {steps && steps.map((s, i) => (
          <li key={i} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">{i + 1}</div>
            <div className="flex-1">{s}</div>
            <div className="text-xs text-gray-400">{i === 1 ? 'In Process' : ''}</div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
