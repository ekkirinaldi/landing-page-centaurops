export type WOPriority = 'P1' | 'P2' | 'P3';
export type WOStatus = 'IN_PROGRESS' | 'DISPATCHED' | 'OVERDUE' | 'SCHEDULED' | 'CLOSED' | 'PENDING';

export interface WorkOrder {
  id: string;
  bld: string;
  subj: string;
  pri: WOPriority;
  age: string;
  vendor: string;
  stat: WOStatus;
}
