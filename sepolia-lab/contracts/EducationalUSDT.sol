// TESTNET ONLY - NO VALUE - NOT ISSUED BY OR AFFILIATED WITH TETHER.
// Educational exercise: the ticker alone does not prove token identity.
// Never present this test token as official USDT.
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract EducationalUSDT is ERC20 {
    constructor() ERC20("USDT Testnet Demo (Not Tether)", "USDT") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }
}