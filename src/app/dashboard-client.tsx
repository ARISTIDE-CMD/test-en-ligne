"use client";

import FlowDashboard from "@/components/FlowDashboard";
import { useDataStreams } from "@/hooks/useDataStreams";

export default function DashboardClient() {
  const {
    error,
    filteredStreams,
    isLoading,
    search,
    setSearch,
    stats,
    toggleStatus,
  } = useDataStreams();

  return (
    <FlowDashboard
      error={error}
      isLoading={isLoading}
      onSearchChange={setSearch}
      onToggleStatus={toggleStatus}
      search={search}
      stats={stats}
      streams={filteredStreams}
    />
  );
}
