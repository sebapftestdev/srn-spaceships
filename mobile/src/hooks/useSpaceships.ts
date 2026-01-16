import * as React from "react";
import { fetchSpaceships } from "@/api/spaceships.api";
import type { Spaceship } from "@/types/Spaceship";

type State =
  | { status: "idle" | "loading"; data: Spaceship[]; error: null }
  | { status: "error"; data: Spaceship[]; error: string }
  | { status: "success"; data: Spaceship[]; error: null };

export function useSpaceships() {
  const [state, setState] = React.useState<State>({
    status: "idle",
    data: [],
    error: null,
  });

  const load = React.useCallback(async () => {
    setState((s) => ({ ...s, status: "loading", error: null }));
    try {
      const data = await fetchSpaceships();
      setState({ status: "success", data, error: null });
    } catch (e: any) {
      setState({ status: "error", data: [], error: e?.message ?? "Unknown error" });
    }
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  return { ...state, reload: load };
}
