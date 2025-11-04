import React from "react";
import type { Article } from "../types/types";

const StatusPill: React.FC<{ status: Article['status'] }> = ({ status }) => {
  const map = {
    Published: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Rejected: "bg-red-100 text-red-800",
    "In Progress": "bg-blue-100 text-blue-800",
  } as Record<string, string>;

  return <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${map[status] ?? 'bg-gray-100 text-gray-700'}`}>{status}</span>;
};

export const ArticleList: React.FC<{ articles: Article[] }> = ({ articles }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-md">
      <div className="text-lg font-semibold mb-4">Article List</div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Title</th>
              <th className="text-left px-4 py-3">Research Area</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {articles.map((a) => (
              <tr key={a.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-4 w-40">{a.id}</td>
                <td className="px-4 py-4 max-w-[420px] truncate">{a.title}</td>
                <td className="px-4 py-4">{a.researchArea}</td>
                <td className="px-4 py-4"><StatusPill status={a.status} /></td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <button aria-label="view" className="p-2 border rounded hover:bg-gray-100"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5C7 5 2.7 8.1 1 12c1.7 3.9 6 7 11 7s9.3-3.1 11-7c-1.7-3.9-6-7-11-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
                    <button aria-label="edit" className="p-2 border rounded hover:bg-gray-100"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 21v-3l11-11 3 3L6 21H3zM20.7 7.3l-3-3 1.7-1.7a1 1 0 011.4 0l1.6 1.6a1 1 0 010 1.4L20.7 7.3z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
