async function main() {

  const Placement = await ethers.getContractFactory("PlacementVerification");
  const placement = await Placement.deploy();

  await placement.deployed();   // ✅ correct for ethers v5

  console.log("Contract deployed to:", placement.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });