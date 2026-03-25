import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { useEffect, useState } from "react";
import { addItem } from "@/redux/cartSlice";

function Shop() {
  type LemonDrink = {
    idDrink: string;
    strDrink: string;
    strDrinkThumb: string;
  };

  const [lemons, setLemons] = useState<LemonDrink[]>([]);

  const cart = useAppSelector((state) => state.cart.cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const dispatch = useAppDispatch();

  useEffect(() => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=lemon")
      .then((res) => res.json())
      .then((data) => {
        setLemons(data.drinks);
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-2 mt-4">🍋 Lemon Shop</h1>
      <h2 className="text-xl text-gray-300 ">Cart: {totalItems}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-8">
        {lemons.map((lemon) => (
          <div
            key={lemon.idDrink}
            className="bg-gray-50 p-4 rounded-xl shadow-md text-center"
          >
            <h4 className="text-gray-700 font-semibold">{lemon.strDrink}</h4>

            <img
              src={lemon.strDrinkThumb}
              alt={lemon.strDrink}
              className="w-full rounded-lg mt-2.5"
            />

            <button
              onClick={() => dispatch(addItem(lemon))}
              className=" mt-2 px-6 py-2 rounded-lg bg-gray-600 border border-transparent hover:border-blue-200 hover:text-blue-200 transition"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
