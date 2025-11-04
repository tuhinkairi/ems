import { Sidebar } from "../Sidebar";

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100/70">
      <div className=" mx-auto grid grid-cols-[260px_1fr]">
      <Sidebar />
        <main className="pb-10">
          {children}
          </main>
      </div>
    </div>
  );
};

