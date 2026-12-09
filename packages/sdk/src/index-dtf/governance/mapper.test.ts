import { describe, expect, it } from "vitest";

import { mapIndexDtfProposalVotingSnapshot } from "@/index-dtf/governance/mapper";

type RawSnapshot = Parameters<typeof mapIndexDtfProposalVotingSnapshot>[0];

// CMC20's December 2026 rebalance on BSC: quorum was reached 4.5 hours before the vote end.
const snapshot = {
  id: "81391302856772185158340882295708957830981904934707308443954982683964318328318",
  state: "ACTIVE",
  isOptimistic: false,
  vetoThreshold: null,
  voteStart: "1796485155",
  voteEnd: "1796901089",
  originalVoteEnd: "1796744355",
  quorumVotes: "52664861899760016858995396",
  forWeightedVotes: "62194960008513240000000000",
  againstWeightedVotes: "0",
  abstainWeightedVotes: "0",
  governance: {
    id: "0x54ca7ac8e088f64477d657cee3d0835911de27ec",
    token: { id: "0xe744c8157c346b2931807f42552c8cbc0bb6d34f", token: { decimals: 18 } },
  },
  votes: [],
} as unknown as RawSnapshot;

describe("mapIndexDtfProposalVotingSnapshot", () => {
  it("maps the vote end before a late-quorum extension", () => {
    const mapped = mapIndexDtfProposalVotingSnapshot(snapshot);

    expect(mapped.voteEnd).toBe(1796901089);
    expect(mapped.originalVoteEnd).toBe(1796744355);
  });

  it("omits it for a proposal that was never extended", () => {
    const mapped = mapIndexDtfProposalVotingSnapshot({ ...snapshot, voteEnd: "1796744355", originalVoteEnd: null });

    expect(mapped.voteEnd).toBe(1796744355);
    expect(mapped).not.toHaveProperty("originalVoteEnd");
  });
});
