require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: ["0x01e6f6c64a913cbc2687dafd6f437a69f8e3ab98264e3155c282acbbfc4cac41"]
    }
  }
};
