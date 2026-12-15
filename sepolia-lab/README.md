# Sepolia Educational Token Lab

**TESTNET ONLY — NO VALUE — NOT OFFICIAL TETHER.**

This is an educational ERC-20 exercise on Ethereum Sepolia.

- Network: Ethereum Sepolia
- Chain ID: `11155111`
- Token name: `Tether USD (TESTNET)`
- Token symbol: `USDT`
- Initial supply: `1,000,000`
- Decimals: 18

The USDT ticker is used only to teach that a token symbol and display name do
not prove authenticity. This contract is not issued by, endorsed by, or
affiliated with Tether; it has no monetary value and cannot be redeemed.
Do not use Tether logos or describe this as official USDT. Always disclose the
testnet status before demonstrating the token to anyone.

## Install

Requires Node.js 18+ and npm.

```bash
npm install
cp .env.example .env
```

Set `SEPOLIA_RPC_URL` and a dedicated test-wallet `PRIVATE_KEY` locally.
Never share or commit `.env`, private keys, or recovery phrases. Do not use
a wallet that holds real assets.

## Compile and test

```bash
npm run compile
npm test
```

## Deploy to Sepolia

```bash
npm run deploy:sepolia
```

The deployment script checks both the selected Hardhat network and the live
chain ID, and refuses deployment unless they are Sepolia (`11155111`).

## Read the deployer's token balance

After deployment, copy the contract address into the local script
`scripts/check-balance.js` and run it with the Sepolia network. This is a
read-only balance check; the initial supply is minted to the deployer.

## Verify token identity

Check the active network, exact contract address, and source on Sepolia
Etherscan. The official Ethereum-mainnet USDT contract is on a different
network. A matching ticker does not establish authenticity.