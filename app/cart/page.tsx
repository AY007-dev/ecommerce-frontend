"use client";

import { useCartStore } from "../../store/cartStore";
import Link from "next/link";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">🛒 Cart</h1>

      {cart.length === 0 ? (
        // 🔥 EMPTY STATE PREMIUM
        <div className="text-center mt-16">
          <div className="text-6xl mb-4">🛒</div>

          <h2 className="text-xl font-semibold mb-2">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mb-6">
            Looks like you haven't added anything yet
          </p>

          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* LIST ITEM */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded"
                />

                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-gray-500">
                    ${item.price} x {item.quantity}
                  </p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}

          {/* TOTAL + CHECKOUT */}
          <div className="text-right mt-6 border-t pt-4">
            <h2 className="text-xl font-bold">
              Total: ${totalPrice}
            </h2>

            <Link
              href="/checkout"
              className="inline-block mt-4 bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}