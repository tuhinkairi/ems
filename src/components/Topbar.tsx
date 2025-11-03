import React from 'react';

export const Topbar: React.FC = () => {
  return (
    <div className="flex items-center justify-between mb-6 px-6 py-2 bg-white rounded-md">
      <h2 className="text-lg font-semibold">International Journal of Innovative Research in Engineering</h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <img src="https://i.pravatar.cc/40" alt="avatar" className="w-8 h-8 rounded-full" />
          <div className="text-sm">Moni Roy<br/><span className="text-xs text-gray-500">Admin</span></div>
        </div>
      </div>
    </div>
  );
};
