import { network } from "hardhat";

const { ethers } = await network.connect();

async function getMessages() {
  const contractAdd = "0x7B89913F30071300EEa8FFA089e80Bf6BBf66261";
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const hello = HelloWorld.attach(contractAdd);

  console.log("All Messages: ", await hello.getMessages());
}

getMessages().catch((err: any) => {
  console.error(err);
  process.exitCode = 1;
});