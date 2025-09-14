import React from "react";
import type { Member } from "../../models/ProjectModel";
import BadgeWithAvatar from "./BadgeWithAvatar";
import AddNewButton from "./AddNewButton";
import DetailRow from "./DetailRow";

interface MemberSectionProps {
  title: string;
  members: Member[];
  gridCols?: number; // optional, defaults to 2
}

const MemberSection: React.FC<MemberSectionProps> = ({
  title,
  members,
  gridCols = 2,
}) => {
  // Explicit mapping for supported Tailwind grid classes
  const gridClassMap: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
  };

  const gridClass = gridClassMap[gridCols] || "grid-cols-2";

  return (
    <DetailRow
      label={title}
      value={
        <div className={`grid ${gridClass} gap-2`}>
          {members.map((m) => (
            <BadgeWithAvatar key={m.id} member={m} className="w-full" />
          ))}
          <AddNewButton />
        </div>
      }
    />
  );
};

export default MemberSection;
