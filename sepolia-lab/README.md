# Demo USDT (Sepolia) — Educational Lab

**TESTNET ONLY — NO VALUE — NOT OFFICIAL USDT — NOT ISSUED BY TETHER.**

This project deploys an educational ERC-20 token to Ethereum Sepolia only.

- Network: Ethereum Sepolia
- Chain ID: `11155111`
- Token name: `Demo USDT (Sepolia)`
- Token symbol: `tUSDT` (intentionally distinct from official USDT)
- Initial supply: `1,000,000`
- Decimals: `18`

This token is not issued, endorsed, backed, or redeemable by Tether. It is not real USDT and has no monetary value. Its distinct name and ticker are intentional to prevent confusion. Do not rename the ticker to `USDT`: wallet token lists may show only the ticker, which could mislead viewers into believing this is the official Tether token.

## Local setup

Requires Node.js 22+.

```bash
npm install
cp .env.example .env
```

Set `SEPOLIA_RPC_URL` and a dedicated test-wallet `PRIVATE_KEY` in your local `.env`. Never share or commit private keys or recovery phrases. Use a wallet that holds no real assets.

## Compile and test

```bash
npm run compile
npm test
```

## Deploy

```bash
npm run deploy:sepolia
```

The deployment script checks the live chain ID and refuses any network other than Sepolia. It writes the public contract details to `deployments/sepolia.json`.

### GitHub Actions deployment

Add a repository Actions secret named `SEPOLIA_PRIVATE_KEY` containing a dedicated Sepolia-only test wallet key. Do not paste it into chat, source code, issues, or commits. Ensure the wallet has Sepolia test ETH for gas. Then run **Deploy Demo Token to Sepolia** from the Actions tab.

## Wallet interface

The static interface connects to MetaMask or another compatible injected wallet, checks Sepolia, displays the published contract address, and requests token import using the wallet's standard asset-watch prompt. It never requests a seed phrase or private key.

The token may be added manually to a compatible wallet using the verified contract address from the deployment record. Wallet display behavior varies by wallet.

## GitHub Pages

The Pages workflow publishes the contents of this folder. Enable GitHub Pages with **GitHub Actions** as the build and deployment source in repository Settings if Pages is not already enabled.

**Safety:** never present this test token or its balance as real USDT, and never send it to anyone in a way that could mislead them.