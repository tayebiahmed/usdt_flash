const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EducationalUSDT", function () {
  it("uses an explicit testnet name and the requested USDT ticker", async function () {
    const Token = await ethers.getContractFactory("EducationalUSDT");
    const token = await Token.deploy();
    await token.waitForDeployment();

    expect(await token.name()).to.equal("USDT Testnet Demo (Not Tether)");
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
});