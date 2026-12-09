---
"@reserve-protocol/sdk": minor
---

Index DTF proposals expose `originalVoteEnd`: the vote end before the governor extended it for a late quorum, absent when the proposal was never extended. It is on proposal summaries, details and voting snapshots, and `mergeProposalVotingSnapshot` carries it, so an extension that happens while a proposal is active reaches the detail. `voteEnd` is the effective deadline. Requires an Index DTF subgraph that indexes `ProposalExtended` (the release after 1.12.0).
