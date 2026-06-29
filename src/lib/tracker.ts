import demoData from "../data/demoData.json";
import type { TrackerBranch, TrackerMilestone } from "../types";

const branchTitles: Record<string, string> = {
  truckRepair: "Truck Repair",
  ride: "Ride",
  hotel: "Hotel",
  rental: "Rental"
};

export function summarizeBranch(milestones: TrackerMilestone[]): string {
  const current = milestones.find((milestone) => milestone.status === "current");
  if (current) {
    return current.label;
  }

  const completeCount = milestones.filter((milestone) => milestone.status === "complete").length;
  return `${completeCount} of ${milestones.length} complete`;
}

export function buildTrackerBranches(
  selectedRideProvider = "Uber",
  selectedRentalProvider = "Enterprise"
): TrackerBranch[] {
  const branches = demoData.tracker.branches as Record<string, TrackerMilestone[]>;

  return Object.entries(branches).map(([id, milestones]) => {
    const adjustedMilestones = milestones.map((milestone) => {
      if (id === "ride" && milestone.code === "provider_selected") {
        return { ...milestone, label: `${selectedRideProvider} selected` };
      }

      if (id === "rental" && milestone.code === "rental_request_received") {
        return { ...milestone, label: `${selectedRentalProvider} request received` };
      }

      return milestone;
    });

    return {
      id,
      title: branchTitles[id] ?? id,
      summary: summarizeBranch(adjustedMilestones),
      milestones: adjustedMilestones
    };
  });
}

export function getSharedTrackerStages(): TrackerMilestone[] {
  return demoData.tracker.sharedStages as TrackerMilestone[];
}
