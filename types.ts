export enum NoteStatus {
  LEAD = 'Lead',
  IN_PROGRESS = 'In Progress',
  CLOSED_WON = 'Closed Won',
  CLOSED_LOST = 'Closed Lost',
  FOLLOW_UP = 'Follow Up'
}

export interface CustomerNote {
  id: string;
  contactName: string;
  contactNumber: string;
  productDescription: string;
  status: NoteStatus;
  createdAt: number;
}

export interface NoteFormData {
  contactName: string;
  contactNumber: string;
  productDescription: string;
  status: NoteStatus;
}

export const STATUS_COLORS: Record<NoteStatus, string> = {
  [NoteStatus.LEAD]: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800',
  [NoteStatus.IN_PROGRESS]: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
  [NoteStatus.CLOSED_WON]: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800',
  [NoteStatus.CLOSED_LOST]: 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700',
  [NoteStatus.FOLLOW_UP]: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800',
};