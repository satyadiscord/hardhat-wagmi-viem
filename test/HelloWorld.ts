import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

// describe("HelloWorld", () => {
//   it("Harus mengatur pesan awal dari constructor", async () => {
//     const HelloWorld = await ethers.getContractFactory("HelloWorld");
//     const hello = await HelloWorld.deploy("Pesan pertama!");
//     await hello.waitForDeployment();

//     console.log("Message saat ini: ", await hello.message());
//     expect(await hello.message()).to.equal("Pesan pertama!");
//   });

//   it("Seharusnya hanya mengizinkan owner untuk memperbarui pesan", async () => {
//     const [owner, other] = await ethers.getSigners();

//     const HelloWorld = await ethers.getContractFactory("HelloWorld");
//     const hello = await HelloWorld.connect(owner).deploy("Menguji pesan!");
//     await hello.waitForDeployment();

//     // hanya owner bisa melakukan update
//     await hello.newMessage("Pesan baru dari owner!");
//     expect(await hello.message()).to.equal("Pesan baru dari owner!");

//     // const tx = await hello.newMessage("update message lagi nih!");
//     // await tx.wait();

//     // role: other tidak bisa melakukan update
//     await expect(hello.connect(other).newMessage("Diperbaru oleh OTHERS!"))
//     .to.be.revertedWith("Not owner");

//     // console.log("✅ TX hash: ", tx.hash);
//     // console.log("New Message: ", await hello.message());
//     // expect(await hello.message()).to.equal("update message lagi nih!");
//   });

//   it("Melakukan emit MessageUpdated event", async () => {
//     const [owner] = await ethers.getSigners();

//     const HelloWorld = await ethers.getContractFactory("HelloWorld");
//     const hello = await HelloWorld.deploy("Menguji pesan!");
//     await hello.waitForDeployment();

//     await expect(hello.newMessage("Pengujian Event!"))
//     .to.emit(hello, "MessageUpdated")
//     .withArgs(owner.address, "Pengujian Event!");
//   });
// })