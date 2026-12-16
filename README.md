# Donation Smart Contract

**A Solidity contract that collects donations and lets only its owner withdraw, with a Truffle test suite run on every push.**

[![Tests](https://github.com/mohamedojaheen/donation-smart-contract/actions/workflows/ci.yml/badge.svg)](https://github.com/mohamedojaheen/donation-smart-contract/actions/workflows/ci.yml) ![Solidity](https://img.shields.io/badge/Solidity-363636?logo=solidity&logoColor=white) ![Truffle](https://img.shields.io/badge/Truffle-5E464D) ![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?logo=ethereum&logoColor=white)

## Interface

| Function | Caller | Behaviour |
|---|---|---|
| `constructor()` payable | Deployer | Becomes owner; any value sent starts the total |
| `donate(amount)` payable | Anyone | Requires `msg.value == amount` and more than zero |
| `receive()` | Anyone | A plain transfer counts as a donation |
| `withdraw(amount)` | Owner | Sends `amount` wei to the owner |
| `getBalance()` | Anyone | Current balance |
| `getTotalDonations()` | Anyone | Lifetime total, unaffected by withdrawals |

| Event | Emitted |
|---|---|
| `Donated(address, uint256)` | On every donation |
| `Withdrawn(address, uint256)` | On every withdrawal |

```mermaid
flowchart LR
    D[Donor] -- donate / transfer --> C[SimpleDonation]
    C -- withdraw, owner only --> O[Owner]
    C -. Donated, Withdrawn .-> L[Event log]
```

## Tests

| Test | Checks |
|---|---|
| Deployment | Owner is the deployer |
| Initial funding | Balance is recorded |
| Donation | Total grows and `Donated` fires |
| Owner withdrawal | `Withdrawn` fires |
| Access control | Anyone else is rejected |
| Plain transfer | Counted as a donation |
| Overdraw | Withdrawing more than the balance fails |

## Run it

Start [Ganache](https://archive.trufflesuite.com/ganache/) on port 7545, then:

```bash
git clone https://github.com/mohamedojaheen/donation-smart-contract.git
cd donation-smart-contract
npm install -g truffle ganache
ganache --port 7545 &
truffle test
```

## Layout

```
contracts/SimpleDonation.sol
migrations/2_deploy_donation.js
test/Donation.test.js
truffle-config.js            Solidity 0.8.20
```

## Design notes and limits

- `withdraw` emits its event first, then pays with `call` and checks the result, so owners that are contract wallets work. Only the owner can reach it.
- Unaudited and not for real funds.
- Truffle and Ganache are no longer maintained; Foundry or Hardhat would be the choice today.
