import type { Address } from "viem";

import type { SupportedChainId } from "@/config";

import { SdkError } from "@/lib/errors";

/** Chains with deployed Yield DTF protocol + subgraph coverage. */
export type YieldDtfChainId = 1 | 8453;

export const yieldDtfChainIds = [1, 8453] as const satisfies readonly YieldDtfChainId[];

export const FACADE_READ_ADDRESS: Record<YieldDtfChainId, Address> = {
  1: "0x9d49b363d492725412bf8350bBb525B7a80a7470",
  8453: "0xE41416d8dC94ac1F6d12282d6D46B714F39a87d9",
};

export const FACADE_ACT_ADDRESS: Record<YieldDtfChainId, Address> = {
  1: "0xCa60954E8819827B0C56e1ec313175fE68712d98",
  8453: "0x72Be467048a4D9CbcC599251243f3eD9F46a42f5",
};

export const RSR_ADDRESS: Record<YieldDtfChainId, Address> = {
  1: "0x320623b8E4fF03373931769A31Fc52A4E78B5d70",
  8453: "0xaB36452DbAC151bE02b16Ca17d8919826072f64a",
};

export function requireYieldDtfChainId(chainId: SupportedChainId): YieldDtfChainId {
  if (chainId === 1 || chainId === 8453) {
    return chainId;
  }

  throw new SdkError({
    code: "INVALID_INPUT",
    message: `Yield DTFs are not deployed on chain ${chainId}.`,
    meta: { chainId, product: "yield" },
  });
}
