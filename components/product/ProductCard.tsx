"use client";

import { useCartStore } from "../../store/cartStore";

type ProductProps = {
  product: {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
  };
};

export default function ProductCard({ product }: ProductProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 w-full object-cover rounded"
      />

      <h2 className="font-semibold mt-2">{product.title}</h2>

      <p className="text-gray-500">${product.price}</p>

      <button
        onClick={() => {
          addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.thumbnail,
            quantity: 1,
          });

          console.log("ADDED:", product.title);
        }}
        className="bg-black text-white px-4 py-2 mt-3 rounded w-full hover:bg-gray-800 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}