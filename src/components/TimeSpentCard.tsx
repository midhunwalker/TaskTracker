import React from "react";

interface TimeSpentCardProps {
  spentHours: number;
  totalHours: number;
}

const TimeSpentCard: React.FC<TimeSpentCardProps> = ({ spentHours, totalHours }) => {
  return (
    <div className="w-40 h-64 border border-blue-300 rounded-md flex flex-col items-center justify-between py-8">
      {/* Hours Display */}
      <div className="text-xl font-semibold text-sky-500">
        {spentHours}/{totalHours} Hrs
      </div>

      {/* Footer Text */}
      <div className="text-center text-sky-500 text-sm">
        Time Spent on <br /> this Project
      </div>
    </div>
  );
};

export default TimeSpentCard;
