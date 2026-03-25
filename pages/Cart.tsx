"use client";

import { addItem, removeItem } from "@/redux/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

function Cart() {
  const cart = useAppSelector((state) => state.cart.cart);
  const dispatch = useAppDispatch();
  const totalItems: number = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-2">Shopping Cart</h1>
      <h2 className="text-xl text-gray-300 font-bold">
        Cart: {totalItems} items
      </h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        <li>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 mt-8">
            {cart.map((lemon) => (
              <div
                key={lemon.idDrink}
                className="bg-gray-50 p-4 rounded-xl shadow-md text-center"
              >
                <h4 className="text-gray-700 font-semibold">
                  {lemon.strDrink} (x{lemon.quantity})
                </h4>

                <img
                  src={lemon.strDrinkThumb}
                  alt={lemon.strDrink}
                  className="w-full rounded-lg mt-2.5"
                />

                <div className="flex justify-center gap-3 mt-4">
                  <button
                    onClick={() => dispatch(removeItem(lemon.idDrink))}
                    className="px-3 py-1 rounded-md bg-gray-400 hover:bg-red-400 hover:text-white transition"
                  >
                    -
                  </button>

                  <button
                    onClick={() => dispatch(addItem(lemon))}
                    className="px-3 py-1 rounded-md bg-gray-400 hover:bg-green-400 hover:text-white transition"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </li>
      </ul>
      <h2 className="text-xl text-gray-300 font-bold mt-4">Checkout</h2>
      <p>Total items: {totalItems}</p>
      <button>Proceed to checkout</button>
    </div>
  );
}

export default Cart;
