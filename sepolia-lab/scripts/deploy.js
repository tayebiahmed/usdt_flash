const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const chain = await hre.ethers.provider.getNetwork();
  if (hre.network.name !== "sepolia" || chain.chainId !== 11155111n) {
    throw new Error(`REFUSED: Sepolia only. network=${hre.network.name}, chainId=${chain.chainId}`);
  }

  const [deployer] = await hre.ethers.getSigners();
  const factory = await hre.ethers.getContractFactory("EducationalUSDT");
  const token = await factory.deploy();
  await token.waitForDeployment();

  const address = await token.getAddress();
  const deployment = {
    network: "Ethereum Sepolia",
    chainId: 11155111,
    name: await token.name(),
    symbol: await token.symbol(),
    decimals: Number(await token.decimals()),
    totalSupply: hre.ethers.formatUnits(await token.totalSupply(), 18),
    contractAddress: address,
    deployer: await deployer.getAddress(),
    explorerUrl: `https://sepolia.etherscan.io/address/${address}`,
    disclaimer: "SEPOLIA EDUCATIONAL TUSDT TOKEN ONLY. NO FINANCIAL VALUE. NOT TRUEUSD OR TETHER USDT."
  };

  const output = path.join(__dirname, "..", "deployments", "sepolia.json");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(deployment, null, 2) + "\n");
  console.log(JSON.stringify(deployment, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
