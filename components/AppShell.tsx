"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, CircleHelp, LayoutDashboard, Map, MapPinned, Search, Settings, ShieldCheck, History, ClipboardCheck, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Alert Explorer", href: "/alerts", icon: Search },
  { label: "Forest Map", href: "/map", icon: Map },
  { label: "Alert Clusters", href: "/clusters", icon: MapPinned },
  { label: "Review Queue", href: "/reviews", icon: ClipboardCheck },
  { label: "Audit History", href: "/audit", icon: History },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f6f3] text-[#17231d]">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col bg-[#14261d] text-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[72px] items-center px-6">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-[#7ea66f]">
              <ShieldCheck size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-wide">ForestLens <span className="text-[#9ab98d]">AI</span></div>
              <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#91a69a]">Environmental Intelligence</div>
            </div>
          </div>
        </div>
        <nav className="mt-4 flex-1 px-3">
          <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#71877b]">Workspace</div>
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`mb-1 flex h-10 items-center gap-3 rounded-md px-3 text-[13px] font-medium transition ${active ? "bg-[#264936] text-white" : "text-[#b8c5bd] hover:bg-white/5 hover:text-white"}`}>
                <Icon size={17} strokeWidth={1.8} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="m-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center gap-2 text-xs font-semibold"><span className="size-2 rounded-full bg-[#78a96b]" /> Demo data mode</div>
          <p className="mt-1.5 text-[10px] leading-4 text-[#91a69a]">Synthetic alerts for demonstration. Not live observations.</p>
        </div>
      </aside>
      {open && <button aria-label="Close menu" className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#dde4dd] bg-[#fbfcfa]/95 px-4 backdrop-blur md:px-7">
          <div className="flex items-center gap-3">
            <button className="grid size-9 place-items-center rounded-md border border-[#dce3dc] lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
            <div>
              <div className="text-[11px] font-medium text-[#7a867f]">Workspace /</div>
              <div className="mt-0.5 text-sm font-semibold">{nav.find((item) => item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))?.label ?? "Investigation"}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="grid size-9 place-items-center rounded-md text-[#66756d] hover:bg-[#edf1ec]" aria-label="Help"><CircleHelp size={18} /></button>
            <button className="relative grid size-9 place-items-center rounded-md text-[#66756d] hover:bg-[#edf1ec]" aria-label="Notifications"><Bell size={18} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#bd6b45]" /></button>
            <div className="ml-1 flex items-center gap-2 border-l border-[#dde4dd] pl-3">
              <div className="grid size-8 place-items-center rounded-full bg-[#dfe8dc] text-xs font-bold text-[#36533f]">DM</div>
              <div className="hidden text-left sm:block"><div className="text-xs font-semibold">Demo Reviewer</div><div className="text-[10px] text-[#839087]">Human review mode</div></div>
              <ChevronDown size={14} className="hidden text-[#849087] sm:block" />
            </div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
