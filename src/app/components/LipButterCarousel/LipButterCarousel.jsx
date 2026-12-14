
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  IconButton,
} from "@mui/material";

import ShadeCarouselSkeleton from "../Skeletons/ShadeCarouselSkeleton";
import { useCartStore } from "../../store/useCartStore";

const API_URL =
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products";

const FALLBACK_VARIANTS = [
  {
    name: "Pink Sugar",
    image:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796488730/Square-Lip-Butter-Balm-Pink-Sugar-Main.jpg",
    carouselImage:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_480,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FLBB_PinkSugar-Shadow.png%3Fv%3D1744401356%26width%3D480",
    backgroundColor: "#EFA6B8",
    shadeDescription: "A sheer pink with a hint of pink sugar.",
  },
  {
    name: "Pink Guava",
    image:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796488784/Main-Lip-Butter-Balm-Pink-Guava.jpg",
    carouselImage:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_480,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FLBB_PinkGuava-Shadow.png%3Fv%3D1747260146%26width%3D480",
    backgroundColor: "#E77F94",
    shadeDescription: "A sheer bright pink with a hint of guava.",
  },
  {
    name: "Sugar Plum",
    image:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796488816/Main-LBB-Sugar-Plum.jpg",
    carouselImage:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_480,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FLBB_Sugarplum-Shadow.png%3Fv%3D1788907000%26width%3D480",
    backgroundColor: "#984C70",
    shadeDescription: "A sheer plum with a hint of sugar plum.",
  },
  {
    name: "Vanilla",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FSquare-Lip-Butter-Balm-Vanilla-Main.jpg%3Fv%3D1716507861%26width%3D2000",
    carouselImage:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_480,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FtOGBjNPA.png%3Fv%3D1715766234%26width%3D480",
    backgroundColor: "#C8AD8F",
    shadeDescription: "A sheer, soft balm with a hint of vanilla.",
  },
  {
    name: "Poppy",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FSquare-Lip-Butter-Balm-Poppy-Main.jpg%3Fv%3D1716507860%26width%3D2000",
    carouselImage:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_480,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FLBB_Poppy-Shadow.png%3Fv%3D1744401356%26width%3D480",
    backgroundColor: "#ED7465",
    shadeDescription: "A sheer coral with a hint of citrus.",
  },
];

const COPY_COUNT = 7;
const CENTER_COPY = 3;

export default function LipButterCarousel() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const isDragging = useRef(false);
  const dragged = useRef(false);
  const startX = useRef(0);
  const dragOffsetRef = useRef(0);

  const addItem = useCartStore((state) => state.addItem);

  const [loading, setLoading] = useState(true);

  const [product, setProduct] = useState({
    id: "4",
    name: "Lip Butter Balm",
    price: 24,
    variants: FALLBACK_VARIANTS,
  });

  const [position, setPosition] = useState(
    FALLBACK_VARIANTS.length * CENTER_COPY
  );

  const [viewportWidth, setViewportWidth] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [teleporting, setTeleporting] = useState(false);
  const [isPointerDragging, setIsPointerDragging] = useState(false);

  const variants = product.variants;
  const variantCount = variants.length;

  const activeIndex =
    ((position % variantCount) + variantCount) % variantCount;

  const activeVariant = variants[activeIndex] || variants[0];

  const productUrl = (shade) =>
    `/products/${product.id}?shade=${encodeURIComponent(shade)}`;

  const handleAddToBag = () => {
    if (!product || !activeVariant) return;

    addItem(product, activeVariant.name);
  };

  // ==========================================
  // دریافت اطلاعات محصول از MockAPI
  // ==========================================

  useEffect(() => {
    let mounted = true;

    async function loadProduct() {
      try {
        const response = await fetch(API_URL, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Could not load Lip Butter Balm");
        }

        const products = await response.json();

        if (!Array.isArray(products)) {
          throw new Error("Invalid products response");
        }

        const item = products.find(
          (product) => String(product.id) === "4"
        );

        if (
          mounted &&
          item &&
          Array.isArray(item.variants) &&
          item.variants.length > 0
        ) {
          const sliderVariants = item.variants.filter(
            (variant) =>
              variant.name?.trim().toLowerCase() !== "mocha bonbon"
          );

          if (sliderVariants.length > 0) {
            setProduct({
              ...item,
              id: item.id,
              name: item.name || "Lip Butter Balm",
              price: item.price || 24,
              variants: sliderVariants,
            });

            setPosition(sliderVariants.length * CENTER_COPY);
          }
        }
      } catch (error) {
        console.error("Lip Butter Carousel:", error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      mounted = false;
    };
  }, []);

  // ==========================================
  // اندازه‌گیری عرض اسلایدر
  // ==========================================

  useEffect(() => {
    if (loading) return;

    const measure = () => {
      if (viewportRef.current) {
        setViewportWidth(
          viewportRef.current.getBoundingClientRect().width
        );
      }
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (viewportRef.current) {
      observer.observe(viewportRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  const visibleCount = viewportWidth >= 1000 ? 5 : 3;

  const slideWidth =
    viewportWidth > 0
      ? viewportWidth / visibleCount
      : 120;

  // ==========================================
  // تکرار رنگ‌ها برای حرکت بی‌انتها
  // ==========================================

  const sliderItems = Array.from(
    { length: COPY_COUNT },
    (_, copyIndex) =>
      variants.map((variant, index) => ({
        variant,
        index,
        absoluteIndex: copyIndex * variantCount + index,
        key: `${copyIndex}-${variant.name}`,
      }))
  ).flat();

  const translateX =
    viewportWidth / 2 -
    (position + 0.5) * slideWidth +
    dragOffset;

  // ==========================================
  // حرکت با فلش‌ها
  // ==========================================

  const moveSlider = (direction) => {
    if (isDragging.current) return;

    setPosition((current) => current + direction);
  };

  // ==========================================
  // حلقه‌ای کردن اسلایدر
  // ==========================================

  const handleTransitionEnd = (event) => {
    if (
      event.target !== trackRef.current ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    const minPosition = variantCount * CENTER_COPY;
    const maxPosition = variantCount * (CENTER_COPY + 1);

    setPosition((current) => {
      if (current < minPosition) {
        setTeleporting(true);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => setTeleporting(false));
        });

        return current + variantCount;
      }

      if (current >= maxPosition) {
        setTeleporting(true);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => setTeleporting(false));
        });

        return current - variantCount;
      }

      return current;
    });
  };

  // ==========================================
  // شروع کشیدن
  // ==========================================

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;

    if (event.button !== undefined && event.button !== 0) {
      return;
    }

    isDragging.current = true;
    dragged.current = false;
    dragOffsetRef.current = 0;
    startX.current = event.clientX;

    setDragOffset(0);
    setIsPointerDragging(true);

    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  // ==========================================
  // حرکت موس یا انگشت
  // ==========================================

  const handlePointerMove = (event) => {
    if (!isDragging.current) return;

    const distance = event.clientX - startX.current;

    dragOffsetRef.current = distance;
    setDragOffset(distance);

    if (Math.abs(distance) > 5) {
      dragged.current = true;
    }
  };

  // ==========================================
  // پایان کشیدن
  // ==========================================

  const handlePointerUp = () => {
    if (!isDragging.current) return;

    const distance = dragOffsetRef.current;

    isDragging.current = false;
    setIsPointerDragging(false);
    setDragOffset(0);

    if (Math.abs(distance) > slideWidth * 0.15) {
      const steps = Math.max(
        1,
        Math.round(Math.abs(distance) / slideWidth)
      );

      setPosition((current) =>
        current + (distance < 0 ? steps : -steps)
      );
    }

    dragOffsetRef.current = 0;
  };

  const handlePointerCancel = () => {
    isDragging.current = false;
    setIsPointerDragging(false);
    setDragOffset(0);
    dragOffsetRef.current = 0;
  };

  // ==========================================
  // جلوگیری از کلیک پس از کشیدن
  // ==========================================

  const handleClickCapture = (event) => {
    if (dragged.current) {
      event.preventDefault();
      event.stopPropagation();
      dragged.current = false;
    }
  };

  // ==========================================
  // LOADING SKELETON
  // ==========================================

  if (loading) {
    return (
      <ShadeCarouselSkeleton
        backgroundColor="#EFA6B8"
      />
    );
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: {
          xs: 620,
          sm: 680,
          md: 760,
        },
        position: "relative",
        overflow: "hidden",
        backgroundColor:
          activeVariant?.backgroundColor || "#EFA6B8",
        transition: "background-color 0.45s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
        pb: { xs: 2, md: 3 },
      }}
    >
      {/* عنوان */}

      <Typography
        component="h2"
        sx={{
          textAlign: "center",
          fontSize: {
            xs: 19,
            sm: 22,
            md: 25,
          },
          fontWeight: 700,
          color: "#FFFFFF",
          pt: { xs: 2.5, md: 3 },
          px: 2,
        }}
      >
        The Lip Butter Balm Collection
      </Typography>

      {/* اسلایدر */}

      <Box
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleClickCapture}
        sx={{
          width: "100%",
          height: {
            xs: 350,
            sm: 410,
            md: 455,
          },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          touchAction: "pan-y",
          cursor: isPointerDragging ? "grabbing" : "grab",
        }}
      >
        {/* فلش چپ */}

        <IconButton
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            moveSlider(-1);
          }}
          aria-label="Previous shades"
          sx={{
            position: "absolute",
            left: { xs: 2, md: 12 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            color: "#FFFFFF",
            width: 40,
            height: 45,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.12)",
            },
          }}
        >
          <span style={{ fontSize: 27 }}>←</span>
        </IconButton>

        {/* ردیف محصولات */}

        <Box
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          sx={{
            position: "absolute",
            left: 0,
            top: 0,
            width: `${sliderItems.length * slideWidth}px`,
            height: "100%",
            display: "flex",
            alignItems: "center",
            transform: `translate3d(${translateX}px, 0, 0)`,
            transition:
              isPointerDragging || teleporting
                ? "none"
                : "transform 480ms cubic-bezier(0.22, 0.61, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {sliderItems.map(
            ({ variant, absoluteIndex, key }) => {
              const distance = absoluteIndex - position;
              const sideDistance = Math.abs(distance);
              const isActive = distance === 0;

              return (
                <Box
                  key={key}
                  sx={{
                    flex: `0 0 ${slideWidth}px`,
                    width: `${slideWidth}px`,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "visible",
                    zIndex: isActive ? 5 : 2,
                  }}
                >
                  <Link
                    href={productUrl(variant.name)}
                    draggable={false}
                    tabIndex={isActive ? 0 : -1}
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Box
                      component="img"
                      src={
                        variant.carouselImage ||
                        variant.mainImage ||
                        variant.image
                      }
                      alt={`${product.name} - ${variant.name}`}
                      draggable={false}
                      onDragStart={(event) =>
                        event.preventDefault()
                      }
                      sx={{
                        display: "block",
                        width: {
                          xs: sideDistance === 0 ? "200%" : "185%",
                          sm: "130%",
                          md: "132%",
                        },
                        height: {
                          xs: "110%",
                          sm: "110%",
                          md: "113%",
                        },
                        objectFit: "contain",
                        objectPosition: "center",
                        pointerEvents: "none",
                        opacity:
                          sideDistance > 0
                            ? sideDistance === 1
                              ? 0.75
                              : 0.35
                            : 1,
                        transform:
                          sideDistance === 0
                            ? "scale(1.15)"
                            : sideDistance === 1
                              ? "scale(0.86)"
                              : "scale(0.72)",
                        transition:
                          "transform 450ms ease, opacity 450ms ease",
                      }}
                    />
                  </Link>
                </Box>
              );
            }
          )}
        </Box>

        {/* فلش راست */}

        <IconButton
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            moveSlider(1);
          }}
          aria-label="Next shades"
          sx={{
            position: "absolute",
            right: { xs: 2, md: 12 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            color: "#FFFFFF",
            width: 40,
            height: 45,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.12)",
            },
          }}
        >
          <span style={{ fontSize: 27 }}>→</span>
        </IconButton>
      </Box>

      {/* اطلاعات محصول */}

      <Box
        sx={{
          width: "100%",
          px: 2,
          textAlign: "center",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 16, md: 18 },
            fontWeight: 700,
            mb: 0.7,
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 600,
            mb: 1,
          }}
        >
          {activeVariant?.name}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: 12, md: 15 },
            fontWeight: 600,
            mb: 1.7,
          }}
        >
          {activeVariant?.shadeDescription ||
            "A silky balm for soft, hydrated lips."}
        </Typography>

        {/* ADD TO BAG */}

        <Button
          onClick={handleAddToBag}
          sx={{
            width: "100%",
            maxWidth: 515,
            minHeight: 44,
            mx: "auto",
            px: 1.5,
            border: "1px solid rgba(255,255,255,0.95)",
            borderRadius: "3px",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 12,
            letterSpacing: "1.2px",
            fontWeight: 700,
            "&:hover": {
              backgroundColor: "#FFFFFF",
              color:
                activeVariant?.backgroundColor || "#EFA6B8",
            },
          }}
        >
          <span>ADD TO BAG</span>
          <span>${product.price}</span>
        </Button>

        {/* LEARN MORE */}

        <Button
          component={Link}
          href={productUrl(activeVariant?.name || "Pink Sugar")}
          sx={{
            mt: 1.1,
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "1.2px",
            "&:hover": {
              backgroundColor: "transparent",
              textDecoration: "underline",
            },
          }}
        >
          LEARN MORE
          <span style={{ marginLeft: 12, fontSize: 18 }}>
            →
          </span>
        </Button>
      </Box>
    </Box>
  );
}
