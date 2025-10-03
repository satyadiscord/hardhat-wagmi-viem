import { useAccount, useConnect, useDisconnect } from "wagmi";
import { IoDocumentLock } from "react-icons/io5";
import { useState } from "react";

export default function ConnectWallet() {
  const [btnClick, setBtnClick] = useState(false);
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { address, isConnected } = useAccount();
  
  function shortenAddress(address) {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  return (
    <>
      {!isConnected ? (
        <>
        {connectors.map((connector) => (
          <button 
          key={connector.id}
          onClick={() => connect({connector})}
          disabled={isPending}
          className={`px-3 py-2 rounded-md border border-slate-300
                      ${isPending ? "cursor-not-allowed bg-yellow-100 animate-pulse" : "cursor-pointer bg-yellow-200"}`
                    }
          >
            {isPending ? "Connecting..." : `Connect ${connector.name}`}
          </button>
        ))}
        </>
      ) : (
        <>
          <div className="px-3 py-2 bg-yellow-200 rounded-md border border-slate-300">
            <div onClick={() => setBtnClick(!btnClick)} className="flex items-center gap-x-2 cursor-pointer">
              <IoDocumentLock size={30} className="text-purple-500" />
              <h5 className="text-purple-700">{shortenAddress(address)}</h5>
            </div>
            {/* Menu list btn */}
            {btnClick && (
              <div>
                <button
                  onClick={() => disconnect()}
                  className="px-3 py-2 cursor-pointer hover:underline"
                >
                  Disconnect Wallet
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
