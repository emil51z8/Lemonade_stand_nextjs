"use client";

import Image from "next/image";
import citron from "@/app/img/citron.png";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { sellLemonade, buyLemons } from "@/redux/profitSlice";
import NavBar from "@/navigation/NavBar";

export default function Home() {
  const profit = useAppSelector((state) => state.profit.profit);
  const dispatch = useAppDispatch();

  return (
    <>
    <NavBar />
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Image src={citron} alt="Citron billede" width={200}/>
      <h1 className="text-5xl font-bold">Lemonade stand</h1>
      <h3 className="text-xl text-gray-300">Profit: ${profit}</h3>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => dispatch(sellLemonade())}
          className="px-6 py-2 rounded-lg bg-gray-600 border border-transparent hover:border-blue-200 hover:text-blue-200 transition"
        >
          Sell lemonades
        </button>

        <button
          onClick={() => dispatch(buyLemons())}
          className="px-6 py-2 rounded-lg bg-gray-600 border border-transparent hover:border-blue-200 hover:text-blue-200 transition"
        >
          Buy lemons
        </button>
      </div>
    </div>
    </>
  );
}
