const hre = require("hardhat");

async function main() {
  if (hre.network.name !== "sepolia") {
    throw new Error(`Refusing network: expected sepolia, got ${hre.network.name}`);
  }

  const network = await hre.ethers.provider.getNetwork();
  if (network.chainId !== 11155111n) {
    throw new Error(`Wrong chain ID: ${network.chainId}; expected 11155111`);
  }

  const blockNumber = await hre.ethers.provider.getBlockNumber();
  console.log(JSON.stringify({
    ok: true,
    network: "Ethereum Sepolia",
    chainId: Number(network.chainId),
    latestBlock: blockNumber,
    message: "RPC connectivity verified. No wallet key or transaction was used."
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
