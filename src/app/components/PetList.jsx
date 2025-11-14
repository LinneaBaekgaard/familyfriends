import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CiStar } from "react-icons/ci";
import FavoritElement from "./FavoritElement";
import useBasketStore from "../../store/basket";

const PetList = () => {

    return (
        <Suspense>
            <FetchProduct />
        </Suspense>

    );
};

// FetchProduct component to fetch and display products:
const FetchProduct = async () => {
    const response = await fetch('https://dummyjson.com/products');
    const { products } = await response.json();
    return products.map(product => (
        <div>
            <Link className="m-0 h-full" href={`/detail/${product.id}`} key={product.id} >
                <div className="shadow-md w-full h-full rounded-2xl overflow-hidden bg-white transition-shadow duration-300">
                    <div className="relative">
                        <Image
                            className="max-w-full rounded-t-2xl row-span-1 col-span-1"
                            loading="eager"
                            alt="cat"
                            src={product.thumbnail}
                            width={300}
                            height={200}
                        />
                        <div className="absolute top-2 right-2 text-white">
                            <FavoritElement id={product.id} className="text-2xl bg-black/40 rounded-full" size={25} />
                            {/* <CiStar className="text-2xl bg-black/40 rounded-full" size={25} /> */}
                        </div>
                    </div>
                    <div className="p-4">
                        <div className="flex justify-between mb-1">
                            <h1 className="font-semibold text-md">{product.title}</h1>
                            <p className="text-sm text-gray-500">{product.price}</p>
                        </div>
                        <p className="text-sm text-gray-700 mb-1">{product.brand ? product.brand : "Unknown Brand"}</p>
                    </div>
                </div>
            </Link>
        </div>
    ))
}

export default PetList;