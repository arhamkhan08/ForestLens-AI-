"use client";

import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import Link from "next/link";
import { AlertRecord } from "@/lib/types";

function FitMarkers({ alerts }: { alerts: AlertRecord[] }) {
  const map = useMap();
  useEffect(() => {
    if (alerts.length) map.fitBounds(alerts.map(a => [a.latitude, a.longitude] as [number, number]), { padding: [35,35], maxZoom: 7 });
  }, [alerts, map]);
  return null;
}

export default function ForestMap() {
  const [alerts, setAlerts] = useState<AlertRecord[]>([]);
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");
  useEffect(() => { fetch("/api/alerts").then(r => r.json()).then(d => setAlerts(d.alerts ?? [])); }, []);
  const filtered = useMemo(() => alerts.filter(a => (priority === "All" || a.priority === priority) && (status === "All" || a.status === status)), [alerts, priority, status]);
  const color = (a: AlertRecord) => a.priority === "High" ? "#b76548" : a.priority === "Medium" ? "#b6a15e" : "#78966d";
  return (
    <div className="relative h-[calc(100vh-72px)] min-h-[560px]">
      <div className="absolute left-4 top-4 z-[500] flex flex-wrap gap-2 rounded-lg border border-[#dce3dc] bg-white p-2 shadow-lg">
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="h-8 rounded-md border border-[#dce3dc] bg-white px-2 text-xs"><option>All</option><option>High</option><option>Medium</option><option>Low</option></select>
        <select value={status} onChange={e=>setStatus(e.target.value)} className="h-8 max-w-[150px] rounded-md border border-[#dce3dc] bg-white px-2 text-xs"><option>All</option><option>New</option><option>Under Review</option><option>Escalated</option><option>Dismissed</option><option>Needs More Evidence</option></select>
      </div>
      <div className="absolute bottom-5 left-4 z-[500] rounded-lg border border-[#dce3dc] bg-white px-3 py-2.5 text-[10px] shadow-lg">
        <div className="mb-2 font-semibold">{filtered.length} visible alerts</div>
        <div className="flex gap-3">{["High","Medium","Low"].map(p => <div key={p} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{background:p==="High"?"#b76548":p==="Medium"?"#b6a15e":"#78966d"}}/> {p}</div>)}</div>
      </div>
      <MapContainer center={[20,78]} zoom={5} className="h-full w-full" scrollWheelZoom>
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <FitMarkers alerts={filtered} />
        {filtered.map(a => (
          <CircleMarker key={a.id} center={[a.latitude,a.longitude]} radius={a.priority==="High"?9:a.priority==="Medium"?7:6} pathOptions={{ color:"#fff", weight:2, fillColor:color(a), fillOpacity:0.95 }}>
            <Popup>
              <div className="min-w-[190px] p-1"><div className="text-xs font-bold">{a.id}</div><div className="mt-1 text-[11px] text-[#6e7b73]">{a.region}</div><div className="mt-2 flex justify-between text-[10px]"><span>{a.priority} priority</span><span>{a.status}</span></div><Link href={`/investigate/${a.id}`} className="mt-3 block rounded-md bg-[#214932] px-3 py-2 text-center text-[11px] font-semibold text-white">Investigate alert</Link></div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
