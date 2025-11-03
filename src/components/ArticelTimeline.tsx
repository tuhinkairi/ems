import React from 'react';
import { Card } from './ui/Card';

export const ArticleTimeline: React.FC = () => {
  return (
    <Card className="mb-4">
      <div className="flex justify-between items-center mb-3">
        <div>
          <div className="text-sm text-gray-500">Article Progress Timeline</div>
          <div className="text-xs text-gray-400">Tracking: 2 of 8 stages completed</div>
        </div>
        <select className="border rounded px-2 py-1 text-sm">
          <option>Select Article</option>
        </select>
      </div>

      <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
        <div className="h-full bg-blue-500" style={{ width: '30%' }} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm">Editorial Check</div>
          <div className="text-xs text-green-600">Completed</div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-sm">Plagiarism Check</div>
          <div className="text-xs text-green-600">Completed</div>
        </div>
      </div>
    </Card>
  );
};
