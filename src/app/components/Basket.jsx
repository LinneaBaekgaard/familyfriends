"use client";
import useBasketStore from "../../store/basket";
import BasketElement from "./BasketElement";

const Basket = () => {
    const { basket, clearBasket } = useBasketStore();

    if (basket.length === 0) {
        return <p className="mt-4">🧺 Din kurv er tom</p>;
    }

    const total = basket.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="border p-4 rounded mt-6 w-full max-w-sm bg-white shadow">
            <h2 className="text-lg font-bold mb-3">Din kurv</h2>

            <ul>
                {basket.map((item) => (
                    <BasketElement key={item.id} item={item} />
                ))}
            </ul>

            <div className="flex justify-between mt-4 items-center">
                <button
                    onClick={clearBasket}
                    className="text-sm text-gray-600 hover:underline"
                >
                    Tøm kurv
                </button>
                <p className="font-semibold">I alt: {total} DKK</p>
            </div>
        </div>
    );
};

export default Basket;
