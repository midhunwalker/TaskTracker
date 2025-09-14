import React from "react";
import EditUserSvgIcon  from "./EditUserSvgIcon";

interface EditProjectButtonProps {
  onClick?: () => void;
}

const EditProjectButton: React.FC<EditProjectButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-1 rounded-md transition duration-300 w-40"
    >
      <EditUserSvgIcon/>
      <span className="text-sm font-medium">Edit Project</span>
    </button>
  );
};

export default EditProjectButton;
