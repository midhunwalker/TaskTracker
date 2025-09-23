import React from "react";
import ProjectDetailsCard from "./components/ProjectDetailsCard/ProjectDetailsCard";
import { AppViewModel } from "./viewmodels/AppViewModel";
import Sidebar from "./components/Sidebar";

const App: React.FC = () => {
  const viewModel = new AppViewModel();
  const projectData = viewModel.getProjectData();
  

  return (
    <div className="min-h-screen  flex justify-center bg-gray-200 py-[108px] px-[225px]">
  {/* Main container */}
  <div className="w-[1469px] h-[876px] flex flex-row bg-white rounded-[16px] shadow py-1 px-1">
        
        {/* Row 1 - Left Sidebar */}
         <div className="justify-center ">
         <Sidebar />
        </div> 

        {/* Row 2 - Main Project Details */}
        <div className="">
          <ProjectDetailsCard projectDetails={projectData} />
        </div>
      </div>
    </div>
  );
};

export default App;