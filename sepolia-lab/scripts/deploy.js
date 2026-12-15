const hre = require("hardhat");

async function main() {
  const chain = await hre.ethers.provider.getNetwork();
  const chainId = chain.chainId;

  console.log("Network chainId:", chainId.toString());

  if (hre.network.name !== "sepolia" || chainId !== 11155111n) {
    throw new Error(
      `REFUSED: Sepolia only (11155111). Current network=${hre.network.name}, chainId=${chainId}`
    );
  }

  console.log("Confirmed: Sepolia testnet");

  const [deployer] = await hre.ethers.getSigners();
  const factory = await hre.ethers.getContractFactory("EducationalUSDT");
  const token = await factory.deploy();
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log("----------------------------------------");
  console.log("Contract:", address);
  console.log("Deployer:", await deployer.getAddress());
  console.log("ChainId:", chainId.toString());
  console.log("Name:", await token.name());
  console.log("Symbol:", await token.symbol());
  console.log("Supply:", hre.ethers.formatUnits(await token.totalSupply(), 18));
  console.log("----------------------------------------");
  console.log(`Explorer: https://sepolia.etherscan.io/address/${address}`);
  console.log("TESTNET ONLY — NO VALUE — NOT OFFICIAL TETHER.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});