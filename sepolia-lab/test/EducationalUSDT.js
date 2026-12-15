const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EducationalUSDT", function () {
  it("has the educational name and USDT ticker", async function () {
    const Token = await ethers.getContractFactory("EducationalUSDT");
    const token = await Token.deploy();
    await token.waitForDeployment();

    expect(await token.name()).to.equal("Tether USD (TESTNET)");
    expect(await token.symbol()).to.equal("USDT");
  });

  it("mints one million test tokens to the deployer", async function () {
    const [deployer] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("EducationalUSDT");
    const token = await Token.deploy();
    await token.waitForDeployment();

    expect(await token.balanceOf(deployer.address))
      .to.equal(ethers.parseUnits("1000000", 18));
  });

  it("reports the local test chain id", async function () {
    const Token = await ethers.getContractFactory("EducationalUSDT");
    const token = await Token.deploy();
    await token.waitForDeployment();

    const network = await ethers.provider.getNetwork();
    expect(await token.getChainId()).to.equal(network.chainId);
  });
});