import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { SettingsCog } from "@/components/settings/SettingsCog";
import { ThemeApplicator } from "@/components/settings/ThemeApplicator";
export default function HomePage() {
  return (
    <main className="min-h-screen">
      <ThemeApplicator />
      <DashboardHeader />
      <DashboardLayout />
      <SettingsCog />
    </main>
  );
}
