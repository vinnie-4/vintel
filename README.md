# Vintel Tool — Trading DBot Structure

```text
vintel/
├── api/
│   └── deriv/
│       └── oauth/
│           └── token.ts
├── public/
│   └── assets/
│       ├── icons/
│       └── images/
├── src/
│   ├── pages/
│   │   └── bot-builder/
│   │       ├── bot-builder.tsx
│   │       ├── workspace-wrapper.tsx
│   │       ├── workspace.scss
│   │       ├── toolbar/
│   │       │   ├── toolbar.tsx
│   │       │   ├── toolbar-button.tsx
│   │       │   ├── toolbar-icon.tsx
│   │       │   └── workspace-group.tsx
│   │       ├── toolbox/
│   │       │   ├── toolbox.tsx
│   │       │   ├── toolbox-items.tsx
│   │       │   ├── toolbox.scss
│   │       │   └── search-box/
│   │       └── quick-strategy/
│   │           ├── quick-strategy.tsx
│   │           ├── form.tsx
│   │           ├── config.ts
│   │           ├── inputs/
│   │           ├── selects/
│   │           ├── parts/
│   │           └── form-wrappers/
│   ├── external/
│   │   └── bot-skeleton/
│   │       ├── index.js
│   │       ├── examples/
│   │       │   └── xml-examples/
│   │       │       ├── money-management/
│   │       │       ├── price-actions/
│   │       │       ├── random/
│   │       │       ├── risk-management/
│   │       │       ├── tools/
│   │       │       └── misc/
│   │       ├── scratch/
│   │       │   ├── dbot.js
│   │       │   ├── dbot-store.js
│   │       │   ├── blockly.js
│   │       │   ├── blocks/
│   │       │   │   ├── Binary/
│   │       │   │   │   ├── Trade Definition/
│   │       │   │   │   ├── Before Purchase/
│   │       │   │   │   ├── During Purchase/
│   │       │   │   │   ├── After Purchase/
│   │       │   │   │   ├── Tick Analysis/
│   │       │   │   │   ├── Indicators/
│   │       │   │   │   └── Tools/
│   │       │   │   ├── Advanced/
│   │       │   │   │   ├── Functions/
│   │       │   │   │   ├── List/
│   │       │   │   │   ├── Loops/
│   │       │   │   │   └── Variable/
│   │       │   │   ├── Logic/
│   │       │   │   ├── Math/
│   │       │   │   └── Text/
│   │       │   ├── hooks/
│   │       │   │   ├── colours.js
│   │       │   │   ├── workspace.js
│   │       │   │   └── ...
│   │       │   └── xml/
│   │       │       └── main.xml
│   │       ├── services/
│   │       │   ├── api/
│   │       │   └── tradeEngine/
│   │       │       ├── Interface/
│   │       │       ├── trade/
│   │       │       └── utils/
│   │       └── utils/
│   ├── stores/
│   │   └── blockly-store.ts
│   ├── types/
│   │   ├── blockly.types.ts
│   │   └── dbot.types.ts
│   └── xml/
│       ├── strategy templates
│       └── money-management templates
├── brand.config.json
├── package.json
├── vercel.json
└── README.md
```

## DBot workspace layout

```text
┌─────────────────────────────────────────────────────────────────────┐
│                         DBot WORKSPACE                              │
├──────────────────────┬──────────────────────────────────────────────┤
│                      │  Workspace toolbar                           │
│  BLOCK TOOLBOX       ├──────────────────────────────────────────────┤
│                      │                                              │
│  Trade Parameters    │  ┌────────────────────┐                      │
│  Purchase Conditions│  │ Trade Parameters   │                      │
│  Sell Conditions     │  └────────────────────┘                      │
│  Restart Trading     │                                              │
│  Conditions          │  ┌────────────────────┐                       │
│  Analysis            │  │ Purchase Conditions│                      │
│  Logic               │  └────────────────────┘                       │
│  Math                │                                              │
│  Text                │  ┌────────────────────┐                       │
│  Lists               │  │ Sell Conditions    │                       │
│  Variables           │  └────────────────────┘                       │
│  Functions           │                                              │
│                      │  ┌────────────────────────┐                   │
│                      │  │ Restart Trading        │                   │
│                      │  │ Conditions             │                   │
│                      │  └────────────────────────┘                   │
│                      │                                              │
├──────────────────────┴──────────────────────────────────────────────┤
│                    BOT EXECUTION / TRANSACTIONS                     │
└─────────────────────────────────────────────────────────────────────┘
```

## Strategy block sequence

```text
Trade Parameters
       │
       ▼
Purchase Conditions  (before_purchase)
       │
       ▼
Purchase / Contract
       │
       ├──────────────► Sell Conditions (during_purchase)
       │
       ▼
After Purchase (after_purchase)
       │
       ▼
Check Result / Read Details
       │
       ▼
Restart Trading Conditions
       │
       ▼
trade_again
```

## Blockly block groups

| Group | Block area |
|---|---|
| Trade Parameters | Market, symbol, trade type, contract type, duration, stake, trade options, restart settings |
| Purchase Conditions | Purchase decision, proposal and purchase flow |
| Sell Conditions | Open-contract checks, sell-at-market and sell-price conditions |
| Restart Trading Conditions | Result checks, trade-again and post-trade logic |
| Analysis | Tick analysis, last digit, OHLC, candle and trend data |
| Indicators | SMA, EMA, RSI, Bollinger Bands and MACD |
| Tools | Balance, totals, notifications, time and utility blocks |
| Logic | Conditions, comparisons, boolean operations |
| Math | Numbers, arithmetic, random values and calculations |
| Text | Text values and text operations |
| Lists | List creation, access, sorting and modification |
| Variables | Variable creation, get and set |
| Functions | Procedure definitions and calls |

## Main source responsibilities

| Path | Responsibility |
|---|---|
| `src/pages/bot-builder/` | DBot page, workspace wrapper, toolbox, toolbar and Quick Strategy UI |
| `src/external/bot-skeleton/scratch/dbot.js` | DBot workspace initialization and lifecycle |
| `src/external/bot-skeleton/scratch/blockly.js` | Blockly configuration and block integration |
| `src/external/bot-skeleton/scratch/blocks/` | Trading, analysis, indicator and standard Blockly blocks |
| `src/external/bot-skeleton/scratch/hooks/` | Blockly workspace, renderer and colour hooks |
| `src/external/bot-skeleton/scratch/xml/main.xml` | Default DBot workspace XML |
| `src/external/bot-skeleton/services/api/` | Deriv market data and API services |
| `src/external/bot-skeleton/services/tradeEngine/` | Proposals, purchases, open contracts, selling and trade state |
| `src/external/bot-skeleton/examples/xml-examples/` | Example DBot strategies |
| `src/stores/blockly-store.ts` | Blockly application state |
| `src/types/blockly.types.ts`, `src/types/dbot.types.ts` | Blockly and DBot type definitions |
| `src/xml/` | Strategy XML templates |
| `api/deriv/oauth/token.ts` | Server-side Deriv OAuth token exchange |
