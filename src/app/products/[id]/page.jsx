import { notFound } from "next/navigation";
import ProductDetails from "./ProductDetails";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

export const dynamic = "force-dynamic";

export default async function ProductPage({ params, searchParams }) {
  const { id } = await params;
  const query = searchParams ? await searchParams : {};

  const initialShade =
    typeof query.shade === "string" ? query.shade : "";

  let products = [];

  try {
    const responses = await Promise.all(
      API_URLS.map((url) =>
        fetch(url, {
          cache: "no-store",
        })
      )
    );

    if (responses.some((response) => !response.ok)) {
      throw new Error("Failed to fetch products");
    }

    const productLists = await Promise.all(
      responses.map((response) => response.json())
    );

    if (productLists.some((list) => !Array.isArray(list))) {
      throw new Error("Products response is not an array");
    }

    products = productLists.flat();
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
      key={`${product.id}-${initialShade}`}
      product={product}
      initialShade={initialShade}
    />
  );
}