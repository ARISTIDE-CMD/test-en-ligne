import streams from "@/data/streams.json";
import type { DataStream } from "@/types/data-stream";

export async function fetchDataStreams(): Promise<DataStream[]> {
  return streams.map((stream) => ({ ...stream })) as DataStream[];
}