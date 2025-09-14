import React from "react";

interface TaskDetailsCardProps {
  completed: number;
  total: number;
}

const TaskDetailsCard: React.FC<TaskDetailsCardProps> = ({ completed, total }) => {
  const progress = (completed / total) * 100;

  return (
    <div className="border border-blue-300 rounded-md p-4 w-40 shadow-sm">
      <h2 className="text-blue-500 text-sm font-semibold">Task Details</h2>

      <div className="mt-3">
        <p className="text-blue-400 text-xs">Task Done</p>

        <div className="flex items-end gap-1">
          <span className="text-blue-500 font-bold text-lg">{completed}</span>
          <span className="text-blue-400 font-semibold">/</span>
          <span className="text-blue-400 font-bold">{total}</span>
          <span className="ml-1 text-blue-400 text-xs">Completed</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 bg-blue-100 h-1 rounded-full">
        <div
          className="bg-blue-200 h-1 rounded-full transition-all duration-300"></div>
      </div>
    </div>
  );
};

export default TaskDetailsCard;
