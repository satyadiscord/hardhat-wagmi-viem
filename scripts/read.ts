import { network } from "hardhat";

const { ethers } = await network.connect();

async function readingDat() {
  const contractAdd = "0x7B89913F30071300EEa8FFA089e80Bf6BBf66261";
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const hello = HelloWorld.attach(contractAdd);

  console.log("Message: ", await hello.messageByName("susanti"));
}

readingDat().catch((err: any) => {
  console.error(err);
  process.exitCode = 1;
});
