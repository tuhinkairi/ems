import React from "react";
import type { TimelineStage } from "../types/types";
import { ReviewStatus } from "./ReviewStatus";

const statusColor = (status: TimelineStage['status']) => {
  switch (status) {
    case "completed": return "bg-green-500 text-white";
    case "in_progress": return "bg-blue-500 text-white";
    case "pending": return "bg-yellow-400 text-black";
    default: return "bg-gray-200 text-gray-700";
  }
};

export const TimelineItem: React.FC<{ stage: TimelineStage; index?: number; collapsed?: boolean }> = ({ stage }) => {
  return (
    <div className="relative flex items-start gap-4">
      {/* Left icon / vertical line */}
      <div className="flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${statusColor(stage.status)}`}>
          {/* default icon: number */}
          <span className="text-sm font-semibold">{/* could use svg icon */}{stage.id}</span>
        </div>
        <div className="w-px bg-gray-300 flex-1 mt-2" />
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm font-medium">{stage.title}</div>
            {stage.description && <div className="text-xs text-gray-500 mt-1">{stage.description}</div>}
          </div>
          <div className="ml-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${stage.status === 'completed' ? 'bg-green-100 text-green-700' : stage.status === 'in_progress' ? 'bg-blue-100 text-blue-700' : stage.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
              {stage.status.replace('_', ' ')}
            </span>
          </div>
        </div>
            <ReviewStatus title={stage.title} steps={stage.steps || []}/>
      </div>
    </div>
  );
};
