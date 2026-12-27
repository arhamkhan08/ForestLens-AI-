"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, CircleAlert, Clock3, Layers3, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AlertRecord, AuditEntry } from "@/lib/types";

export default function InvestigationPage() {
  const { id } = useParams<{id:string}>();
  const [alert,setAlert]=useState<AlertRecord|null>(null);
  const [nearby,setNearby]=useState<AlertRecord[]>([]);
  const [audit,setAudit]=useState<AuditEntry[]>([]);
  const [status,setStatus]=useState<AlertRecord["status"]>("New");
  const [reason,setReason]=useState("");
  const [note,setNote]=useState("");
  const [saving,setSaving]=useState(false);
  const [toast,setToast]=useState("");
  useEffect(()=>{fetch(`/api/alerts/${id}`).then(r=>r.json()).then(d=>{setAlert(d.alert); if(d.alert)setStatus(d.alert.status)});fetch("/api/alerts").then(r=>r.json()).then(d=>setNearby((d.alerts??[]).filter((a:AlertRecord)=>a.id!==id).slice(0,3)));fetch("/api/audit").then(r=>r.json()).then(d=>setAudit((d.audit??[]).filter((a:AuditEntry)=>a.alertId===id)));},[id]);
  async function submitReview() {
    if(status==="Dismissed"&&!reason){setToast("Choose a dismissal reason");return;}
    setSaving(true);
    const r=await fetch(`/api/alerts/${id}`,{method:"PATCH",headers:{contentType:"application/json","Content-Type":"application/json"},body:JSON.stringify({status,reason:status==="Dismissed"?reason:undefined,note:note||undefined})});
    const d=await r.json();setSaving(false);
    if(r.ok){setAlert(d.alert);setToast("Decision saved to audit history");fetch("/api/audit").then(r=>r.json()).then(d=>setAudit((d.audit??[]).filter((a:AuditEntry)=>a.alertId===id)));setNote("");setTimeout(()=>setToast(""),3000);}
    else setToast(d.error||"Unable to save review");
  }
  if(!alert) return <div className="grid h-[500px] place-items-center text-sm text-[#7d8982]">Loading investigation…</div>;
  return (
    <div className="mx-auto max-w-[1500px] p-4 md:p-7">
      <Link href="/alerts" className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-[#607367]"><ArrowLeft size={14}/> Back to alert explorer</Link>
      {toast&&<div className="fixed right-5 top-[84px] z-[600] flex items-center gap-2 rounded-md bg-[#214932] px-4 py-3 text-xs font-semibold text-white shadow-xl"><Check size={14}/>{toast}</div>}
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"><div><div className="flex items-center gap-2"><h1 className="text-[22px] font-semibold">{alert.id}</h1><span className="rounded-full bg-[#edf2ea] px-2 py-1 text-[10px] font-semibold text-[#66805d]">{alert.status}</span></div><div className="mt-1 text-xs text-[#7d8982]">{alert.region} · Detected {alert.detectionDate}</div></div><div className="flex gap-2"><span className="rounded-md border border-[#dce3dc] bg-white px-3 py-2 text-[11px]"><b>{alert.priority}</b> priority</span><span className="rounded-md border border-[#dce3dc] bg-white px-3 py-2 text-[11px]">Score <b>{alert.priorityScore}</b>/100</span></div></div>
      <div className="grid gap-3 xl:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5">
            <div className="mb-4 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Dated observation comparison</h2><p className="mt-1 text-[11px] text-[#89958e]">Demonstration imagery · not evidence of confirmed damage</p></div><span className="rounded-full bg-[#f3eedf] px-2 py-1 text-[9px] font-semibold text-[#907946]">Sample visual</span></div>
            {alert.hasImagery?<div className="grid gap-3 md:grid-cols-2">
              {["Earlier observation","Later observation"].map((label,i)=><div key={label}><div className="mb-2 flex justify-between text-[10px]"><b>{label}</b><span className="text-[#89958e]">{i===0?"2026-10-08":"2026-12-24"}</span></div><div className={`relative h-[250px] overflow-hidden rounded-md border border-[#dce3dc] ${i?"demo-later":"demo-earlier"}`}><div className="absolute inset-x-0 bottom-0 bg-black/45 px-3 py-2 text-[9px] text-white">Synthetic visualization · source coverage: {alert.source}</div></div></div>)}
            </div>:<div className="grid h-[250px] place-items-center rounded-md border border-dashed border-[#d6ddd6] bg-[#f8faf7] text-center"><div><CircleAlert className="mx-auto text-[#a78b55]" size={22}/><div className="mt-2 text-xs font-semibold">Dated imagery unavailable</div><p className="mt-1 max-w-[280px] text-[10px] leading-4 text-[#89958e]">No imagery record is attached. Do not infer change or cause from this status.</p></div></div>}
          </section>
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5"><h2 className="text-sm font-semibold">Alert evidence summary</h2><p className="mt-3 text-xs leading-5 text-[#66756d]">{alert.summary}</p><div className="mt-4 grid gap-2 sm:grid-cols-3"><div className="rounded-md bg-[#f7f9f6] p-3"><div className="text-[10px] text-[#89958e]">Observations</div><div className="mt-1 text-sm font-semibold">{alert.observationCount}</div></div><div className="rounded-md bg-[#f7f9f6] p-3"><div className="text-[10px] text-[#89958e]">Source metadata</div><div className="mt-1 text-sm font-semibold">{alert.sourceConfidence}%</div></div><div className="rounded-md bg-[#f7f9f6] p-3"><div className="text-[10px] text-[#89958e]">Cluster</div><div className="mt-1 text-sm font-semibold">{alert.clusterId??"None"}</div></div></div></section>
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5"><h2 className="text-sm font-semibold">Review activity</h2>{audit.length?<div className="mt-4 space-y-3">{audit.map(a=><div key={a.id} className="flex gap-3"><div className="mt-1 size-2 rounded-full bg-[#78966d]"/><div><div className="text-xs font-semibold">{a.action}</div><div className="mt-0.5 text-[10px] text-[#89958e]">{a.reviewerId} · {new Date(a.timestamp).toLocaleString()}</div>{a.reason&&<div className="mt-1 text-[11px] text-[#66756d]">{a.reason}</div>}</div></div>)}</div>:<p className="mt-3 text-xs text-[#89958e]">No prior review activity.</p>}</section>
        </div>
        <aside className="space-y-3">
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5"><h2 className="text-sm font-semibold">Alert details</h2><div className="mt-4 space-y-3 text-xs"><div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 text-[#7d8e82]"/><div><div className="text-[10px] text-[#89958e]">Coordinates</div><b>{alert.latitude.toFixed(4)}, {alert.longitude.toFixed(4)}</b></div></div><div className="flex items-start gap-2"><Layers3 size={14} className="mt-0.5 text-[#7d8e82]"/><div><div className="text-[10px] text-[#89958e]">Data source</div><b>{alert.source}</b></div></div><div className="flex items-start gap-2"><Clock3 size={14} className="mt-0.5 text-[#7d8e82]"/><div><div className="text-[10px] text-[#89958e]">Detection date</div><b>{alert.detectionDate}</b></div></div></div></section>
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Review priority</h2><span className="text-lg font-semibold">{alert.priorityScore}</span></div><div className="mt-3 h-2 rounded-full bg-[#edf1ed]"><div className="h-full rounded-full bg-[#78966d]" style={{width:`${alert.priorityScore}%`}}/></div><div className="mt-4 space-y-2 text-[10px] text-[#66756d]"><div className="flex justify-between"><span>Recency</span><b>+18</b></div><div className="flex justify-between"><span>Nearby density</span><b>+22</b></div><div className="flex justify-between"><span>Repeated observations</span><b>+16</b></div><div className="flex justify-between"><span>Available imagery</span><b>{alert.hasImagery?"+12":"+0"}</b></div></div><p className="mt-3 text-[9px] leading-4 text-[#919d96]">Review-priority score only. It does not estimate probability of illegal activity.</p></section>
          <section className="rounded-lg border border-[#dde4dd] bg-white p-5"><h2 className="text-sm font-semibold">Record decision</h2><label className="mt-3 block text-[10px] font-semibold text-[#748178]">Review status</label><select value={status} onChange={e=>setStatus(e.target.value as AlertRecord["status"])} className="mt-1 h-9 w-full rounded-md border border-[#dce3dc] px-2 text-xs"><option>New</option><option>Under Review</option><option>Escalated</option><option>Dismissed</option><option>Needs More Evidence</option></select>{status==="Dismissed"&&<><label className="mt-3 block text-[10px] font-semibold text-[#748178]">Dismissal reason *</label><select value={reason} onChange={e=>setReason(e.target.value)} className="mt-1 h-9 w-full rounded-md border border-[#dce3dc] px-2 text-xs"><option value="">Select reason</option><option>Seasonal vegetation change</option><option>Possible fire-related disturbance</option><option>Image quality issue</option><option>Duplicate alert</option><option>Insufficient evidence</option><option>Other</option></select></>}<label className="mt-3 block text-[10px] font-semibold text-[#748178]">Reviewer note</label><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Add neutral review context…" className="mt-1 h-20 w-full resize-none rounded-md border border-[#dce3dc] p-2 text-xs outline-none"/><button onClick={submitReview} disabled={saving} className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-md bg-[#214932] text-xs font-semibold text-white disabled:opacity-60"><ShieldCheck size={14}/>{saving?"Saving…":"Save decision"}</button></section>
        </aside>
      </div>
      <style jsx>{`.demo-earlier{background:radial-gradient(circle at 20% 30%,#a9bda2 0 8%,transparent 9%),radial-gradient(circle at 65% 55%,#7e9d79 0 13%,transparent 14%),linear-gradient(135deg,#b4c3a9,#6f8b68)}.demo-later{background:radial-gradient(circle at 28% 40%,#6c8063 0 10%,transparent 11%),radial-gradient(circle at 68% 38%,#9aa88c 0 9%,transparent 10%),linear-gradient(135deg,#9dac91,#5f7559)}`}</style>
    </div>
  );
}
