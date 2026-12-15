"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import Tabs from "@/components/Tabs";
import ComsobPage from "@/views/ComsobPage";
import AnalyzeLSSPage from "@/views/AnalyzeLSSPage";
import HelpView from "@/views/HelpView";

type Tab = "compare" | "analyze";

const TABS = [
  { key: "compare", label: "Compare to ComSOB" },
  { key: "analyze", label: "Analyze Livesplit File" },
] as const;

export default function Home() {
  const [tab, setTab] = useState<Tab>("compare");

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-transparent">
      <SiteHeader onHomeClick={() => setTab("compare")} />

      <Tabs
        tabs={TABS}
        active={tab}
        onChange={setTab}
        className="justify-center px-8"
      />

      <main className="flex flex-col flex-1">
        <div
          className={`flex flex-col flex-1 min-h-0 ${tab === "compare" ? "" : "hidden"}`}
        >
          <ComsobPage />
        </div>
        <div
          className={`flex flex-col flex-1 min-h-0 ${tab === "analyze" ? "" : "hidden"}`}
        >
          <AnalyzeLSSPage />
        </div>
        <HelpView />
      </main>
    </div>
  );
}
