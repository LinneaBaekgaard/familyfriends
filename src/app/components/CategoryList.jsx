import { Suspense } from "react";
import CategoryElement from "./CategoryElement";
import Image from "next/image";

const CategoryList = () => {
    return (
        <Suspense fallback={<div>Loading categories...</div>}>
            <FetchCategories />
        </Suspense>
    );
};

const FetchCategories = async () => {
    "use server";
    const response = await fetch("https://dummyjson.com/products/category-list", {
        cache: "force-cache",
        next: { revalidate: 3600 },
    });

    const categories = await response.json();
    const allCategories = ["Alle", ...categories];

    return (
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 md:px-6 text-gray-400">
            {allCategories.map((category, index) => (
                <CategoryElement category={category} key={index} />
            ))}
        </div>
    );
};

export default CategoryList;
