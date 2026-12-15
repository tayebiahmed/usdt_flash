const hre = require("hardhat");

// Paste the deployed Sepolia contract address here locally.
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";

const ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function getChainId() view returns (uint256)"
];

async function main() {
  const network = await hre.ethers.provider.getNetwork();
  if (hre.network.name !== "sepolia" || network.chainId !== 11155111n) {
    throw new Error(`REFUSED: Sepolia only. Current chainId=${network.chainId}`);
  }

  if (!hre.ethers.isAddress(CONTRACT_ADDRESS) ||
      CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
    throw new Error("Set CONTRACT_ADDRESS to your deployed Sepolia contract address.");
  }

  const [signer] = await hre.ethers.getSigners();
  const wallet = await signer.getAddress();
  const token = new hre.ethers.Contract(CONTRACT_ADDRESS, ABI, hre.ethers.provider);

  const [name, symbol, decimals, rawBalance, tokenChainId] = await Promise.all([
    token.name(),
    token.symbol(),
    token.decimals(),
    token.balanceOf(wallet),
    token.getChainId()
  ]);

  if (tokenChainId !== 11155111n) {
    throw new Error(`Contract reports unexpected chain id: ${tokenChainId}`);
  }

  console.log("Wallet:", wallet);
  console.log("Token:", name, `(${symbol})`);
  console.log("Balance:", hre.ethers.formatUnits(rawBalance, decimals));
  console.log("Chain ID:", tokenChainId.toString());
  console.log("Read-only check. TESTNET ONLY — NO VALUE — NOT OFFICIAL TETHER.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});