"use client";

import { useEffect, useRef, useState } from "react";

import {
  Box,
  Typography,
  IconButton,
} from "@mui/material";

import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import ProductCard from "../ProductCard/ProductCard";
import ProductCarouselSkeleton from "../Skeletons/ProductCarouselSkeleton";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

// ==========================================
// RECOMMENDED PRODUCTS
// ==========================================

const RECOMMENDATIONS = {
  "1": ["11", "23", "6", "7", "24", "19"],
  "2": ["22", "6", "21", "8", "10", "4"],
  "3": ["4", "14", "15", "17", "13"],
  "4": ["14", "15", "17", "3", "13", "16"],
  "5": ["21", "22", "6", "8", "7", "11"],
  "6": ["21", "7", "22", "8", "10", "24"],
  "7": ["21", "6", "11", "23", "24", "19"],
  "8": ["10", "22", "6", "21", "7", "11"],
  "9": ["7", "21", "6", "1", "2", "4"],
  "10": ["8", "22", "6", "21", "7", "11"],
  "11": ["23", "6", "7", "21", "19", "24"],
  "12": ["13", "18", "16", "20", "4", "17"],
  "13": ["12", "18", "16", "20", "4", "17"],
  "14": ["4", "15", "17", "3", "13", "16"],
  "15": ["14", "4", "17", "3", "13", "16"],
  "16": ["20", "12", "13", "18", "24", "19"],
  "17": ["4", "14", "15", "3", "13", "16"],
  "18": ["12", "13", "16", "20"],
  "19": ["11", "7", "24", "23", "16", "20"],
  "20": ["16", "12", "13", "18", "24", "19"],
  "21": ["7", "6", "22", "8", "10", "11"],
  "22": ["8", "10", "6", "21", "5", "2"],
  "23": ["11", "7", "6", "24", "19", "21"],
  "24": ["11", "19", "7", "16", "20", "23"],
};

// ==========================================
// YOU MAY ALSO LIKE
// ==========================================

export default function YouMayAlsoLike({ productId }) {
  const swiperRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function loadRecommendations() {
      setLoading(true);
      setLoadError(false);
      setProducts([]);
      setIsBeginning(true);
      setIsEnd(false);

      try {
        const responses = await Promise.all(
          API_URLS.map(async (url) => {
            try {
              const response = await fetch(url, {
                cache: "no-store",
                signal: controller.signal,
              });

              if (!response.ok) return [];

              const data = await response.json();

              return Array.isArray(data) ? data : [];
            } catch (error) {
              if (error.name === "AbortError") {
                throw error;
              }

              return [];
            }
          })
        );

        const allProducts = responses.flat();

        if (allProducts.length === 0) {
          throw new Error(
            "No products were returned from the APIs."
          );
        }

        const recommendationIds =
          RECOMMENDATIONS[String(productId)] || [];

        const productsById = new Map(
          allProducts.map((item) => [
            String(item.id),
            item,
          ])
        );

        const selectedProducts = recommendationIds
          .map((id) => productsById.get(String(id)))
          .filter(Boolean)
          .filter(
            (item) =>
              String(item.id) !== String(productId)
          );

        if (!controller.signal.aborted) {
          setProducts(selectedProducts);

          if (selectedProducts.length === 0) {
            setLoadError(true);
          }
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Could not load recommended products:",
            error
          );

          if (!controller.signal.aborted) {
            setLoadError(true);
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRecommendations();

    return () => controller.abort();
  }, [productId]);

  // ==========================================
  // UPDATE ARROWS
  // ==========================================

  const updateNavigation = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd || swiper.isLocked);
  };

  // ==========================================
  // SLIDER CONTROLS
  // ==========================================

  const handlePrevious = () => {
    if (!loading) {
      swiperRef.current?.slidePrev();
    }
  };

  const handleNext = () => {
    if (!loading) {
      swiperRef.current?.slideNext();
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        overflow: "hidden",
        bgcolor: "#fff",
        py: {
          xs: 5,
          md: 8,
        },
        px: {
          xs: 2,
          sm: 3,
          md: 5,
          lg: 7,
        },
      }}
    >
      {/* SECTION TITLE */}

      <Box
        sx={{
          textAlign: "left",
          mb: {
            xs: 3,
            md: 4,
          },
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontFamily: '"Jost", "Futura PT", sans-serif',
            fontSize: {
              xs: 24,
              sm: 28,
              md: 34,
            },
            fontWeight: 500,
            color: "#171717",
            letterSpacing: "0.02em",
            lineHeight: 1.3,
            textAlign: "left",
          }}
        >
          You May Also Like
        </Typography>

        <Typography
          sx={{
            mt: 0.8,
            fontFamily: '"Jost", "Futura PT", sans-serif',
            fontSize: {
              xs: 12,
              sm: 13,
            },
            color: "#77716C",
            textAlign: "left",
          }}
        >
          A few favorites we think you'll love.
        </Typography>
      </Box>

      {/* SLIDER */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,

          "& .swiper": {
            width: "100%",
          },

          "& .swiper-slide": {
            height: "auto",
          },
        }}
      >
        {/* LEFT ARROW */}

        <IconButton
          onClick={handlePrevious}
          disabled={loading || isBeginning}
          aria-label="Previous products"
          sx={{
            position: "absolute",
            left: {
              xs: 5,
              md: 12,
            },
            top: "34%",
            transform: "translateY(-50%)",
            zIndex: 5,

            width: {
              xs: 36,
              sm: 42,
            },
            height: {
              xs: 36,
              sm: 42,
            },

            bgcolor: "rgba(255,255,255,0.94)",
            color: "#292929",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.13)",

            transition: "all 180ms ease",

            "&:hover": {
              bgcolor: "#537899",
              color: "#fff",
              borderColor: "#537899",
            },

            "&.Mui-disabled": {
              bgcolor: "rgba(255,255,255,0.78)",
              color: "#BDB8B2",
              boxShadow: "0 1px 5px rgba(0,0,0,0.06)",
            },
          }}
        >
          <ArrowBackIosNewRoundedIcon
            sx={{
              fontSize: {
                xs: 15,
                sm: 17,
              },
            }}
          />
        </IconButton>

        {/* RIGHT ARROW */}

        <IconButton
          onClick={handleNext}
          disabled={loading || isEnd || products.length === 0}
          aria-label="Next products"
          sx={{
            position: "absolute",
            right: {
              xs: 5,
              md: 12,
            },
            top: "34%",
            transform: "translateY(-50%)",
            zIndex: 5,

            width: {
              xs: 36,
              sm: 42,
            },
            height: {
              xs: 36,
              sm: 42,
            },

            bgcolor: "rgba(255,255,255,0.94)",
            color: "#292929",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.13)",

            transition: "all 180ms ease",

            "&:hover": {
              bgcolor: "#537899",
              color: "#fff",
              borderColor: "#537899",
            },

            "&.Mui-disabled": {
              bgcolor: "rgba(255,255,255,0.78)",
              color: "#BDB8B2",
              boxShadow: "0 1px 5px rgba(0,0,0,0.06)",
            },
          }}
        >
          <ArrowForwardIosRoundedIcon
            sx={{
              fontSize: {
                xs: 15,
                sm: 17,
              },
            }}
          />
        </IconButton>

        {/* LOADING SKELETON */}

        {loading ? (
          <ProductCarouselSkeleton count={4} />
        ) : (
          /* REAL PRODUCT CARDS */

          <Swiper
            key={String(productId)}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateNavigation(swiper);
            }}
            onSlideChange={updateNavigation}
            onResize={updateNavigation}
            watchOverflow
            spaceBetween={12}
            slidesPerView={1.15}
            breakpoints={{
              600: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              900: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <ProductCard product={product} />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        {/* API ERROR */}

        {!loading && loadError && (
          <Typography
            sx={{
              mt: 2,
              fontFamily: '"Jost", "Futura PT", sans-serif',
              fontSize: 13,
              color: "#77716C",
              textAlign: "center",
            }}
          >
            Recommended products are temporarily unavailable.
          </Typography>
        )}
      </Box>
    </Box>
  );
}