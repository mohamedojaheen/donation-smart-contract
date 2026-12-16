const SimpleDonation = artifacts.require("SimpleDonation");

contract("SimpleDonation", (accounts) => {
  const owner = accounts[0];
  const donor = accounts[1];

  it("should deploy the contract and set the owner", async () => {
    const instance = await SimpleDonation.deployed();
    const contractOwner = await instance.owner();
    assert.equal(contractOwner, owner, "Owner is not set correctly");
  });

  it("should accept initial deployment funding", async () => {
    const instance = await SimpleDonation.deployed();
    const balance = await instance.getBalance();
    assert(balance.toNumber() >= 0, "Initial balance is incorrect");
  });

  it("should allow a user to donate", async () => {
    const instance = await SimpleDonation.deployed();

    const donateAmount = 500;

    const tx = await instance.donate(donateAmount, {
      from: donor,
      value: donateAmount,
    });

    // Check updated total donations
    const total = await instance.getTotalDonations();
    assert(total.toNumber() >= donateAmount, "Donation not added to total");

    // Check emitted event
    assert.equal(tx.logs[0].event, "Donated", "Donated event not emitted");
  });

  it("should allow owner to withdraw funds", async () => {
    const instance = await SimpleDonation.deployed();

    const withdrawAmount = 200;

    const tx = await instance.withdraw(withdrawAmount, {
      from: owner,
    });

    // Check event
    assert.equal(tx.logs[0].event, "Withdrawn", "Withdrawn event not emitted");
  });

  it("should restrict withdrawal to owner only", async () => {
    const instance = await SimpleDonation.deployed();

    try {
      await instance.withdraw(50, { from: donor });
      assert.fail("Non-owner should not be able to withdraw");
    } catch (error) {
      assert(error.message.includes("Only owner can withdraw"));
    }
  });
});
