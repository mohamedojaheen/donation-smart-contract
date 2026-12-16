# Donation Smart Contract

**A small Solidity contract for collecting donations, with owner-only withdrawal and Truffle tests.**

[![Tests](https://github.com/mohamedojaheen/donation-smart-contract/actions/workflows/ci.yml/badge.svg)](https://github.com/mohamedojaheen/donation-smart-contract/actions/workflows/ci.yml) ![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity)
![Truffle](https://img.shields.io/badge/Truffle-tests-5E464D)

## Contract

| Function | Who | Purpose |
|---|---|---|
| `donate(amount)` | Anyone | Send exactly `amount` wei |
| `receive()` | Anyone | Plain transfers count as donations |
| `withdraw(amount)` | Owner | Take funds out |
| `getBalance()` | Anyone | Current balance |
| `getTotalDonations()` | Anyone | Lifetime total |

Events: `Donated`, `Withdrawn`.

## Run the tests

Start [Ganache](https://archive.trufflesuite.com/ganache/) on port 7545, then:

```bash
npm install -g truffle
truffle test
```

## Notes

A learning project: unaudited, and not for real funds. Truffle and Ganache are no longer maintained, so Foundry or Hardhat would be the choice for new work.
