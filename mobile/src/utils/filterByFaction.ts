import type { Spaceship } from "@/types/Spaceship";

export type FactionFilter = "ALL" | string;

export function filterByFaction(items: Spaceship[], faction: FactionFilter): Spaceship[] {
  if (faction === "ALL") return items;
  return items.filter((s) => s.faction === faction);
}
