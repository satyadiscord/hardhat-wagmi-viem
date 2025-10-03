import ConnectWallet from "./components/ConnectWallet";
import FormMessage from "./components/FormMessage";
import Messages from "./components/Messages";

export default function App() {
  return(
    <>
      <header className="max-w-[1000px] mx-auto flex items-center justify-between mt-5">
        <h1 className="font-sans text-2xl font-bold text-gray-800">Learn Hardhat</h1>
        <ConnectWallet />
      </header>

      <main className="max-w-[1000px] mx-auto flex items-start gap-3 mt-20">
        <div className="flex-1 border border-slate-400 p-3 rounded-md">
          {/* forms */}
          <h1 className="text-lg font-semibold text-slate-800">CREATED MESSAGE</h1>

          <FormMessage />
        </div>
        <div className="flex-1 border border-slate-400 p-3 rounded-md">
          {/* message */}
          <h1 className="text-lg font-semibold text-slate-800">MESSAGES</h1>

          <Messages />
        </div>
      </main>
    </>
  );
}