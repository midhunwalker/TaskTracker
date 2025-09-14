// components/ProjectDetailsCard/DetailRow.tsx
import React from 'react';

interface DetailRowProps {
  label: string;
  value: React.ReactNode;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => (
  <div className="grid grid-cols-[100px_10px_auto] items-start">
    <span className=" text-gray-800 text-sm">{label}</span>
    <span className="text-gray-800">:</span>
    <span className="text-gray-600">{value}</span>
  </div>
);

export default DetailRow;