"use client";

import { useState } from "react";

export default function ProductDetails({ product }) {

    // ترکیب تصاویر اختصاصی رنگ و تصاویر مشترک گالری
    const allImages = [
        product.shades[0].images[0],

        product.gallery[0],
        product.shades[0].images[1],

        product.gallery[1],
        product.shades[0].images[2],

        product.gallery[2],
    ];

    // اولین عکس پوشه رنگ، تصویر اولیه محصول است
    const [selectedImage, setSelectedImage] = useState(allImages[0]);

    return (
        <div>
            <h1>{product.name}</h1>

            {/* تصویر اصلی محصول */}
            <img
                src={selectedImage}
                alt={product.name}
            />

            {/* تصاویر کوچک گالری */}
            <div>
                {allImages.slice(1).map((image, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedImage(image)}
                    >
                        <img
                            src={image}
                            alt={`Product image ${index + 2}`}
                            width="70"
                        />
                    </button>
                ))}
            </div>

            <p>{product.description}</p>

            <p>
                {product.price} {product.currency}
            </p>
        </div>
    );
}