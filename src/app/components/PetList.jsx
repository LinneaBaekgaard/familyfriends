import Image from "next/image";
import Link from "next/link";
import { CiStar } from "react-icons/ci";

const PetList = ({ name, breed, age, gender, image }) => {
    return (
        <Link className="m-0" href="/detail">
            <div className="shadow-md w-full rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300 ">
                <div className="relative">
                    <Image
                        className="max-w-full rounded-t-2xl row-span-1 col-span-1"
                        loading="eager"
                        alt={"cat"}
                        src={"https://placecats.com/neo/300/200"}
                        width={300}
                        height={200}
                    />
                    <div className="absolute top-2 right-2 text-white">
                        <CiStar className="text-2xl bg-white/40 rounded-full" size={25} />
                    </div>
                </div>
                <div className="p-4">
                    <div className="flex items-center justify-between mb-1">
                        <h1 className="font-semibold text-md">{"Kaldenavn"}</h1>
                        <p className="text-sm text-gray-500">{"Alder"}</p>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{"Race"}</p>
                </div>
            </div>
        </Link>
    );
};
export default PetList;