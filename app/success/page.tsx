"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function SuccessPage() {
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const id = "ORD-" + Math.floor(Math.random() * 1000000);
    setOrderId(id);

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-gray-50">
      <div className="text-6xl mb-4">🎉</div>

      <h1 className="text-3xl font-bold mb-2">
        Order Successful!
      </h1>

      <p className="text-gray-600 mb-2">
        Order ID:
        <span className="font-semibold ml-2 text-black">
          {orderId}
        </span>
      </p>

      <p className="text-gray-500 mb-6 max-w-md">
        Thank you for your purchase. Your order has been placed successfully.
      </p>

      <Link
        href="/"
        className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
      >
        Back to Shop
      </Link>
    </main>
  );
}