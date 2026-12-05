import product from "../../data/products";
import ProductDetails from "../../components/ProductDetails/ProductDetails";
export default async function ProductPage({ params }) {
    const { slug } = await params;

    const currentProduct = product.slug === slug ? product : null;

    return (
        <div>
            Product Page
            {currentProduct ? (
                <ProductDetails product={currentProduct} />
            ) : (
                <p>Product not found</p>
            )}
        </div>
    );
}