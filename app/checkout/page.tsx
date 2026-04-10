"use client";

import { useCartStore } from "../../store/cartStore";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, clearCart } = useCartStore();
  const router = useRouter();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (!name || !address) {
      alert("Please fill all fields");
      return;
    }

    // kosongkan cart
    clearCart();

    // redirect ke success page
    router.push("/success");
  };

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      {/* CART SUMMARY */}
      <div className="mb-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-2"
          >
            <span>
              {item.title} x {item.quantity}
            </span>
            <span>${item.price * item.quantity}</span>
          </div>
        ))}

        <div className="text-right mt-4 font-bold">
          Total: ${totalPrice}
        </div>
      </div>

      {/* FORM */}
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Your Address"
          className="w-full border p-2 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button
          onClick={handleCheckout}
          className="w-full bg-green-500 text-white py-3 rounded hover:bg-green-600"
        >
          Place Order
        </button>
      </div>
    </main>
  );
}