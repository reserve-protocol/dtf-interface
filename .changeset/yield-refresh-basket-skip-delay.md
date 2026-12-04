---
"@reserve-protocol/sdk": minor
---

Yield DTF 4.3.0: `prepareYieldDtfRefreshBasket` accepts `skipTradingDelay`. With `true` it encodes `refreshBasket(true)`, the 4.3.0 overload that lets governance switch the basket without the trading delay. The default stays `refreshBasket()`, which on 4.3.0 waits the full `tradingDelay` and is the only form that earlier versions accept. `basketHandlerAbi` includes the new overload.
