import React from 'react';

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'green' | 'yellow' | 'red' | 'blue' }> = ({ children, variant = 'blue' }) => {
  const base = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium';
  const styles: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    blue: 'bg-blue-100 text-blue-800',
  };
  return <span className={`${base} ${styles[variant]}`}>{children}</span>;
};
