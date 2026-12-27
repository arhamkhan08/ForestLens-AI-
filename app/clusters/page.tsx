"use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { AlertCluster,AlertRecord } from "@/lib/types";
import { MapPin } from "lucide-react";

export default function ClustersPage(){
 const [clusters,setClusters]=useState<AlertCluster[]>([]);
 const [alerts,setAlerts]=useState<AlertRecord[]>([]);
 useEffect(()=>{fetch("/api/clusters").then(r=>r.json()).then(d=>setClusters(d.clusters??[]));fetch("/api/alerts").then(r=>r.json()).then(d=>setAlerts(d.alerts??[]));},[]);
 return <div className="mx-auto max-w-[1500px] p-4 md:p-7"><div className="mb-5"><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7c8981]">Geographic aggregation</div><h1 className="mt-1 text-[24px] font-semibold">Alert Clusters</h1></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{clusters.map(c=>{const items=alerts.filter(a=>c.alertIds.includes(a.id));return <section key={c.id} className="rounded-lg border border-[#dde4dd] bg-white p-5"><div className="flex items-start justify-between"><div className="grid size-9 place-items-center rounded-md bg-[#edf3ea] text-[#66805d]"><MapPin size={17}/></div><span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${c.priority==="High"?"bg-[#f4e7e1] text-[#9d6048]":"bg-[#f3eedf] text-[#9a834b]"}`}>{c.priority}</span></div><h2 className="mt-4 text-sm font-semibold">{c.name}</h2><div className="mt-1 text-[10px] text-[#89958e]">{c.id} · {c.radiusKm} km radius</div><div className="mt-4 border-t border-[#edf1ed] pt-3"><div className="flex justify-between text-xs"><span className="text-[#748178]">Associated alerts</span><b>{items.length}</b></div><div className="mt-3 space-y-2">{items.map(a=><Link key={a.id} href={`/investigate/${a.id}`} className="flex justify-between rounded-md bg-[#f7f9f6] px-3 py-2 text-[11px]"><span className="font-semibold">{a.id}</span><span className="text-[#89958e]">{a.status}</span></Link>)}</div></div></section>})}</div></div>
}
