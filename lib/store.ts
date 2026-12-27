import { sampleAlerts, sampleClusters, sampleAudit } from "./sample-data";
import { AlertRecord, AuditEntry } from "./types";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dataDir = join(process.cwd(), ".data");
const stateFile = join(dataDir, "forestlens-state.json");

function readState() {
  if (!existsSync(stateFile)) return {
    alerts: sampleAlerts.map((alert) => ({ ...alert })),
    audit: sampleAudit.map((entry) => ({ ...entry })),
  };
  return JSON.parse(readFileSync(stateFile, "utf8")) as {
    alerts: AlertRecord[];
    audit: AuditEntry[];
  };
}

function writeState(alerts: AlertRecord[], audit: AuditEntry[]) {
  if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
  writeFileSync(stateFile, JSON.stringify({ alerts, audit }, null, 2), "utf8");
}

let alerts = readState().alerts;
let audit = readState().audit;

export function getAlerts() {
  return readState().alerts.map((alert) => ({ ...alert }));
}

export function getAlert(id: string) {
  return readState().alerts.find((alert) => alert.id === id);
}

export function getClusters() {
  return sampleClusters.map((cluster) => ({ ...cluster, alertIds: [...cluster.alertIds] }));
}

export function getAudit() {
  return readState().audit.map((entry) => ({ ...entry }));
}

export function updateAlert(id: string, status: AlertRecord["status"], reason?: string, note?: string) {
  alerts = readState().alerts;
  audit = readState().audit;
  const alert = alerts.find((item) => item.id === id);
  if (!alert) return null;
  const previousStatus = alert.status;
  alert.status = status;
  const entry: AuditEntry = {
    id: `AU-${String(audit.length + 1).padStart(3, "0")}`,
    alertId: id,
    reviewerId: "Demo Reviewer",
    action: status,
    previousStatus,
    newStatus: status,
    reason,
    note,
    timestamp: new Date().toISOString(),
  };
  audit = [entry, ...audit];
  writeState(alerts, audit);
  return alert;
}
