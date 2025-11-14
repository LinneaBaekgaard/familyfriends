"use client";
import useBasketStore from "../../store/basket";

const BasketElement = ({ item }) => {
    const { removeFromBasket, addToBasket } = useBasketStore();

    return (
        <li className="flex justify-between items-center border-b py-2">
            <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">
                    {item.quantity} stk – {item.price} DKK
                </p>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => removeFromBasket(item.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                >
                    Fjern
                </button>
            </div>
        </li>
    );
};

export default BasketElement;
