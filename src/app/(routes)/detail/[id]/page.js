import { IoIosArrowBack } from "react-icons/io";
import Link from "next/link";
import Image from "next/image";
import { CiStar } from "react-icons/ci";
import { Suspense } from "react";
import FavoritElement from "@/app/components/FavoritElement";

async function ProductDetail({ params }) {
    const { id } = await params;
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await response.json();
    return (
        <section className="flex flex-col m-2">
            <article className="relative flex justify-center h-100">
                <Image
                    className="h-auto max-w-full rounded-4xl object-cover m-2"
                    src={product.images[0]}
                    width={400}
                    height={300}
                    alt="product image"
                ></Image>
                <div>
                    <div className="absolute top-6 right-8 rounded-full bg-black/40 p-1">
                        <FavoritElement id={product.id} size={40} color="white" />
                        {/* <CiStar size={30} color="white" /> */}
                    </div>
                    <Link
                        className="absolute top-6 left-8 rounded-full bg-black/40 p-1 "
                        href="/"
                    >
                        <IoIosArrowBack color="white" size={30} />
                    </Link>
                    <div className="absolute bottom-6 left-8 flex gap-2 rounded-xl bg-black/40 px-4 py-2 items-center">
                        <Image
                            className="h-auto max-w-full rounded-xl"
                            src={product.thumbnail}
                            width={50}
                            height={50}
                            alt="product image"
                        ></Image>
                        <p className="text-white flex text-lg">{product.title}</p>
                    </div>
                </div>
            </article>
            <article className="m-2">
                <h1 className="text-3xl m-2 mb-4">{product.title}</h1>
                <div className="flex gap-4 px-1 md:px-6 text-gray-400">
                    {[product.category, `price: $${product.price}`].map((label) => (
                        <button
                            className="flex items-center px-3 py-1 border border-gray-300 rounded-full bg-white shadow-sm text-lg font-medium"
                            key={label}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className=" m-2">
                    <p>{product.description}</p>
                    <p className="text-sm pt-3 mb-8 text-gray-400">In Stock: {product.stock}</p>
                </div>
                <button className="w-full rounded-full h-15 bg-[#F2968F] text-white text-lg">Buy Item</button>
            </article>
        </section>

    );
}

export default function Detail({ params }) {

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProductDetail params={params} />
        </Suspense>
    )
}

