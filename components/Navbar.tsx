"use client";

import Link from "next/link";
import { useCartStore } from "../store/cartStore";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);

  // hitung total item
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="flex justify-between items-center p-4 shadow-md sticky top-0 bg-white/80 backdrop-blur z-50">
      {/* LOGO */}
      <Link href="/" className="text-xl font-bold">
        MyStore
      </Link>

      {/* CART ICON */}
      <Link href="/cart" className="relative">
        <span className="text-2xl">🛒</span>

        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {totalItems}
          </span>
        )}
      </Link>
    </nav>
  );
}