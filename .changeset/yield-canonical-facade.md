---
"@reserve-protocol/sdk": patch
---

Read Yield DTF prices and quotes from the Facade owned by the protocol multisig (`FACADE_READ_ADDRESS`) instead of the older Facade owned by a deployer account. Both route every function the SDK calls to the same facet.
