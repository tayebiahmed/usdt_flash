// SPDX-License-Identifier: MIT
// TESTNET ONLY - NO VALUE - NOT OFFICIAL USDT - NOT ISSUED BY TETHER.
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title Demo USDT (Sepolia)
/// @notice Educational token only. Not affiliated with Tether and has no value.
contract EducationalUSDT is ERC20 {
    constructor() ERC20("Demo USDT (Sepolia)", "tUSDT") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    function getChainId() external view returns (uint256) {
        return block.chainid;
    }
}