# Sepolia Educational Token Lab

**TESTNET ONLY — NO VALUE — NOT OFFICIAL TETHER.**

This project is a classroom demonstration of ERC-20 token identity on Ethereum Sepolia.

- Network: Ethereum Sepolia
- Chain ID: `11155111`
- Token name: `USDT Testnet Demo (Not Tether)`
- Token symbol: `USDT`
- Initial supply: `1,000,000`
- Decimals: OpenZeppelin ERC-20 default (18)

The ticker is used to demonstrate why a symbol is not proof of authenticity.
This contract is not issued by, endorsed by, or affiliated with Tether; it has
no monetary value and cannot be redeemed. Do not use Tether logos or claim this
is official USDT.

## Install

Requires Node.js 18+ and npm.

```bash
npm install
cp .env.example .env
```

Fill `.env` locally. Use only a dedicated test wallet with no real assets.
Never share or commit private keys or recovery phrases.

## Compile and test

```bash
npm run compile
npm test
```

## Deploy

```bash
npm run deploy:sepolia
```

The deployment script checks both the Hardhat network name and live chain ID.
It refuses deployment unless the chain is Sepolia (`11155111`).

## Verify

Check the active network, contract address, and verified source on Sepolia
Etherscan. A token symbol alone does not establish identity.