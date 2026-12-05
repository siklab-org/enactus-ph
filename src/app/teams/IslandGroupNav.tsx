"use client";

import {
  enactusUniversityLocations,
  islandGroupLabels,
  islandGroups,
} from "@/lib/enactus-universities";
import { useTeamsExplorer } from "./TeamsExplorerContext";
import styles from "./teams.module.css";

export function IslandGroupNav() {
  const { selectedIsland, setSelectedIsland } = useTeamsExplorer();

  const selectIsland = (islandGroup: (typeof islandGroups)[number]) => {
    setSelectedIsland(islandGroup);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById("campus-map")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <nav
      className={styles.islandNav}
      aria-label="Select a region and view it on the map"
      data-teams-reveal
    >
      {islandGroups.map((islandGroup) => {
        const campusCount = enactusUniversityLocations.filter(
          (campus) => campus.islandGroup === islandGroup,
        ).length;

        return (
          <button
            type="button"
            className={
              selectedIsland === islandGroup ? styles.islandNavSelected : undefined
            }
            key={islandGroup}
            aria-pressed={selectedIsland === islandGroup}
            onClick={() => selectIsland(islandGroup)}
          >
            <span>{islandGroupLabels[islandGroup]}</span>
            <span>{campusCount} campuses</span>
          </button>
        );
      })}
    </nav>
  );
}
