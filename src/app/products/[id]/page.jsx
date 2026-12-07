
import { notFound } from "next/navigation";
import ProductDetails from "./ProductDetails";

const API_URL =
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }) {
  const { id } = await params;

  let products = [];

  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    products = await response.json();
  } catch (error) {
    console.error("Product API error:", error);

    return (
      <main
        style={{
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h2>Unable to load product</h2>
        <p>Please check your internet connection.</p>
      </main>
    );
  }

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <ProductDetails
      key={String(product.id)}
      product={product}
    />
  );
}
