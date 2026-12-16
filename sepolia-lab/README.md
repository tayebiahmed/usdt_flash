# TUSDT-EDU — Ethereum Sepolia Educational Lab

**TESTNET ONLY · NO FINANCIAL VALUE · NOT OFFICIAL USDT · NOT TRUEUSD · NOT ISSUED BY TETHER.**

This project deploys an independent educational ERC-20 token to **Ethereum Sepolia only**.

- Network: Ethereum Sepolia
- Chain ID: `11155111`
- Contract: `EducationalUSDT`
- Token name: `TUSDT (Sepolia Educational Token)`
- Token symbol: `TUSDT-EDU`
- Decimals: `18`
- Initial supply: `1,000,000 TUSDT-EDU`

The token is not issued, endorsed, backed, or redeemable by Tether or TrustToken. It is not USDT or TrueUSD and has no monetary value. The distinct name and ticker are intentional. Never describe its balance as real funds or use it to mislead another person.

## Local setup

Requires Node.js 22+.

```bash
npm install
cp .env.example .env
```

Set `SEPOLIA_RPC_URL` and `PRIVATE_KEY` in your local, untracked `.env` file. Use only a dedicated test wallet with no real assets. Never share or commit a private key or recovery phrase. The project does not need your recovery phrase.

## Compile and test

```bash
npm run compile
npm test
```

## Deploy to Sepolia

```bash
npm run deploy:sepolia
```

The deploy script verifies chain ID `11155111` and refuses other networks. It writes the public contract address and metadata to `deployments/sepolia.json`. Deployment requires a wallet signature and Sepolia test ETH for gas.

## GitHub Actions deployment

The workflow expects two repository Actions secrets:

- `SEPOLIA_PRIVATE_KEY`: private key for a dedicated Sepolia-only test wallet. Never paste it into chat, source code, issues, or commits.
- `SEPOLIA_RPC_URL`: an HTTPS Sepolia RPC endpoint. Keep its API token private and rotate it if exposed.

After adding both secrets in the repository's Actions secrets settings, run **Deploy Demo Token to Sepolia** from the Actions tab. The workflow compiles and tests before requesting deployment. The transaction is signed by the configured test wallet in the workflow; do not use a wallet containing real assets.

## Sepolia wallet interface

Open the published interface in a browser with MetaMask (or another compatible injected wallet). Connect only on Sepolia, enter the published contract address from `deployments/sepolia.json`, and verify the token name and symbol before reading a balance. Any transfer must be reviewed and approved in the wallet. The interface must never request a seed phrase or private key.

The interface checks for the educational token identity `TUSDT-EDU`; this is not proof of financial value or an official issuer.

## Verification

After deployment, verify the address and transaction on [Sepolia Etherscan](https://sepolia.etherscan.io/). Do not use Ethereum Mainnet for this lab.

**Safety:** this is a classroom test token only. Never present it as USDT, TrueUSD, cash, or a redeemable asset.
