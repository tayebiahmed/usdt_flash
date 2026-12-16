// SPDX-License-Identifier: MIT
// SEPOLIA EDUCATIONAL TOKEN ONLY. NO FINANCIAL VALUE. NOT TRUEUSD OR TETHER USDT.
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title TUSDT (Sepolia Educational Token)
/// @notice Independent classroom token on Sepolia. Not TrueUSD and not Tether USDT.
contract EducationalUSDT is ERC20 {
    constructor() ERC20("TUSDT (Sepolia Educational Token)", "TUSDT-EDU") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    function getChainId() external view returns (uint256) {
        return block.chainid;
    }
}
