import React from 'react';
import { Table } from './ui/Table';
import { useArticles } from '../hooks/useArticles';
import { Badge } from './ui/Badge';

export const ArticleListTable: React.FC = () => {
  const { articles, loading } = useArticles();

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <div className="text-lg font-semibold mb-3">Article List</div>
      <Table>
        <thead>
          <tr className="bg-gray-300 text-xs text-gray-800 ">
            <th className="py-2 pl-2">ID</th>
            <th>Title</th>
            <th>Research Area</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {articles.map((a) => (
            <tr key={a.id} className="border-b border-gray-500 hover:bg-gray-50">
              <td className="py-4">{a.id}</td>
              <td className="max-w-xs truncate">{a.title}</td>
              <td>{a.researchArea}</td>
              <td>
                <Badge variant={a.status === 'Published' ? 'green' : a.status === 'Pending' ? 'yellow' : 'red'}>{a.status}</Badge>
              </td>
              <td className="space-x-2">
                <button className="px-3 py-2 border rounded text-xs hover:bg-indigo-500 hover:text-white cursor-pointer">View</button>
                <button className="px-3  py-2 border rounded text-xs hover:bg-indigo-500 hover:text-white cursor-pointer">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

