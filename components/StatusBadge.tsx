import React from 'react';
import { NoteStatus, STATUS_COLORS } from '../types';

interface StatusBadgeProps {
  status: NoteStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[status]}`}>
      {status}
    </span>
  );
};