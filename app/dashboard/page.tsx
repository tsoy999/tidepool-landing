import type { Metadata } from "next";
import OpsDashboard from "@/components/OpsDashboard";

export const metadata: Metadata = {
  title: "Tidepool Ops — admin dashboard demo",
  description: "Admin dashboard demo: activity chart, sortable and filterable table, role-based editing.",
};

export default function DashboardPage() {
  return <OpsDashboard />;
}
