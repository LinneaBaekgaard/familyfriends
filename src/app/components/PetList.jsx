import Image from "next/image";
import Link from "next/link";

const PetList = () => {
    return (
        <Link href="/detail">
            <div className="shadow-md mt-20 w-40 rounded-2xl">
                <Image
                    loading="eager"
                    alt="cat"
                    src="https://placecats.com/neo/300/200"
                    width={300}
                    height={200}
                />
                <div className="p-2">
                    <h1 className="font-semibold">Kaldenavn</h1>
                </div>
            </div>
        </Link>
    );
}

export default PetList;