async function main() {
  const HelloBlockchain = await ethers.getContractFactory("HelloBlockchain");
  const hello = await HelloBlockchain.deploy();
  await hello.deployed();
  console.log(`Contract deployed to: ${hello.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
