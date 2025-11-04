import React from "react";
import { TimelineItem } from "./TimelineItem";
import type { TimelineStage } from "../types/types";

/** Props: accepts a list of stages and current progress percent (0-100) */
export const ArticleTimeline: React.FC<{
  stages: TimelineStage[];
  progressPercent?: number;
  selectedArticleId?: string;
}> = ({ stages, progressPercent = 0, selectedArticleId }) => {
  return (
    <div className="space-y-4">
      {/* header */}
      <div className="rounded-lg p-4 bg-blue-600 text-white shadow-md">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Article Progress Timeline</h3>
          <div className="flex items-center gap-3">
            <div className="text-sm px-3 py-1 bg-blue-700/60 rounded">{selectedArticleId ?? 'ID: ART-XXXX-XXXX'}</div>
            <select className="bg-blue-700/30 text-white text-sm rounded px-3 py-1">
              <option>Select Article</option>
            </select>
          </div>
        </div>

        <div className="mt-3 text-sm text-blue-100">Tracking: <span className="italic">"In the current work an endeavor has been made to concentrate"</span></div>

        <div className="mt-4">
          <div className="w-full h-2 bg-blue-400/30 rounded overflow-hidden">
            <div
              className="h-full bg-white/60 rounded transition-all duration-700 ease-out"
              style={{ width: `${Math.max(2, Math.min(100, progressPercent))}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-blue-100 mt-2">
            <div>Overall Progress</div>
            <div>{Math.round((progressPercent / 100) * stages.length)} of {stages.length} stages completed</div>
          </div>
        </div>
      </div>

      {/* timeline items: vertical layout */}
      <div className="relative">
        {/* vertical line at left (for visual) */}
        <div className="absolute left-14 top-6 bottom-0 w-px bg-gray-200" />

        <div className="space-y-6 pl-8">
          {stages.map((s, idx) => (
            <TimelineItem key={s.id} stage={s} />
          ))}
        </div>
      </div>
    </div>
  );
};
