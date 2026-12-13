"use client";

import { useEffect, useState } from "react";
import { Box, Container, Typography } from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import ProductCard from "../ProductCard/ProductCard";
import ProductCarouselSkeleton from "../Skeletons/ProductCarouselSkeleton";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

// ترتیب دقیق محصولات بر اساس شناسه API
const PRODUCT_IDS = ["21", "11", "7", "6"];

export default function EverydayMoisturizers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [missingProducts, setMissingProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(false);

        const responses = await Promise.all(
          API_URLS.map((url) =>
            fetch(url, {
              cache: "no-store",
              signal: controller.signal,
            })
          )
        );

        if (responses.some((response) => !response.ok)) {
          throw new Error("Products API request failed");
        }

        const productLists = await Promise.all(
          responses.map((response) => response.json())
        );

        if (productLists.some((list) => !Array.isArray(list))) {
          throw new Error("Invalid products response");
        }

        const allProducts = productLists.flat();

        const selectedProducts = PRODUCT_IDS.map((id) =>
          allProducts.find(
            (product) => String(product.id) === id
          )
        );

        const availableProducts = selectedProducts.filter(Boolean);

        const missing = PRODUCT_IDS.filter(
          (id) =>
            !allProducts.some(
              (product) => String(product.id) === id
            )
        );

        if (!controller.signal.aborted) {
          setProducts(availableProducts);
          setMissingProducts(missing);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Everyday Moisturizers Error:", err);

          if (!controller.signal.aborted) {
            setError(true);
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        bgcolor: "#fff",
        py: { xs: 4, sm: 5, md: 6 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        {/* SECTION TITLE */}

        <Typography
          component="h2"
          sx={{
            fontFamily: "Jost, Arial, sans-serif",
            fontSize: { xs: 21, sm: 23, md: 25 },
            fontWeight: 600,
            lineHeight: 1.3,
            color: "#171717",
            mb: { xs: 2, md: 2.5 },
          }}
        >
          Effortless, Everyday Moisturizers
        </Typography>

        {/* LOADING SKELETON */}

        {loading && (
          <ProductCarouselSkeleton count={4} />
        )}

        {/* API ERROR */}

        {error && !loading && (
          <Box sx={{ py: 7, textAlign: "center" }}>
            <Typography
              sx={{
                fontSize: 14,
                color: "#777",
              }}
            >
              Products could not be loaded. Please try again.
            </Typography>
          </Box>
        )}

        {/* REAL PRODUCTS */}

        {!loading && !error && products.length > 0 && (
          <Box
            sx={{
              width: "100%",
              "& .swiper": {
                width: "100%",
                paddingBottom: {
                  xs: "35px",
                  md: "0px",
                },
              },
              "& .swiper-wrapper": {
                alignItems: "stretch",
              },
              "& .swiper-slide": {
                height: "auto",
                display: "flex",
                minWidth: 0,
              },
              "& .swiper-slide > *": {
                width: "100%",
                minWidth: 0,
              },
              "& .swiper-pagination": {
                display: {
                  xs: "block",
                  md: "none",
                },
                bottom: "0px",
              },
              "& .swiper-pagination-bullet": {
                backgroundColor: "#6F0936",
                opacity: 0.25,
                width: "7px",
                height: "7px",
              },
              "& .swiper-pagination-bullet-active": {
                opacity: 1,
                width: "19px",
                borderRadius: "5px",
              },
            }}
          >
            <Swiper
              modules={[Pagination]}
              slidesPerView={1.15}
              spaceBetween={12}
              grabCursor
              pagination={{
                clickable: true,
              }}
              breakpoints={{
                600: {
                  slidesPerView: 2,
                  spaceBetween: 18,
                },
                900: {
                  slidesPerView: 4,
                  spaceBetween: 18,
                },
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        )}

        {/* MISSING PRODUCTS */}

        {!loading &&
          !error &&
          missingProducts.length > 0 && (
            <Typography
              sx={{
                mt: 2,
                fontSize: 12,
                color: "#9A817B",
              }}
            >
              Products not found in API:{" "}
              {missingProducts.join(", ")}
            </Typography>
          )}

        {/* EMPTY STATE */}

        {!loading && !error && products.length === 0 && (
          <Box sx={{ py: 7, textAlign: "center" }}>
            <Typography color="text.secondary">
              No products available.
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}