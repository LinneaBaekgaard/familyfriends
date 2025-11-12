import Image from "next/image";

const CategoryList = async () => {
    const response = await fetch("https://dummyjson.com/products/category-list");
    const categories = await response.json();

    const allCategories = ["Alle", ...categories];

    return (
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 md:px-6 text-gray-400">
            {allCategories.map((category) => (
                <button
                    key={category}
                    className="flex-shrink-0 flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-full bg-white shadow-sm text-lg font-medium hover:bg-gray-100"
                >
                    <Image
                        className="rounded-full object-cover"
                        loading="eager"
                        alt={category}
                        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
                        width={30}
                        height={30}
                    />
                    {category}
                </button>
            ))}
        </div>
    );
};

export default CategoryList;