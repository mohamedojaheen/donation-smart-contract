// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleDonation {
    address public owner;
    uint256 public totalDonations;

    event Donated(address donor, uint256 amount);
    event Withdrawn(address owner, uint256 amount);

    constructor() payable {
        owner = msg.sender;
        totalDonations = msg.value;
        emit Donated(msg.sender, msg.value);
    }

   function donate(uint256 amount) public payable {
        require(amount > 0, "Donation amount must be greater than 0");
        require(msg.value == amount, "Send exactly the donation amount in ETH");
        totalDonations += amount;
        emit Donated(msg.sender, amount);
    }

    function withdraw(uint256 amount) public {
        require(msg.sender == owner, "Only owner can withdraw");
        require(amount <= address(this).balance, "Not enough balance in contract");

        emit Withdrawn(owner, amount);
        // call, not transfer: transfer's 2,300 gas limit breaks contract wallets.
        // Only the owner reaches this line and no state changes after it.
        (bool sent, ) = payable(owner).call{value: amount}("");
        require(sent, "Transfer failed");
    }

    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }

    function getTotalDonations() public view returns (uint256) {
        return totalDonations;
    }

    receive() external payable {
        donate(msg.value);
    }
}