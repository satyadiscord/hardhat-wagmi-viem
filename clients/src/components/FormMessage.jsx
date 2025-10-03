import { useEffect, useState } from "react";
import { useWriteContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { contract } from "../utils/wagmi";

export default function FormMessage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const { writeContract, data: hash, isPending } = useWriteContract();
  const {isLoading: isConfirming, isSuccess, isError} = useWaitForTransactionReceipt({hash});
  const {isConnected} = useAccount();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        writeContract({
        ...contract,
        functionName: "createMessage",
        args: [name, message],
      });
    } catch (err) {
      console.log("Error in handle submit: ", err.message);
    }
  };

  useEffect(() => {
    if(isSuccess) {
      alert("✅ Transaction success!");
      setName("");
      setMessage("");
    }

    if(isError) {
      alert("❌ Transaction failed");
      console.log("Error tx: ", isError.message);
    }
  }, [isSuccess, isError])

  const isDisabled = !isConnected || isPending || isConfirming;
  const isLoad = isPending || isConfirming;

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-8">
        <div className="flex flex-col gap-1 mb-4">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="your name"
            className="border border-slate-500 rounded-sm px-3 py-2"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="message">Message</label>
          <input
            id="message"
            type="text"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="your message"
            className="border border-slate-500 rounded-sm px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className={`w-full py-2 rounded-md mt-6 border border-slate-300 ${
            isDisabled
              ? `cursor-not-allowed bg-yellow-100`
              : "cursor-pointer bg-yellow-200"
          } ${isLoad ? "animate-pulse" : ""}`}
        >
          { !isConnected ? "Connect Wallet First" : isLoad
            ? "Loading..." : "Confirm"
          }
        </button>
      </form>
    </>
  );
}
