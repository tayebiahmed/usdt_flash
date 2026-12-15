// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title NileDemoToken
 * @notice Educational TRC20-compatible demo token for TRON Nile Testnet only.
 * @dev NOT USDT. NOT issued by Tether. No monetary value. TESTNET ONLY.
 */
contract NileDemoToken {
    string public constant name = "Nile Demo Token";
    string public constant symbol = "NDT";
    uint8 public constant decimals = 6;

    uint256 public constant INITIAL_SUPPLY = 1_000_000 * 10 ** 6;
    uint256 public totalSupply = INITIAL_SUPPLY;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor() {
        balanceOf[msg.sender] = INITIAL_SUPPLY;
        emit Transfer(address(0), msg.sender, INITIAL_SUPPLY);
    }

    function transfer(address to, uint256 value) external returns (bool) {
        require(to != address(0), "zero recipient");
        require(balanceOf[msg.sender] >= value, "insufficient balance");
        unchecked {
            balanceOf[msg.sender] -= value;
            balanceOf[to] += value;
        }
        emit Transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) external returns (bool) {
        require(spender != address(0), "zero spender");
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        require(to != address(0), "zero recipient");
        require(balanceOf[from] >= value, "insufficient balance");
        uint256 permitted = allowance[from][msg.sender];
        require(permitted >= value, "allowance exceeded");
        unchecked {
            allowance[from][msg.sender] = permitted - value;
            balanceOf[from] -= value;
            balanceOf[to] += value;
        }
        emit Transfer(from, to, value);
        return true;
    }
}
