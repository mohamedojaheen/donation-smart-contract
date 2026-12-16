const Donation = artifacts.require("SimpleDonation");

module.exports = function (deployer) {
  deployer.deploy(Donation);
};