"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchDataStreams } from "@/services/api";
import type { DataStream, StreamStats } from "@/types/data-stream";

const normalize = (value: string) => value.trim().toLocaleLowerCase("fr-FR");

export function useDataStreams() {
  const [streams, setStreams] = useState<DataStream[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadStreams() {
      try {
        const data = await fetchDataStreams();

        if (isMounted) {
          setStreams(data);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Impossible de charger les flux.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadStreams();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredStreams = useMemo(() => {
    const query = normalize(search);

    if (!query) {
      return streams;
    }

    return streams.filter((stream) => normalize(stream.name).includes(query));
  }, [search, streams]);

  const stats: StreamStats = useMemo(() => {
    const activeCount = filteredStreams.filter(
      (stream) => stream.status === "Active",
    ).length;
    const highPriorityCount = filteredStreams.filter(
      (stream) => stream.priority === "High",
    ).length;

    return {
      activeCount,
      filteredCount: filteredStreams.length,
      highPriorityCount,
      inactiveCount: filteredStreams.length - activeCount,
      totalCount: streams.length,
    };
  }, [filteredStreams, streams.length]);

  const toggleStatus = (id: DataStream["id"]) => {
    setStreams((currentStreams) =>
      currentStreams.map((stream) =>
        stream.id === id
          ? {
              ...stream,
              status: stream.status === "Active" ? "Inactive" : "Active",
            }
          : stream,
      ),
    );
  };

  return {
    error,
    filteredStreams,
    isLoading,
    search,
    setSearch,
    stats,
    streams,
    toggleStatus,
  };
}
