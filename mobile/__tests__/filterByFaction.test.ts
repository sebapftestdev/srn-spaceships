import { filterByFaction } from "@/utils/filterByFaction";

const items = [
  { id: 1, name: "A", description: "x", faction: "Rebels" },
  { id: 2, name: "B", description: "y", faction: "Empire" },
];

describe("filterByFaction", () => {
  it("returns all items when faction is ALL", () => {
    expect(filterByFaction(items as any, "ALL")).toHaveLength(2);
  });

  it("filters by exact faction", () => {
    const result = filterByFaction(items as any, "Empire");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("B");
  });
});
