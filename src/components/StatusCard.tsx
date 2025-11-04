import React from 'react';
import { mockStats } from '../data/mockData';
import { Card } from './ui/Card';

const StatCard: React.FC<{ title: string; value: number }> = ({ title, value }) => (
  <Card className="flex flex-col items-start gap-2 bg-white">
    <div className="text-xs text-gray-500">{title}</div>
    <div className="text-2xl font-semibold">{value}</div>
  </Card>
);

export const StatsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-4 gap-4">
      <StatCard title="Submitted Articles" value={mockStats.submitted} />
      <StatCard title="Pending Articles" value={mockStats.pending} />
      <StatCard title="Accepted Articles" value={mockStats.accepted} />
      <StatCard title="Published Articles" value={mockStats.published} />
    </div>
  );
};
