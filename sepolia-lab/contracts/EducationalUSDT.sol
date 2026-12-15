// SPDX-License-Identifier: MIT
// TESTNET ONLY - NO VALUE - NOT ISSUED BY OR AFFILIATED WITH TETHER.
// This educational token uses the USDT ticker to teach contract-address
// verification. It is not official USDT and must never be presented as such.
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract EducationalUSDT is ERC20 {
    constructor() ERC20("Tether USD (TESTNET)", "USDT") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    /// @notice Returns the chain ID for network-verification exercises.
    function getChainId() external view returns (uint256) {
        return block.chainid;
    }
}