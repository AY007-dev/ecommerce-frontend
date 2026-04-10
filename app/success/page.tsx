"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      {/* ICON */}
      <div className="text-6xl mb-4">🎉</div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-2">
        Order Successful!
      </h1>

      {/* DESC */}
      <p className="text-gray-500 mb-6 max-w-md">
        Thank you for your purchase. Your order has been placed successfully.
      </p>

      {/* BUTTON */}
      <Link
        href="/"
        className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
      >
        Back to Shop
      </Link>
    </main>
  );
}