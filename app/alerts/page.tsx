"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { AlertRecord } from "@/lib/types";

export default function AlertsPage() {
  const [alerts,setAlerts]=useState<AlertRecord[]>([]);
  const [search,setSearch]=useState("");
  const [status,setStatus]=useState("All");
  const [priority,setPriority]=useState("All");
  const [source,setSource]=useState("All");
  useEffect(()=>{fetch("/api/alerts").then(r=>r.json()).then(d=>setAlerts(d.alerts??[]));},[]);
  const filtered=useMemo(()=>alerts.filter(a=>(!search||`${a.id} ${a.region}`.toLowerCase().includes(search.toLowerCase()))&&(status==="All"||a.status===status)&&(priority==="All"||a.priority===priority)&&(source==="All"||a.source===source)),[alerts,search,status,priority,source]);
  const badge=(text:string)=> <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${text==="High"||text==="Escalated"?"bg-[#f4e7e1] text-[#9d6048]":text==="Medium"||text==="Under Review"?"bg-[#f3eedf] text-[#9a834b]":text==="Dismissed"?"bg-[#edf2ea] text-[#66805d]":"bg-[#edf1f2] text-[#66777a]"}`}>{text}</span>;
  return (
    <div className="mx-auto max-w-[1500px] p-4 md:p-7">
      <div className="mb-5 flex items-end justify-between"><div><div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7c8981]">Alert management</div><h1 className="mt-1 text-[24px] font-semibold">Alert Explorer</h1></div><button className="flex h-9 items-center gap-2 rounded-md border border-[#dce3dc] bg-white px-3 text-xs font-semibold"><Download size={14}/> Export CSV</button></div>
      <section className="rounded-lg border border-[#dde4dd] bg-white">
        <div className="flex flex-col gap-2 border-b border-[#e7ece7] p-3 md:flex-row md:items-center">
          <div className="relative flex-1 md:max-w-[320px]"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#919d95]" size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search alert ID or region" className="h-9 w-full rounded-md border border-[#dfe5df] pl-9 pr-3 text-xs outline-none focus:border-[#829d79]"/></div>
          <SlidersHorizontal className="hidden text-[#87938c] md:block" size={15}/>
          {[["Status",status,setStatus,["All","New","Under Review","Escalated","Dismissed","Needs More Evidence"]],["Priority",priority,setPriority,["All","High","Medium","Low"]],["Source",source,setSource,["All","Sentinel-2","Landsat 9","VIIRS","Copernicus"]]].map(([label,val,set,opts])=> <select key={label as string} value={val as string} onChange={e=>(set as (v:string)=>void)(e.target.value)} aria-label={label as string} className="h-9 rounded-md border border-[#dfe5df] bg-white px-2 text-xs"><option value="" disabled>{label as string}</option>{(opts as string[]).map(o=><option key={o}>{o}</option>)}</select>)}
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[940px] text-left"><thead><tr className="border-b border-[#edf1ed] text-[10px] uppercase tracking-[0.08em] text-[#89958e]"><th className="px-4 py-3 font-semibold">Alert ID</th><th className="px-4 py-3 font-semibold">Detected</th><th className="px-4 py-3 font-semibold">Region</th><th className="px-4 py-3 font-semibold">Coordinates</th><th className="px-4 py-3 font-semibold">Source</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Priority</th><th className="px-4 py-3"></th></tr></thead><tbody className="divide-y divide-[#edf1ed]">{filtered.map(a=><tr key={a.id} className="text-xs hover:bg-[#f8faf7]"><td className="px-4 py-3 font-semibold text-[#36583e]">{a.id}</td><td className="px-4 py-3">{a.detectionDate}</td><td className="px-4 py-3"><div className="max-w-[190px] truncate">{a.region}</div></td><td className="px-4 py-3 text-[11px] text-[#69766f]">{a.latitude.toFixed(4)}, {a.longitude.toFixed(4)}</td><td className="px-4 py-3"><div>{a.source}</div><div className="mt-0.5 text-[9px] text-[#939d97]">{a.sourceConfidence}% metadata confidence</div></td><td className="px-4 py-3">{badge(a.status)}</td><td className="px-4 py-3">{badge(a.priority)}</td><td className="px-4 py-3"><Link href={`/investigate/${a.id}`} className="rounded-md border border-[#dce3dc] px-2.5 py-1.5 text-[10px] font-semibold hover:bg-[#eef3ec]">Investigate</Link></td></tr>)}</tbody></table></div>
        <div className="flex h-12 items-center justify-between border-t border-[#e7ece7] px-4 text-[11px] text-[#7d8982]"><span>{filtered.length} of {alerts.length} alerts</span><div className="flex gap-1"><button className="grid size-7 place-items-center rounded border border-[#e0e6e0]"><ChevronLeft size={13}/></button><button className="grid size-7 place-items-center rounded bg-[#244932] text-[10px] text-white">1</button><button className="grid size-7 place-items-center rounded border border-[#e0e6e0]"><ChevronRight size={13}/></button></div></div>
      </section>
    </div>
  );
}
