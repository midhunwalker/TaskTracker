import React from 'react';
import type { Member } from '../../models/ProjectModel';
import CircleImage from '../CircleImage';

interface BadgeWithAvatarProps {
  member: Member;
  avatarSize?: number;            // optional size for CircleImage
  textClassName?: string;         // optional text styling
  className?: string;             // optional wrapper styling
}

const BadgeWithAvatar: React.FC<BadgeWithAvatarProps> = ({
  member,
  avatarSize = 20,                // default avatar size 32px
  textClassName = "text-xs text-gray-700",
  className = "",
}) => {
  return (
    <div
      className={`flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-md ${className}`}
    >
      <CircleImage src={member.avatar} alt={member.name} size={avatarSize} />
      <span className={textClassName}>{member.name}</span>
    </div>
  );
};

export default BadgeWithAvatar;
