// components/ProjectDetailsCard/ProjectDetailsCard.tsx
import React from "react";
import type { ProjectDetails } from "../../models/ProjectModel";
import { ProjectViewModel } from "../../viewmodels/ProjectViewModel";
import CircleImage from "../CircleImage";
import DetailRow from "./DetailRow";
import BadgeWithAvatar from "./BadgeWithAvatar";
import MemberSection from "./MemberSection";
import AddNewButton from "./AddNewButton";

interface ProjectDetailsCardProps {
  projectDetails: ProjectDetails;
}

const ProjectDetailsCard: React.FC<ProjectDetailsCardProps> = ({ projectDetails }) => {
  const viewModel = new ProjectViewModel(projectDetails);

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow">
      {/* Header */}
      <div className="border-b border-sky-300 pb-4 mb-6">
        <h2 className="text-xl font-bold text-gray-800">TaskSphere</h2>
        
        {/* Row for Project ID */}
        <div className="grid grid-cols-[100px_16px_1fr] items-center  mt-2">
          <span className="text-gray-800 text-sm">Project ID</span>
          <span className="text-gray-800">:</span>
          <span className="text-gray-600 text-sm">{viewModel.getProjectId()}</span>
        </div>
      </div>


      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Side (slightly smaller) */}
        <div className="md:col-span-5 space-y-4 text-xs">
          <DetailRow label="Client" value={viewModel.getClient()} />
          <DetailRow label="Pro.Value" value={viewModel.getProValue()} />
          <DetailRow label="Wrk Hrs" value={viewModel.getWorkHours()} />
          <DetailRow label="Created on" value={viewModel.getCreatedOn()} />

          <DetailRow
            label="Created by"
            value={
              <div className="flex items-center gap-2">
                <CircleImage
                  src={viewModel.getCreatedBy().avatar}
                  alt={viewModel.getCreatedBy().name}
                  size={20}
                />
                <span className="text-xs text-gray-800">
                  {viewModel.getCreatedBy().name}
                </span>
              </div>
            }
          />

          {/* Tags in 2-column grid */}
          <DetailRow
            label="Tags"
            value={
              <div className="grid grid-cols-2 gap-2">
                {viewModel.getTags().map((tag) => (
                  <BadgeWithAvatar
                    key={tag.id}
                    member={tag}
                    avatarSize={20}
                    textClassName="text-xs text-gray-800"
                    className="w-full"
                  />
                ))}
                <AddNewButton />
              </div>
            }
          />

          <DetailRow label="Start on" value={viewModel.getStartOn()} />
          <DetailRow label="Due Date" value={viewModel.getDueDate()} />

          <DetailRow
            label="Priority"
            value={
              <span
                className={`w-fit px-4 py-1 rounded-md text-sm flex items-center gap-2 ${viewModel.getPriorityClass()}`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${viewModel.getPriorityDotClass()}`}
                ></span>
                {viewModel.getPriority()}
              </span>
            }
          />
        </div>

        {/* Right Side (slightly larger) */}
        <div className="md:col-span-7 space-y-6">
          <DetailRow
            label="Status"
            value={
              <span
                className={`flex items-center gap-1 ${viewModel.getStatusClass()} w-fit py-2 px-3 rounded-md text-xs`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${viewModel.getStatusDotClass()}`}
                ></span>
                {viewModel.getStatus()}
              </span>
            }
          />

          {/* Members and Leads */}
          <MemberSection
            title="Team Members"
            members={viewModel.getTeamMembers()}
            gridCols="3"
          />
          <MemberSection
            title="Team Lead"
            members={viewModel.getTeamLeads()}
            gridCols="3"
          />

          {/* Project Manager */}
          <DetailRow
            label="Project Manager"
            value={
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <BadgeWithAvatar
                  member={viewModel.getProjectManager()}
                  avatarSize={20}
                  textClassName="text-xs text-gray-800"
                  className="w-full"
                />
                <AddNewButton />
              </div>
            }
          />
        </div>
      </div>

      {/* Description */}
      <div className="mt-8">
        <h3 className="text-gray-800 mb-2">Description</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {viewModel.getDescription()}
        </p>
      </div>
    </div>
  );
};

export default ProjectDetailsCard;
