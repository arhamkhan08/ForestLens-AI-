import { AlertRecord, AlertCluster, AuditEntry } from "./types";

export const sampleAlerts: AlertRecord[] = [
  { id: "FL-2026-1842", detectionDate: "2026-12-24", region: "Western Ghats, Maharashtra", latitude: 15.5524, longitude: 73.9847, source: "Sentinel-2", sourceConfidence: 84, status: "New", priority: "High", priorityScore: 86, clusterId: "CL-042", observationCount: 3, hasImagery: true, summary: "Repeated canopy-change observations in a clustered area. Nearby imagery availability warrants human review." },
  { id: "FL-2026-1839", detectionDate: "2026-12-23", region: "Western Ghats, Maharashtra", latitude: 15.5481, longitude: 73.9782, source: "Landsat 9", sourceConfidence: 76, status: "Under Review", priority: "High", priorityScore: 79, clusterId: "CL-042", observationCount: 2, hasImagery: true, summary: "Co-occurring change detection near FL-2026-1842. Imagery quality and cause remain unconfirmed." },
  { id: "FL-2026-1827", detectionDate: "2026-12-21", region: "Western Ghats, Maharashtra", latitude: 15.5612, longitude: 73.9921, source: "Copernicus", sourceConfidence: 71, status: "Needs More Evidence", priority: "Medium", priorityScore: 64, clusterId: "CL-042", observationCount: 1, hasImagery: false, summary: "Single-source alert with no dated imagery currently attached. Additional evidence is needed." },
  { id: "FL-2026-1811", detectionDate: "2026-12-18", region: "Bandipur, Karnataka", latitude: 11.7154, longitude: 76.5782, source: "VIIRS", sourceConfidence: 68, status: "Escalated", priority: "High", priorityScore: 82, clusterId: "CL-038", observationCount: 3, hasImagery: true, summary: "Thermal anomaly and canopy-change signal overlap. Classified for specialist review; not confirmed as illegal activity." },
  { id: "FL-2026-1796", detectionDate: "2026-12-16", region: "Kaziranga, Assam", latitude: 26.5775, longitude: 93.1711, source: "Sentinel-2", sourceConfidence: 62, status: "Dismissed", priority: "Low", priorityScore: 38, clusterId: null, observationCount: 1, hasImagery: true, summary: "Seasonal vegetation pattern is visible in dated observations. Dismissed pending no new evidence." },
  { id: "FL-2026-1788", detectionDate: "2026-12-15", region: "Sundarbans, West Bengal", latitude: 21.9497, longitude: 88.4206, source: "Copernicus", sourceConfidence: 55, status: "Needs More Evidence", priority: "Medium", priorityScore: 57, clusterId: "CL-031", observationCount: 1, hasImagery: false, summary: "Possible water/vegetation boundary confusion. Source metadata and cloud quality require review." },
  { id: "FL-2026-1774", detectionDate: "2026-12-13", region: "Aravalli, Rajasthan", latitude: 24.5925, longitude: 72.7156, source: "Landsat 9", sourceConfidence: 73, status: "New", priority: "Medium", priorityScore: 61, clusterId: null, observationCount: 2, hasImagery: true, summary: "Repeated observation but sparse imagery coverage. Cause is not established." },
  { id: "FL-2026-1762", detectionDate: "2026-12-10", region: "Simlipal, Odisha", latitude: 21.6801, longitude: 86.3793, source: "Sentinel-2", sourceConfidence: 48, status: "Dismissed", priority: "Low", priorityScore: 29, clusterId: null, observationCount: 1, hasImagery: true, summary: "Image-quality issue suspected. Cloud and haze are visible in available demonstration imagery." },
];

export const sampleClusters: AlertCluster[] = [
  { id: "CL-042", name: "Western Ghats cluster", latitude: 15.554, longitude: 73.985, radiusKm: 2.4, alertIds: ["FL-2026-1842", "FL-2026-1839", "FL-2026-1827"], priority: "High", updatedAt: "2026-12-24T09:42:00Z" },
  { id: "CL-038", name: "Bandipur corridor", latitude: 11.7154, longitude: 76.5782, radiusKm: 1.8, alertIds: ["FL-2026-1811"], priority: "High", updatedAt: "2026-12-18T14:20:00Z" },
  { id: "CL-031", name: "Sundarbans edge", latitude: 21.9497, longitude: 88.4206, radiusKm: 3.1, alertIds: ["FL-2026-1788"], priority: "Medium", updatedAt: "2026-12-15T08:12:00Z" },
];

export const sampleAudit: AuditEntry[] = [
  { id: "AU-008", alertId: "FL-2026-1811", reviewerId: "Demo Reviewer", action: "Escalated", previousStatus: "Under Review", newStatus: "Escalated", note: "Escalate for cross-source ground validation.", timestamp: "2026-12-24T10:18:00Z" },
  { id: "AU-007", alertId: "FL-2026-1796", reviewerId: "A. Mehta", action: "Dismissed", previousStatus: "Under Review", newStatus: "Dismissed", reason: "Seasonal vegetation change", note: "Phenology appears consistent with seasonal observation.", timestamp: "2026-12-23T16:42:00Z" },
  { id: "AU-006", alertId: "FL-2026-1827", reviewerId: "Demo Reviewer", action: "Evidence requested", previousStatus: "New", newStatus: "Needs More Evidence", reason: "Insufficient evidence", timestamp: "2026-12-22T11:05:00Z" },
];
