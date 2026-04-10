import { getProducts } from "@/lib/api";
import ProductCard from "@/components/product/ProductCard";

export default async function Home() {
  const data = await getProducts();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Products
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}