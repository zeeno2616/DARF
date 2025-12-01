// app/project/[id]/MilestoneTimeline.tsx
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

type Milestone = {
  id: string;
  title: string;
  description: string;
  date: string;
};

interface MilestoneTimelineProps {
  milestones: Milestone[];
  // You can pass in a current status or index later to show progress
  // currentMilestoneIndex?: number;
}

export default function MilestoneTimeline({ milestones }: MilestoneTimelineProps) {
  if (!milestones || milestones.length === 0) {
    return null; // Don't render anything if there are no milestones
  }

  // Example: For now, we'll consider all past milestones as "completed"
  const now = new Date();

  return (
    <div className="w-full py-8">
      <div className="flex justify-between items-center w-full">
        {milestones.map((milestone, index) => {
          const isCompleted = new Date(milestone.date) < now;
          const isLastItem = index === milestones.length - 1;

          return (
            <React.Fragment key={milestone.id}>
              <div className="flex flex-col items-center text-center">
                {/* Dot */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 z-10",
                    isCompleted ? "bg-green-600 border-green-400" : "bg-gray-700 border-gray-600"
                  )}
                >
                  {isCompleted ? <Check className="w-5 h-5 text-white" /> : `0${index + 1}`}
                </div>
                {/* Text */}
                <p className="mt-2 text-sm font-semibold">{milestone.title}</p>
                <p className="text-xs text-gray-400">{new Date(milestone.date).toLocaleDateString()}</p>
              </div>

              {/* Connector Line */}
              {!isLastItem && (
                <div className="flex-1 h-1 mx-2 bg-gray-700"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
