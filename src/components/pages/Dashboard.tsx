import { exampleStages, mockArticles } from "../../data/mockData";
// import { ArticleList } from "../ArticelList";
import { ActionRequired } from "../ArticelRequired";
import { ArticleListTable } from "../ArticelTable";
import { ArticleTimeline } from "../ArticelTimeline";
import { DashboardLayout } from "../layouts/DashboardLayout";
  import { StatsCards } from "../StatusCard";
import { Topbar } from "../Topbar";

export const DashboardPage: React.FC = () => {
  return (
    <DashboardLayout>
      <Topbar />
      <div className="mb-6 flex items-center justify-between pr-6">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <div className="w-fit">
        <button className="mr-3 px-3 py-2 border rounded text-sm hover:border-indigo-500 hover:text-indigo-500 transition-colors cursor-pointer">Submission Guidelines</button>
        <button className="px-3 py-2 bg-indigo-500 hover:bg-indigo-600 transition-colors cursor-pointer text-white rounded text-sm">New Submission</button>
        </div>
      </div>
      <div className="mb-6">
        <StatsCards />
      </div>

      <div className="grid grid-cols-3 gap-6">
         <div className="space-y-8 col-span-2">
      <ArticleTimeline stages={exampleStages} progressPercent={28} selectedArticleId="ART-2024-0156" />
        </div>

        <div className="col-span-1 space-y-4">
          <ActionRequired />
          <div className="bg-white rounded-2xl shadow p-4">TODO: Additional widgets</div>
        </div>
      </div>
      {/* <ArticleList articles={mockArticles} /> */}
          <div className="mt-4">
            <ArticleListTable />
          </div>
    </DashboardLayout>
  );
};

