# USDT_FLASH — Nile Testnet Demo

This project is an educational, independent test token demonstration for the TRON Nile Testnet. It is not issued by Tether, is not official USDT, has no monetary value, and must never be represented as a real USDT balance.

## Contents
- `contracts/NileDemoToken.sol`: independent TRC20-style demo token (NDT).
- `site/index.html`: Arabic web interface for connecting to TronLink on Nile, checking a demo-token balance, and sending a test transfer after wallet approval.

## Safety and network
Use Nile Testnet only. Never enter a seed phrase or private key into this site. Wallet approval is required for every transaction. Do not use the TRON Mainnet or real funds.

## Deployment
1. Open the Solidity contract in TronIDE and compile it with a compatible Solidity compiler.
2. Connect TronLink configured for Nile Testnet and deploy the contract.
3. Copy the deployed contract address into the site configuration where indicated in `site/index.html`.
4. Serve the `site/` directory as a static website. For GitHub Pages, configure Pages to deploy from the `main` branch and `/site` folder (if available), or move the site's `index.html` to the repository root.

A transaction ID is evidence of a testnet transaction only. Wallet display support for Nile tokens varies.


## Security training lab
Open [`security-lab.html`](./security-lab.html) for a read-only Sepolia token-authenticity lesson. It does not deploy tokens, add assets, sign messages, or send transactions.
