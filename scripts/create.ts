import { network } from "hardhat";

const { ethers } = await network.connect();

async function createDat() {
  const contractAdd = "0x7B89913F30071300EEa8FFA089e80Bf6BBf66261";
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const hello = HelloWorld.attach(contractAdd);

  //?? message terbaru
  try {
    const tx = await hello.createMessage("yanto", "i gotch you!");
    await tx.wait();

    //?? event
    const pastEvents = await hello.queryFilter(
      hello.filters.CreatedMessageBy,
      0,
      "latest"
    );
    for (const ev of pastEvents) {
      console.log(
        ` ⏮️ Dari: ${ev.args?.name}, 
          👨🏻‍💻 Pesan: ${ev.args?.messageLatest},
          ⏳ Waktu Dibuat: ${ev.args?.timestamp}
          ✅ TransactionHash: ${ev.transactionHash}`
      );
    }
  } catch (err: any) {
    console.log("🅧 Error: ", err.message);
  }
}

createDat().catch((err: any) => {
  console.error(err);
  process.exitCode = 1;
});
