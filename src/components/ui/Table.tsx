import React from 'react';

export const Table: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left">{children}</table>
    </div>
  );
};
