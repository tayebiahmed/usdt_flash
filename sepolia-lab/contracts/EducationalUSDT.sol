// SPDX-License-Identifier: MIT
// SEPOLIA EDUCATIONAL TOKEN ONLY. NO FINANCIAL VALUE. NOT TRUEUSD OR USDT.
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title TUSD (Sepolia Educational Token)
/// @notice Independent classroom token on Sepolia. Not TrueUSD, not Tether USDT,
/// and has no monetary value. The distinct TUSD-EDU ticker prevents confusion.
contract EducationalUSDT is ERC20 {
    constructor() ERC20("TUSD (Sepolia Educational Token)", "TUSD-EDU") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    function getChainId() external view returns (uint256) {
        return block.chainid;
    }
}
