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
          <tr className="text-xs text-gray-500 border-b">
            <th className="py-2">ID</th>
            <th>Title</th>
            <th>Research Area</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {articles.map((a) => (
            <tr key={a.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{a.id}</td>
              <td className="max-w-xs truncate">{a.title}</td>
              <td>{a.researchArea}</td>
              <td>
                <Badge variant={a.status === 'Published' ? 'green' : a.status === 'Pending' ? 'yellow' : 'red'}>{a.status}</Badge>
              </td>
              <td className="space-x-2">
                <button className="px-2 py-1 border rounded text-xs">View</button>
                <button className="px-2 py-1 border rounded text-xs">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

