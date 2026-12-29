import type { Metadata } from "next";
import { Settings } from "@/components/dashboard/Settings";
import { PageTitle } from "@/components/ui/Page";

export const metadata: Metadata = { title: "Settings | New Clear Idea" };

export default function SettingsPage() {
  return (
    <>
      <PageTitle title="Settings" />
      <Settings />
    </>
  );
}
