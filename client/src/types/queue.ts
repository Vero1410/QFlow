export type QueueStatus =
  | "active"
  | "called"
  | "completed"
  | "cancelled";

export interface QueueEntry {
  token: string;
  serviceId: string;
  serviceName: string;
  position: number;
  peopleAhead: number;
  estimatedWait: number;
  status: QueueStatus;
  joinedAt: string;
}