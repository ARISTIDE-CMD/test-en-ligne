export type StreamStatus = "Active" | "Inactive";
export type StreamPriority = "High" | "Medium" | "Low";

export interface DataStream {
  id: string;
  name: string;
  status: StreamStatus;
  priority: StreamPriority;
  date: string;
}

export interface StreamStats {
  activeCount: number;
  filteredCount: number;
  highPriorityCount: number;
  inactiveCount: number;
  totalCount: number;
}
