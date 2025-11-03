import React from 'react';

const NavItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer">{children}</div>
);

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-60 bg-white p-4 rounded-2xl shadow-sm h-full">
      <div className="font-semibold text-indigo-600 mb-6">LOGO</div>
      <nav className="flex flex-col gap-2 text-gray-700">
        <NavItem>Dashboard</NavItem>
        <NavItem>Submissions</NavItem>
        <NavItem>Acceptances</NavItem>
        <NavItem>Downloads</NavItem>
        <NavItem>Guideline Videos</NavItem>
        <NavItem>FAQs</NavItem>
        <NavItem>Profile</NavItem>
        <NavItem>Logout</NavItem>
      </nav>
    </aside>
  );
};
