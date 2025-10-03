import { useReadContract } from "wagmi";
import {contract} from "../utils/wagmi";

export default function Messages() {
  const {data, isPending, error} = useReadContract({
    ...contract,
    functionName: "getMessages",
    query: {
      refetchInterval: 5000
    }
  });

  if(isPending) return <h1>Loading...</h1>;
  if(error) return <h1>Error: {error.message}</h1>;

  return (
    <>
      <section className="mt-8">
        {data.map((itm, index) => (
          <div key={index}>
            <div>
              <h1 className="uppercase mb-1 font-medium text-md">{itm.name}</h1>
              <p className="text-md font-light text-slate-800">
                {itm.message}
              </p>
            </div>
            <div className="w-full h-[1px] bg-slate-300 my-5" />
          </div>
        ))}
      </section>
    </>
  );
}
