import Header from "./components/Header";
import Link from "next/link";
import PetList from "./components/PetList";
import Image from "next/image";
import { LuHouse } from "react-icons/lu";
import { IoIosStarOutline } from "react-icons/io";
import { IoChatbubbleOutline } from "react-icons/io5";
import { GoPerson } from "react-icons/go";



export default function Home() {
  return (
    <section className="mt-4">
      <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 md:px-6 text-gray-400">
        {["Alle", "Katte", "Hunde"].map((label) => (
          <button
            className="flex-shrink-0 flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-full bg-white shadow-sm text-lg font-medium"
            key={label}
          >
            <Image
              className="rounded-full object-cover"
              loading="eager"
              alt="cat"
              src="https://placecats.com/300/300"
              width={30}
              height={30}
            />
            {label}
          </button>
        ))}
      </div>
      <div className="m-6 grid grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <PetList />
        ))}
      </div>
      <div className="fixed bottom-0 left-0 w-full backdrop-blur-sm bg-white/80 py-6 pb-8 flex justify-around shadow-md">
        <LuHouse className="text-3xl text-gray-400" />
        <IoIosStarOutline className="text-3xl text-gray-400" />
        <IoChatbubbleOutline className="text-3xl text-gray-400" />
        <GoPerson className="text-3xl text-gray-400" />
      </div>
    </section >

  );
}
