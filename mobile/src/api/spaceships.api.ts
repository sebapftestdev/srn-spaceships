import { getApiBaseUrl } from "./config";
import type { Spaceship } from "@/types/Spaceship";

export async function fetchSpaceships(): Promise<Spaceship[]> {
  const baseUrl = getApiBaseUrl();
  const res = await fetch(`${baseUrl}/spaceships`);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return (await res.json()) as Spaceship[];
}
