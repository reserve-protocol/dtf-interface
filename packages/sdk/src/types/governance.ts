import type { Address, Hex } from "viem";

import type { SupportedChainId } from "@/config";
import type { ContractCall } from "@/lib/contract-call";
import type { DtfParams } from "@/types/common";
import type { Amount, Token } from "@/types/common";
import type { IndexDtf } from "@/types/index-dtf";

export type IndexDtfGovernanceInput = Address | readonly Address[];

export type GetIndexDtfProposalsOptions = {
  readonly limit?: number;
};

type GetIndexDtfProposalsByAddressParams = DtfParams & {
  readonly dtf?: never;
  readonly governanceAddresses?: never;
};

type GetIndexDtfProposalsByDtfParams = {
  readonly address?: never;
  readonly chainId?: never;
  readonly dtf: IndexDtf;
  readonly governanceAddresses?: never;
};

type GetIndexDtfProposalsByGovernanceParams = {
  readonly address?: Address;
  readonly chainId: SupportedChainId;
  readonly dtf?: never;
  readonly governanceAddresses: IndexDtfGovernanceInput;
};

export type GetIndexDtfProposalsParams = GetIndexDtfProposalsOptions &
  (GetIndexDtfProposalsByAddressParams | GetIndexDtfProposalsByDtfParams | GetIndexDtfProposalsByGovernanceParams);

export type GetAllIndexDtfProposalsParams = {
  readonly chainId: SupportedChainId;
  readonly limit?: number;
  readonly offset?: number;
  readonly states?: readonly ProposalState[];
};

export type GetIndexDtfProposalParams = {
  readonly proposalId: string;
} & DtfParams;

export type GetIndexDtfProposalVotingSnapshotParams = {
  readonly chainId: SupportedChainId;
  readonly proposalId: string;
};

export type GetIndexDtfDelegatesParams = {
  readonly chainId: SupportedChainId;
  readonly stToken: Address;
  readonly limit?: number;
};

export type GetIndexDtfGuardiansParams = DtfParams | { readonly dtf: IndexDtf };

export type GetIndexDtfVoterStateParams = {
  readonly chainId: SupportedChainId;
  readonly stToken: Address;
  readonly account: Address;
};

export type GetIndexDtfOptimisticVotesParams = {
  readonly chainId: SupportedChainId;
  readonly voteToken: Address;
  readonly account: Address;
};

export type GetIndexDtfPastOptimisticVotesParams = GetIndexDtfOptimisticVotesParams & {
  readonly timepoint?: bigint;
};

export type GetIndexDtfOptimisticProposalContextParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly proposalId: string | bigint;
  readonly isOptimistic?: boolean;
  readonly voteToken?: Address;
  readonly snapshot?: bigint;
  readonly vetoThreshold?: bigint;
  /** Skips the vote token `decimals()` read when the caller already knows it. */
  readonly voteTokenDecimals?: number;
};

export type GetIndexDtfLegacyVoteLocksParams =
  | DtfParams
  | { readonly dtf: IndexDtf }
  | {
      readonly chainId: SupportedChainId;
      readonly currentVoteLock: Address;
      readonly legacyGovernance: readonly Address[];
    };

export type GetIndexDtfOptimisticGovernanceParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
};

export type GetIndexDtfProposalThrottleChargesParams = GetIndexDtfOptimisticGovernanceParams & {
  readonly account: Address;
};

export type GetIndexDtfProposerStateParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly account: Address;
  readonly timepoint?: bigint;
  /** Skips the extra vote token `decimals()` read when the caller already knows it. */
  readonly voteTokenDecimals?: number;
};

export type GetIndexDtfProposalVotesParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly proposalId: string | bigint;
  /** Skips the extra vote token `decimals()` read when the caller already knows it. */
  readonly voteTokenDecimals?: number;
};

export type GetIndexDtfProposalVoterStateParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly account: Address;
  readonly proposal: Pick<
    IndexDtfProposalDetail,
    "id" | "isOptimistic" | "optimistic" | "voteStart" | "voteToken" | "votes"
  >;
};

export type GetIndexDtfOptimisticProposalVoterStateParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly account: Address;
  readonly proposal: Pick<IndexDtfProposalDetail, "id" | "optimistic" | "voteStart" | "voteToken" | "votes">;
};

export type ProposalState =
  | "PENDING"
  | "ACTIVE"
  | "CANCELED"
  | "DEFEATED"
  | "SUCCEEDED"
  | "QUEUED"
  | "EXPIRED"
  | "EXECUTED"
  | "VETOED"
  | "QUORUM_NOT_REACHED"
  | (string & {});

export type ProposalVotingState = {
  readonly state: ProposalState;
  readonly deadline: number | null;
  readonly quorum: boolean;
  readonly forVotesReachedQuorum: boolean;
  readonly participationQuorumReached: boolean;
  readonly vetoReached: boolean;
  readonly threshold: ProposalVotingThreshold;
  readonly for: number;
  readonly against: number;
  readonly abstain: number;
};

export type ProposalVotingThreshold = {
  readonly currentVotes: Amount;
  readonly targetVotes?: Amount;
  readonly progress: number;
  readonly reached: boolean;
  readonly hasTarget: boolean;
};

export type IndexDtfOptimisticGovernanceParams = {
  readonly vetoDelay: bigint;
  readonly vetoPeriod: bigint;
  readonly vetoThreshold: bigint;
};

export type IndexDtfOptimisticProposalContext = {
  readonly proposalId: string;
  readonly voteToken: Address;
  readonly snapshot: bigint;
  readonly snapshotSupply: Amount;
  readonly vetoThreshold: bigint;
  readonly vetoThresholdVotes: Amount;
};

export type IndexDtfOptimisticGovernance = {
  readonly governance: Address;
  readonly token: Address;
  readonly timelock: Address;
  readonly selectorRegistry: Address;
  readonly lateQuorumVoteExtension: bigint;
  readonly proposalThrottleCapacity: bigint;
  readonly optimisticParams: IndexDtfOptimisticGovernanceParams;
  readonly optimisticProposers: readonly Address[];
  readonly guardians: readonly Address[];
};

export type IndexDtfProposalSummary = {
  readonly id: string;
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly timelock: Address;
  readonly voteToken: Address;
  readonly dtf?: DtfParams;
  readonly proposer: Address;
  readonly description: string;
  readonly state: ProposalState;
  readonly creationTime: number;
  readonly creationBlock: number;
  readonly voteStart: number;
  readonly voteEnd: number;
  /** Vote end before the governor extended it for a late quorum; absent when the proposal was never extended. */
  readonly originalVoteEnd?: number;
  readonly executionETA?: number;
  readonly executionTime?: number;
  readonly executionBlock?: number;
  readonly quorumVotes: Amount;
  readonly forWeightedVotes: Amount;
  readonly againstWeightedVotes: Amount;
  readonly abstainWeightedVotes: Amount;
  /** Decimals of the vote token; vote weights, quorum and thresholds use them. Treated as 18 when missing. */
  readonly voteTokenDecimals?: number;
  readonly isOptimistic?: boolean;
  readonly wasChallenged?: boolean;
  readonly challengedProposalId?: string;
  readonly vetoThreshold?: bigint;
  readonly optimistic?: IndexDtfOptimisticProposalContext;
  readonly votingState: ProposalVotingState;
};

export type IndexDtfProposalList = {
  readonly proposals: readonly IndexDtfProposalSummary[];
  readonly proposalCount: number;
};

export type IndexDtfVoteChoice = "FOR" | "AGAINST" | "ABSTAIN";

export type IndexDtfProposalVote = {
  readonly voter: Address;
  readonly choice: IndexDtfVoteChoice;
  readonly weight: Amount;
};

export type IndexDtfProposalVotingSnapshot = {
  readonly id: string;
  readonly governance: Address;
  readonly voteToken: Address;
  readonly state: ProposalState;
  readonly voteStart: number;
  readonly voteEnd: number;
  /** Vote end before the governor extended it for a late quorum; absent when the proposal was never extended. */
  readonly originalVoteEnd?: number;
  readonly quorumVotes: Amount;
  readonly forWeightedVotes: Amount;
  readonly againstWeightedVotes: Amount;
  readonly abstainWeightedVotes: Amount;
  readonly voteTokenDecimals?: number;
  readonly isOptimistic?: boolean;
  readonly vetoThreshold?: bigint;
  readonly optimistic?: IndexDtfOptimisticProposalContext;
  readonly votes: readonly IndexDtfProposalVote[];
  readonly votingState: ProposalVotingState;
};

export type IndexDtfDecodedCalldata = {
  readonly index: number;
  readonly target: Address;
  readonly contract: string;
  readonly functionName: string;
  readonly signature: string;
  readonly parameters: readonly string[];
  readonly params: readonly unknown[];
  readonly callData: `0x${string}`;
};

export type IndexDtfUnknownCalldata = {
  readonly index: number;
  readonly target: Address;
  readonly contract: string;
  readonly callData: `0x${string}`;
};

export type IndexDtfDecodedContractGroup = {
  readonly target: Address;
  readonly contract: string;
  readonly calls: readonly IndexDtfDecodedCalldata[];
};

export type IndexDtfUnknownContractGroup = {
  readonly target: Address;
  readonly contract: string;
  readonly calls: readonly IndexDtfUnknownCalldata[];
};

export type IndexDtfProposalDecoded = {
  readonly contracts: Readonly<Record<Address, string>>;
  readonly dataByContract: readonly IndexDtfDecodedContractGroup[];
  readonly unknownContracts: readonly IndexDtfUnknownContractGroup[];
  readonly calls: readonly IndexDtfDecodedCalldata[];
  readonly unknownCalls: readonly IndexDtfUnknownCalldata[];
};

export type IndexDtfProposalDetail = IndexDtfProposalSummary & {
  readonly txnHash: Hex;
  readonly timelockId?: Hex;
  readonly queueBlock?: number;
  readonly queueTxnHash?: Hex;
  readonly queueTime?: number;
  readonly cancellationTime?: number;
  readonly targets: readonly Address[];
  readonly calldatas: readonly `0x${string}`[];
  readonly votes: readonly IndexDtfProposalVote[];
  readonly forDelegateVotes: number;
  readonly againstDelegateVotes: number;
  readonly abstainDelegateVotes: number;
  readonly executionTxnHash?: `0x${string}`;
  readonly decoded: IndexDtfProposalDecoded;
};

export type IndexDtfDelegate = {
  readonly address: Address;
  readonly delegatedVotes: Amount;
  readonly optimisticDelegatedVotes: Amount;
  readonly weightedVotes: number;
  readonly optimisticWeightedVotes: number;
  readonly numberVotes: number;
  readonly numberOptimisticVotes: number;
  readonly hasBeenStandardDelegate: boolean;
  readonly hasBeenOptimisticDelegate: boolean;
  readonly tokenHoldersRepresentedAmount: number;
  readonly optimisticTokenHoldersRepresentedAmount: number;
};

export type IndexDtfDelegates = {
  readonly delegates: readonly IndexDtfDelegate[];
  readonly normalDelegates: readonly IndexDtfDelegate[];
  readonly optimisticDelegates: readonly IndexDtfDelegate[];
  readonly totalDelegates: number;
  readonly currentDelegates: number;
  readonly totalNormalDelegates: number;
  readonly currentNormalDelegates: number;
  readonly totalOptimisticDelegates: number;
  readonly currentOptimisticDelegates: number;
  readonly voteSupply: Amount;
};

export type IndexDtfGuardianGroup =
  | {
      readonly governance: Address;
      readonly timelock: Address;
      readonly guardians: readonly Address[];
    }
  | {
      readonly governance: undefined;
      readonly timelock: undefined;
      readonly guardians: readonly Address[];
    };

export type IndexDtfGuardians = {
  readonly owner: IndexDtfGuardianGroup;
  readonly basket: IndexDtfGuardianGroup;
  readonly dao: IndexDtfGuardianGroup;
  readonly all: readonly Address[];
};

export type IndexDtfVoterState = {
  readonly account: Address;
  readonly delegate: Address;
  readonly optimisticDelegate: Address | null;
  readonly balance: Amount;
  readonly votingPower: Amount;
  readonly votingWeight: number;
  readonly optimisticVotingPower: Amount | null;
  readonly voteSupply: Amount;
  readonly isSelfDelegated: boolean;
  readonly isOptimisticSelfDelegated: boolean;
  readonly hasVotingPower: boolean;
  readonly hasOptimisticVotingPower: boolean;
};

export type IndexDtfProposerState = {
  readonly account: Address;
  readonly governance: Address;
  readonly votingPower: Amount;
  readonly proposalThreshold: Amount;
  readonly canPropose: boolean;
};

export type IndexDtfProposalVotes = {
  readonly againstVotes: Amount;
  readonly forVotes: Amount;
  readonly abstainVotes: Amount;
};

export type IndexDtfProposalVoterState = {
  readonly account: Address;
  readonly votingPower: Amount;
  readonly vote: string | null;
  readonly hasVoted: boolean;
  readonly hasVotingPower: boolean;
};

export type IndexDtfOptimisticProposalVoterState = {
  readonly account: Address;
  readonly optimisticVotingPower: Amount | null;
  readonly vote: string | null;
  readonly hasVoted: boolean;
  readonly hasOptimisticVotingPower: boolean;
};

export type IndexDtfVoteSupport = 0 | 1 | 2;

export type IndexDtfProposalPayload = {
  readonly governance: Address;
  readonly timelock?: Address;
  readonly timelockId?: Hex;
  readonly targets: readonly Address[];
  readonly calldatas: readonly Hex[];
  readonly description: string;
};

export type IndexDtfCall = ContractCall;

export type IndexDtfVoteParams = {
  readonly chainId: SupportedChainId;
  readonly governance: Address;
  readonly proposalId: string | bigint;
  readonly support: IndexDtfVoteSupport;
};

export type VoteIndexDtfProposalParams = IndexDtfVoteParams;

export type IndexDtfProposalActionParams = {
  readonly chainId: SupportedChainId;
  readonly proposal: IndexDtfProposalPayload;
};

export type QueueIndexDtfProposalParams = IndexDtfProposalActionParams;

export type ExecuteIndexDtfProposalParams = IndexDtfProposalActionParams;

export type CancelIndexDtfProposalParams = IndexDtfProposalActionParams;

export type ProposeIndexDtfProposalParams = IndexDtfProposalActionParams;

export type SubmitOptimisticIndexDtfProposalParams = IndexDtfProposalActionParams;

// --- Cross-DTF governance reads (governance dashboard) ---

export type IndexDtfChainScope = {
  /** Index DTF chains to read. Default: every supported chain. */
  readonly chainIds?: readonly SupportedChainId[];
};

export type GovernedIndexDtf = {
  readonly address: Address;
  readonly chainId: SupportedChainId;
  readonly symbol: string;
  readonly name: string;
};

export type GetIndexDtfProposalFeedParams = IndexDtfChainScope & {
  /** Creation-time window, unix seconds inclusive. `since` defaults to the last 60 days. */
  readonly since?: number;
  readonly until?: number;
  /** Max proposals per chain inside the window, newest first. Default: the 10k ceiling. */
  readonly limit?: number;
};

export type IndexDtfProposalFeedItem = Omit<IndexDtfProposalSummary, "dtf"> & {
  /** The DTF an owner/trading governance controls, or every DTF staked through the vault for a vault DAO governance. */
  readonly dtfs: readonly GovernedIndexDtf[];
  /** Distinct voters per choice, same fields as the proposal detail. */
  readonly forDelegateVotes: number;
  readonly againstDelegateVotes: number;
  readonly abstainDelegateVotes: number;
};

export type GetIndexDtfTopVotersParams = IndexDtfChainScope & {
  /** Max voters returned across all chains. Default 20. */
  readonly limit?: number;
};

export type IndexDtfTopVoter = {
  readonly chainId: SupportedChainId;
  readonly address: Address;
  readonly stToken: Token;
  readonly underlying: Token;
  readonly numberVotes: number;
  readonly numberOptimisticVotes: number;
  readonly delegatedVotes: Amount;
  readonly tokenHoldersRepresented: number;
  readonly dtfs: readonly GovernedIndexDtf[];
};

export type GetIndexDtfVoteLockTotalsParams = IndexDtfChainScope;

export type IndexDtfVoteLockTotals = {
  readonly chainId: SupportedChainId;
  readonly stToken: Token;
  readonly underlying: Token;
  /** Underlying currently held by the vault (`totalAssets`). */
  readonly staked: Amount;
  readonly shareSupply: Amount;
  /** Underlying sitting in unstaking locks that are not yet claimed or cancelled. */
  readonly pendingUnstake: Amount;
  readonly pendingUnstakeCount: number;
  readonly dtfs: readonly GovernedIndexDtf[];
};

export type IndexDtfVoteLockLifetimeTotals = {
  readonly chainId: SupportedChainId;
  readonly stToken: Token;
  readonly underlying: Token;
  readonly lifetimeDeposited: Amount;
  readonly lifetimeWithdrawn: Amount;
  readonly positionCount: number;
};

export type GetIndexDtfGovernanceActivityParams = IndexDtfChainScope & {
  /** Max events returned across all chains. Default 50. */
  readonly limit?: number;
};

type IndexDtfGovernanceActivityBase = {
  readonly chainId: SupportedChainId;
  readonly timestamp: number;
  readonly txnHash: Hex;
  /** Who acted. Guardian cancellations go through the timelock, so that row carries the timelock address. */
  readonly account: Address;
  readonly dtfs: readonly GovernedIndexDtf[];
};

export type IndexDtfGovernanceVoteActivity = IndexDtfGovernanceActivityBase & {
  readonly type: "vote";
  readonly governance: Address;
  readonly proposalId: string;
  readonly choice: IndexDtfVoteChoice;
  readonly weight: Amount;
};

export type IndexDtfGovernanceProposalActivity = IndexDtfGovernanceActivityBase & {
  readonly type: "proposal-created" | "proposal-queued" | "proposal-executed" | "proposal-canceled";
  readonly governance: Address;
  readonly proposalId: string;
};

export type IndexDtfGovernanceStakeActivity = IndexDtfGovernanceActivityBase & {
  readonly type: "stake" | "unstake";
  readonly stToken: Token;
  readonly underlying: Token;
  readonly amount: Amount;
};

export type IndexDtfGovernanceActivity =
  | IndexDtfGovernanceVoteActivity
  | IndexDtfGovernanceProposalActivity
  | IndexDtfGovernanceStakeActivity;

export type GetIndexDtfVoteLockDependentsParams = {
  readonly chainId: SupportedChainId;
  readonly voteLock: Address;
};

export type IndexDtfVoteLockDependent = {
  readonly address: Address;
  readonly symbol: string;
  readonly name: string;
  // True while the DTF's owner timelock (voting with this vote lock) still holds the Folio admin role.
  readonly governedByVoteLock: boolean;
};
