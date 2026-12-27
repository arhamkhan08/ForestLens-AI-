"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Clock3, Layers3, ShieldAlert } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from "recharts";
import { AlertRecord } from "@/lib/types";

const trend = [
  { day: "Dec 18", alerts: 1 }, { day: "Dec 19", alerts: 2 }, { day: "Dec 20", alerts: 1 },
  { day: "Dec 21", alerts: 3 }, { day: "Dec 22", alerts: 2 }, { day: "Dec 23", alerts: 4 }, { day: "Dec 24", alerts: 3 },
];

export default function OverviewPage() {
  const [alerts, setAlerts] = useState<AlertRecord[]>([]);
  useEffect(() => { fetch("/api/alerts").then(r => r.json()).then(d => setAlerts(d.alerts ?? [])); }, []);
  const pending = alerts.filter(a => a.status === "New" || a.status === "Under Review").length;
  const high = alerts.filter(a => a.priority === "High").length;
  const escalated = alerts.filter(a => a.status === "Escalated").length;
  const dismissed = alerts.filter(a => a.status === "Dismissed").length;
  const metrics = [
    { label: "Total alerts", value: alerts.length, icon: Layers3, tone: "bg-[#edf3ea] text-[#587d50]" },
    { label: "Pending reviews", value: pending, icon: Clock3, tone: "bg-[#f4eddf] text-[#9b7138]" },
    { label: "High priority", value: high, icon: AlertTriangle, tone: "bg-[#f7eae4] text-[#aa6347]" },
    { label: "Escalated", value: escalated, icon: ShieldAlert, tone: "bg-[#ece8f4] text-[#71618e]" },
  ];
  const priorityData = ["High", "Medium", "Low"].map(p => ({ name: p, value: alerts.filter(a => a.priority === p).length }));

  return (
    <div className="mx-auto max-w-[1500px] p-4 md:p-7">
      <div className="mb-6 flex items-end justify-between">
        <div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7c8981]">Operational overview</div><h1 className="mt-1 text-[24px] font-semibold tracking-tight">Forest alert monitoring</h1></div>
        <Link href="/map" className="hidden h-9 items-center gap-2 rounded-md bg-[#214932] px-3.5 text-xs font-semibold text-white shadow-sm sm:flex">Open forest map <ArrowUpRight size={14} /></Link>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map((m) => { const Icon = m.icon; return (
          <div key={m.label} className="rounded-lg border border-[#dde4dd] bg-white p-4 shadow-[0_1px_2px_rgba(30,50,38,0.03)]">
            <div className="flex items-start justify-between"><div className={`grid size-8 place-items-center rounded-md ${m.tone}`}><Icon size={16} /></div><span className="text-[10px] font-medium text-[#94a098]">Sample data</span></div>
            <div className="mt-4 text-2xl font-semibold">{m.value}</div><div className="mt-1 text-xs text-[#748078]">{m.label}</div>
          </div>
        ); })}
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-[1.55fr_0.45fr]">
        <section className="rounded-lg border border-[#dde4dd] bg-white p-4 md:p-5">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Alert activity</h2><p className="mt-1 text-[11px] text-[#89958e]">Detections over the last 7 days</p></div><span className="rounded-md border border-[#dfe5df] px-2 py-1 text-[10px] text-[#66756d]">7 days</span></div>
          <div className="h-[230px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend} margin={{ left: -25, right: 8 }}><defs><linearGradient id="green" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6f9664" stopOpacity={0.25}/><stop offset="100%" stopColor="#6f9664" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1ed"/><XAxis dataKey="day" tick={{ fontSize: 10, fill:"#88958d" }} axisLine={false} tickLine={false}/><YAxis tick={{ fontSize:10, fill:"#88958d" }} axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="alerts" stroke="#66885b" strokeWidth={2} fill="url(#green)"/></AreaChart></ResponsiveContainer></div>
        </section>
        <section className="rounded-lg border border-[#dde4dd] bg-white p-4 md:p-5">
          <h2 className="text-sm font-semibold">Priority distribution</h2><p className="mt-1 text-[11px] text-[#89958e]">Review priority score</p>
          <div className="mt-5 h-[230px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={priorityData} layout="vertical" margin={{left:-15,right:8}}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#edf1ed"/><XAxis type="number" hide/><YAxis type="category" dataKey="name" tick={{fontSize:11,fill:"#66756d"}} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="value" fill="#78966d" radius={[0,4,4,0]} barSize={16}/></BarChart></ResponsiveContainer></div>
        </section>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <section className="rounded-lg border border-[#dde4dd] bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Recent alert activity</h2><Link href="/alerts" className="text-[11px] font-semibold text-[#607d57]">View all</Link></div>
          <div className="mt-3 divide-y divide-[#edf1ed]">{alerts.slice(0,4).map(a => (
            <Link key={a.id} href={`/investigate/${a.id}`} className="flex items-center gap-3 py-3"><div className={`size-2 rounded-full ${a.priority === "High" ? "bg-[#b86a4d]" : a.priority === "Medium" ? "bg-[#b7a15e]" : "bg-[#77916f]"}`}/><div className="min-w-0 flex-1"><div className="text-xs font-semibold">{a.id}</div><div className="mt-0.5 truncate text-[10px] text-[#87938c]">{a.region}</div></div><div className="text-[10px] text-[#87938c]">{a.detectionDate.slice(5)}</div></Link>
          ))}</div>
        </section>
        <section className="rounded-lg border border-[#dde4dd] bg-white p-5">
          <h2 className="text-sm font-semibold">Review status</h2><div className="mt-5 space-y-4">
            {[["Escalated",escalated,"#77708c"],["Dismissed",dismissed,"#78966d"],["Needs evidence",alerts.filter(a=>a.status==="Needs More Evidence").length,"#b7a15e"]].map(([label,val,color]) => <div key={label as string}><div className="mb-1.5 flex justify-between text-[11px]"><span className="text-[#68766e]">{label}</span><span className="font-semibold">{val as number}</span></div><div className="h-1.5 rounded-full bg-[#edf1ed]"><div className="h-full rounded-full" style={{width:`${Math.max(8, Number(val)*22)}%`,background:color as string}}/></div></div>)}
          </div>
        </section>
        <section className="rounded-lg border border-[#dde4dd] bg-white p-5">
          <h2 className="text-sm font-semibold">Data source status</h2><div className="mt-4 space-y-3">{[["Sentinel-2","Operational"],["Landsat 9","Operational"],["VIIRS","Delayed"],["Copernicus","Operational"]].map(([name,status]) => <div key={name} className="flex items-center justify-between rounded-md bg-[#f7f9f6] px-3 py-2.5"><div className="flex items-center gap-2 text-xs font-medium"><span className={`size-2 rounded-full ${status==="Delayed"?"bg-[#c49a55]":"bg-[#73966b]"}`}/>{name}</div><span className="text-[10px] text-[#829087]">{status}</span></div>)}</div>
        </section>
      </div>
    </div>
  );
}
