import { IoIosArrowBack } from "react-icons/io";
import Link from "next/link";
import Image from "next/image";
import { CiStar } from "react-icons/ci";

const detail = () => {
    return (
        <section className="flex flex-col m-2">
            <article className="relative flex justify-center h-100">
                <Image
                    className="h-auto max-w-full rounded-4xl object-cover m-2"
                    src="https://placecats.com/neo/300/200"
                    width={400}
                    height={300}
                    alt="cute cat"
                ></Image>
                <div>
                    <div className="absolute top-6 right-8 rounded-full bg-white/40 p-1">
                        <CiStar size={30} color="white" />
                    </div>
                    <Link
                        className="absolute top-6 left-8 rounded-full bg-white p-1"
                        href="/"
                    >
                        <IoIosArrowBack color="black" size={30} />
                    </Link>
                    <div className="absolute bottom-6 left-8 flex gap-2 rounded-xl bg-white/40 px-4 py-2">
                        <Image
                            className="h-auto max-w-full rounded-xl"
                            src="https://placecats.com/neo/300/200"
                            width={50}
                            height={50}
                            alt="cute cat"
                        ></Image>
                        <p className="text-white">Name</p>
                    </div>
                </div>
            </article>
            <article className="m-2">
                <h1 className="text-3xl m-2 mb-4">Kaldenavn</h1>
                <div className="flex gap-4 px-1 md:px-6 text-gray-400">
                    {["Kind", "Sex", "Age", "Race"].map((label) => (
                        <button
                            className="flex items-center px-3 py-1 border border-gray-300 rounded-full bg-white shadow-sm text-lg font-medium"
                            key={label}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className=" m-2">
                    <p>Den venligste Samojed, vi nogensinde har mødt. Elsker at lege med bolde og er venlig over for andre dyr. På trods af sin hvide pels elsker den regn og vandpytter. </p>
                    <p className="text-sm pt-3 mb-8 text-gray-400">Last updated...</p>
                </div>
                <button className="w-full rounded-full h-15 bg-[#F2968F] text-white text-lg">Adopter Dyr</button>
            </article>
        </section>
    );

}

export default detail;