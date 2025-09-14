// App.tsx
import React from "react";
import CircleImage from "./components/CircleImage";
import EditProjectButton from "./components/EditProjectButton";
import TimeSpentCard from "./components/TimeSpentCard";
import TaskDetailsCard from "./components/TaskDetailsCard";
import ProjectDetailsCard from "./components/ProjectDetailsCard/ProjectDetailsCard";
import { AppViewModel } from "./viewmodels/AppViewModel";

const App: React.FC = () => {
  const viewModel = new AppViewModel();
  const projectData = viewModel.getProjectData();
  const avatarUrl = viewModel.getAvatarUrl();
  const timeSpentData = viewModel.getTimeSpentData();
  const taskData = viewModel.getTaskData();

  return (
    <div className="min-h-screen flex justify-center bg-gray-200 py-28 ">
      {/* Main container with two columns, no gap */}
      <div className="w-full max-w-6xl flex flex-row bg-white rounded-xl shadow">
        
        {/* Row 1 - Left Sidebar */}
        <div className="flex flex-col items-center justify-center w-[220px] gap-1">
          <CircleImage
            src={avatarUrl}
            size={90}
            border={true}
          />
          <div className="py-5">
            <EditProjectButton />
          </div>
          <TimeSpentCard 
            spentHours={timeSpentData.spentHours} 
            totalHours={timeSpentData.totalHours} 
          />

          <TaskDetailsCard 
            completed={taskData.completed} 
            total={taskData.total} 
          />
        </div>

        {/* Row 2 - Main Project Details */}
        <div className="flex-1 py-10 justify-center">
          <ProjectDetailsCard projectDetails={projectData} />
        </div>
      </div>
    </div>
  );
};

export default App;