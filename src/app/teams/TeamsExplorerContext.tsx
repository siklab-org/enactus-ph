"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { IslandGroup } from "@/lib/enactus-universities";

type TeamsExplorerContextValue = {
  selectedIsland: IslandGroup | null;
  setSelectedIsland: Dispatch<SetStateAction<IslandGroup | null>>;
};

const TeamsExplorerContext = createContext<TeamsExplorerContextValue | null>(null);

export function TeamsExplorerProvider({ children }: { children: ReactNode }) {
  const [selectedIsland, setSelectedIsland] = useState<IslandGroup | null>(null);

  return (
    <TeamsExplorerContext.Provider value={{ selectedIsland, setSelectedIsland }}>
      {children}
    </TeamsExplorerContext.Provider>
  );
}

export function useTeamsExplorer() {
  const context = useContext(TeamsExplorerContext);
  if (!context) {
    throw new Error("useTeamsExplorer must be used within a TeamsExplorerProvider.");
  }
  return context;
}
