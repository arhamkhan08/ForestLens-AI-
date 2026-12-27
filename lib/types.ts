export type ReviewStatus = "New" | "Under Review" | "Escalated" | "Dismissed" | "Needs More Evidence";
export type Priority = "High" | "Medium" | "Low";

export interface AlertRecord {
  id: string;
  detectionDate: string;
  region: string;
  latitude: number;
  longitude: number;
  source: "Sentinel-2" | "Landsat 9" | "VIIRS" | "Copernicus";
  sourceConfidence: number;
  status: ReviewStatus;
  priority: Priority;
  priorityScore: number;
  clusterId: string | null;
  observationCount: number;
  hasImagery: boolean;
  summary: string;
}

export interface AlertCluster {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radiusKm: number;
  alertIds: string[];
  priority: Priority;
  updatedAt: string;
}

export interface AuditEntry {
  id: string;
  alertId: string;
  reviewerId: string;
  action: string;
  previousStatus: ReviewStatus;
  newStatus: ReviewStatus;
  reason?: string;
  note?: string;
  timestamp: string;
}
