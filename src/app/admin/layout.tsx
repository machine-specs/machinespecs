import React from "react";
import AdminShell from "./admin-shell";

export const metadata = {
  title: "MachineSpecs Admin Console | admin.machinespecs.in",
  description: "B2B Industrial Machinery Specification Management & Cloudflare Edge Enrichment Control Center",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
