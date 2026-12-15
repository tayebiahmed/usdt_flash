const { ethers, network } = require("hardhat");

async function main() {
  const chain = await ethers.provider.getNetwork();
  const chainId = Number(chain.chainId);

  if (network.name !== "sepolia" || chainId !== 11155111) {
    throw new Error(
      `Deployment blocked: Sepolia only. network=${network.name}, chainId=${chainId}`
    );
  }

  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Factory = await ethers.getContractFactory("EducationalUSDT");
  const token = await Factory.deploy();
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log("Contract:", address);
  console.log("Name:", await token.name());
  console.log("Symbol:", await token.symbol());
  console.log("Supply:", (await token.totalSupply()).toString());
  console.log(`Sepolia explorer: https://sepolia.etherscan.io/address/${address}`);
  console.log("TEST TOKEN ONLY — NOT OFFICIAL TETHER USDT.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});