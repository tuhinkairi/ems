import React from 'react';
import { Card } from './ui/Card';

export const ActionRequired: React.FC = () => {
  const items = [
    { title: 'Not Accepted', body: 'In the current work an endeavor has been made to concentrate' },
    { title: 'Incomplete Submission', body: 'In the current work an endeavor has been made to concentrate' },
    { title: 'Review Delayed', body: 'Contact editor for update' },
  ];

  return (
    <Card>
      <div className="text-sm font-semibold mb-3">Action Required</div>
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="p-3 bg-yellow-50 rounded">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm font-medium">{it.title}</div>
                <div className="text-xs text-gray-600">{it.body}</div>
              </div>
              <button className="text-sm text-indigo-600">View</button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
