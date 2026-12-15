import type { Metadata } from "next";
import ReelbugsPage from "@/views/ReelbugsPage";

export const metadata: Metadata = {
  title: "Reelbug Tracker | Hollow Knight Split Analyzer",
  description: "Track which reelbugs you have caught.",
};

export default function Page() {
  return <ReelbugsPage />;
}
