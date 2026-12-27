"use client";

import dynamic from "next/dynamic";

const ForestMap = dynamic(() => import("@/components/ForestMap"), { ssr: false, loading: () => <div className="grid h-[calc(100vh-72px)] place-items-center text-sm text-[#78857d]">Loading forest map…</div> });

export default function MapPage() {
  return <ForestMap />;
}
