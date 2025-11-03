import React from 'react';
import { Card } from './ui/Card';

export const ReviewStatus: React.FC = () => {
  const steps = ['Under Review', 'Reviewers Assigned', 'Review in Progress', 'Reviews Completed', 'Decision Pending'];
  return (
    <Card>
      <div className="text-sm font-semibold mb-3">Peer Review Status</div>
      <ol className="space-y-3 text-sm">
        {steps.map((s, i) => (
          <li key={i} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">{i + 1}</div>
            <div className="flex-1">{s}</div>
            <div className="text-xs text-gray-400">{i === 1 ? 'In Process' : ''}</div>
          </li>
        ))}
      </ol>
    </Card>
  );
};
