
"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Box, Container, Typography, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { useCartStore } from "../../store/useCartStore";

import "swiper/css";

const PRODUCTS = [
  {
    id: "15",
    name: "Flushed Lip Stain",
    shade: "Almond",
    price: 22,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796737389/Lip-Stains-How-To.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FAlmond-Lip-Stains-Main.jpg%3Fv%3D1769028746%26width%3D2000",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796805672/Summer_Fridays_Skincare_Hybrid_Makeup_1.mp4",
    variants: [
      {
        name: "Almond",
        color: "#A77B65",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796484324/Almond-Lip-Stains-Main.jpg",
      },
      {
        name: "Rosette",
        color: "#C18A79",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489372/Rosette-Lip-Stains-Main.jpg",
      },
      {
        name: "Slipper",
        color: "#C66F80",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489344/Slipper-Lip-Stains-Main.jpg",
      },
      {
        name: "Maple",
        color: "#8E4F42",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489398/Maple-Lip-Stains-Main.jpg",
      },
      {
        name: "Plum",
        color: "#703B59",
        image:
          "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FPlump-Lip-Stains-Main.jpg%3Fv%3D1769028842%26width%3D2000",
      },
      {
        name: "Mocha",
        color: "#79503F",
        image:
          "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FMocha-Lip-Stains-Main.jpg%3Fv%3D1769028828%26width%3D2000",
      },
    ],
  },
  {
    id: "2",
    name: "Instant Hydration Set",
    shade: "",
    price: 56,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796730072/OctBundle-Hydration-1.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796574882/HOL26-MainInstantHydrationSet.jpg",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796566043/Instant_Hydration_Set.mp4",
    variants: [],
  },
  {
    id: "3",
    name: "Holiday Treat Duo",
    shade: "Sugar Plum + Mocha Bonbon",
    price: 40,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796805490/UGC-HP-Cover-Holiday-Duo.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796567820/HolidayTreatDuoMain.jpg",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796805714/Summer_Fridays_Skincare_Hybrid_Makeup_2.mp4",
    variants: [],
  },
  {
    id: "5",
    name: "The Jet Lag Essentials Set",
    shade: "",
    price: 34,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796747061/Jet-Lag-Essentials-Set-HP-Cover.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FJet-Lag-Essentials-Set-Main.jpg%3Fv%3D1738259485%26width%3D2000",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796806179/Summer_Fridays_Skincare_Hybrid_Makeup_3.mp4",
    variants: [],
  },
  {
    id: "17",
    name: "Dream Lip Oil",
    shade: "Pink Cloud",
    price: 26,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796805720/Dream-Lil-Oil-HP-Social-Gallery.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796484583/Dream-Lip-Oil-Square-Pink-Cloud.jpg",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796806476/Summer_Fridays_Skincare_Hybrid_Makeup_7.mp4",
    variants: [
      {
        name: "Pink Cloud",
        color: "#E9A9B9",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796484583/Dream-Lip-Oil-Square-Pink-Cloud.jpg",
      },
      {
        name: "Rose Bud",
        color: "#C77D8C",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489555/Dream-Lip-Oil-Main-Square-Rose-Bud_825b2e37-4cb8-425a-a907-330797cba8c6.jpg",
      },
      {
        name: "Bare Sand",
        color: "#B99079",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489594/Dream-Lip-Oil-Main-Square-Bare-Sand.jpg",
      },
      {
        name: "Blush Dreams",
        color: "#D58A9B",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489625/Dream-Lip-Oil-Main-Square-Warm-Beige.jpg",
      },
    ],
  },
  {
    id: "13",
    name: "Blush Butter Balm",
    shade: "Soft Strawberry",
    price: 26,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796805720/Blush-Butter-Balm-Community-Cover.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FBlush-Butter-Balm-Soft-Strawberry.jpg%3Fv%3D1750795541%26width%3D2000",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796806454/Summer_Fridays_Skincare_Hybrid_Makeup_8.mp4",
    variants: [
      {
        name: "Soft Strawberry",
        color: "#D66B78",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796921959/Blush-Butter-Balm-Soft-Strawberry.jpg",
      },
      {
        name: "Pink Sunset",
        color: "#ED8994",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489011/Blush-Butter-Balm-Pink-Sunset.jpg",
      },
      {
        name: "Sweet Rosé",
        color: "#B85D70",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489041/Blush-Butter-Balm-Sweet-Rose.jpg",
      },
      {
        name: "Berry Spritz",
        color: "#A84A5A",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796489115/Blush-Butter-Balm-Berry-Spritz.jpg",
      },
    ],
  },
  {
    id: "12",
    name: "Bronzer Butter Balm",
    shade: "Sand",
    price: 32,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796805718/Bronzer_How_To.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796580727/Bronzer-Butter-Balm-Main-Sand.jpg",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796807328/Summer_Fridays_Skincare_Hybrid_Makeup_9.mp4",
    variants: [
      {
        name: "Sand",
        color: "#B58B76",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796482349/Bronzer-Butter-Balm-Main-Sand.jpg",
      },
      {
        name: "Clay",
        color: "#A86648",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796488903/Bronzer-Butter-Balm-Main-Clay.jpg",
      },
      {
        name: "Dune",
        color: "#8D513B",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796488933/Bronzer-Butter-Balm-Main-Dune.jpg",
      },
      {
        name: "Desert",
        color: "#684332",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796488967/Bronzer-Butter-Balm-Main-Desert.jpg",
      },
    ],
  },
  {
    id: "11",
    name: "Pink Dew Gel Cleanser",
    shade: "",
    price: 28,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796806688/2026-Cloud-Dew-How-To_2.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto:best,w_2000,c_limit/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FPinkDewCleanserMain.jpg%3Fv%3D1761087729%26width%3D2000",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796806829/Summer_Fridays_Skincare_Hybrid_Makeup_4.mp4",
    variants: [],
  },
  {
    id: "14",
    name: "SoftLine Lip Liner",
    shade: "Sugar",
    price: 20,
    cardImage:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796740190/Liners-How-To.jpg",
    avatar:
      "https://res.cloudinary.com/p9tvsild/image/upload/v1796651219/sugar-softline-liner-main_2.jpg",
    hoverVideo:
      "https://res.cloudinary.com/p9tvsild/video/upload/v1796806500/Summer_Fridays_Skincare_Hybrid_Makeup_5.mp4",
    variants: [
      {
        name: "Sugar",
        color: "#CE7883",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796651219/sugar-softline-liner-main_2.jpg",
      },
      {
        name: "Toffee",
        color: "#A86749",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796651230/toffee-softline-liner-main_1.jpg",
      },
      {
        name: "Rosé",
        color: "#C77E8B",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796651289/rose-softline-liner-main_1.jpg",
      },
      {
        name: "Latte",
        color: "#8B5C4A",
        image:
          "https://res.cloudinary.com/p9tvsild/image/upload/v1796651696/latte-softline-liner-main.jpg",
      },
    ],
  },
];

export default function HomeSlider() {
  const [hoveredId, setHoveredId] = useState(null);
  const swiperRef = useRef(null);

  const addItem = useCartStore((state) => state.addItem);

  const [selectedShades, setSelectedShades] = useState(() =>
    Object.fromEntries(
      PRODUCTS.map((product) => [
        product.id,
        product.shade || product.variants?.[0]?.name || "",
      ])
    )
  );

  const handleShadeChange = (productId, shade) => {
    setSelectedShades((previous) => ({
      ...previous,
      [productId]: shade,
    }));
  };

  /* ADD PRODUCT TO BAG */

  const handleAddToBag = (product, selectedShade) => {
    addItem(product, selectedShade);
  };

  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#fff",
        py: { xs: 5, md: 8 },
        overflow: "hidden",
      }}
    >
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100%",
          maxWidth: "none",
          px: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: { xs: 2.5, md: 4 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: "var(--font-bodoni), Georgia, serif",
              fontSize: { xs: 30, md: 40 },
              fontWeight: 400,
              color: "#382D2A",
            }}
          >
            Bestsellers
          </Typography>
        </Box>

        <Box sx={{ position: "relative" }}>
          <Swiper
            modules={[Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={PRODUCTS.length > 4}
            simulateTouch={false}
            allowTouchMove={true}
            spaceBetween={16}
            slidesPerView={1.4}
            breakpoints={{
              480: {
                slidesPerView: 1.8,
                spaceBetween: 18,
              },
              600: {
                slidesPerView: 2.5,
                spaceBetween: 20,
              },
              900: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
          >
            {PRODUCTS.map((product) => {
              const selectedShade = selectedShades[product.id] || "";

              const selectedVariant = product.variants.find(
                (variant) => variant.name === selectedShade
              );

              const smallImage =
                selectedVariant?.image || product.avatar;

              const productUrl = selectedShade
                ? `/products/${product.id}?shade=${encodeURIComponent(
                    selectedShade
                  )}`
                : `/products/${product.id}`;

              const isHovered = hoveredId === product.id;

              return (
                <SwiperSlide
                  key={product.id}
                  style={{ height: "auto" }}
                >
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      onMouseEnter={() =>
                        setHoveredId(product.id)
                      }
                      onMouseLeave={() =>
                        setHoveredId(null)
                      }
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                        bgcolor: "#F7F5F2",
                        aspectRatio: "4 / 5",
                        width: "calc(100% - 4px)",
                        mx: "2px",
                      }}
                    >
                      <Link
                        href={productUrl}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                        }}
                      >
                        {isHovered && product.hoverVideo ? (
                          <Box
                            component="video"
                            src={product.hoverVideo}
                            autoPlay
                            muted
                            loop
                            playsInline
                            sx={mediaSx}
                          />
                        ) : (
                          <Box
                            component="img"
                            src={product.cardImage}
                            alt={product.name}
                            loading="lazy"
                            sx={mediaSx}
                          />
                        )}
                      </Link>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 1, md: 1.25 },
                        mt: 1.4,
                        minWidth: 0,
                      }}
                    >
                      <Link
                        href={productUrl}
                        style={{
                          display: "block",
                          flexShrink: 0,
                        }}
                      >
                        <Box
                          component="img"
                          src={smallImage}
                          alt={product.name}
                          loading="lazy"
                          sx={{
                            width: { xs: 64, sm: 76, md: 88 },
                            height: { xs: 64, sm: 76, md: 88 },
                            objectFit: "cover",
                            display: "block",
                            bgcolor: "#F5F2EF",
                            borderRadius: "2px",
                          }}
                        />
                      </Link>

                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          minHeight: { xs: 64, sm: 76, md: 88 },
                        }}
                      >
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              gap: 0.5,
                            }}
                          >
                            <Link
                              href={productUrl}
                              style={{
                                color: "inherit",
                                textDecoration: "none",
                                minWidth: 0,
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: {
                                    xs: 12,
                                    sm: 13,
                                    md: 14,
                                  },
                                  color: "#382D2A",
                                  fontWeight: 600,
                                  lineHeight: 1.4,
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                }}
                              >
                                {product.name}
                              </Typography>
                            </Link>

                            {selectedShade && (
                              <Typography
                                sx={{
                                  flexShrink: 0,
                                  maxWidth: "45%",
                                  fontSize: {
                                    xs: 9,
                                    sm: 10,
                                    md: 11,
                                  },
                                  color: "#382D2A",
                                  fontWeight: 500,
                                  textAlign: "right",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {selectedShade}
                              </Typography>
                            )}
                          </Box>

                          {product.variants.length > 0 && (
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: { xs: 0.35, sm: 0.5 },
                                mt: { xs: 0.7, md: 0.9 },
                                overflow: "hidden",
                              }}
                            >
                              {product.variants.map((variant) => {
                                const isSelected =
                                  selectedShade === variant.name;

                                return (
                                  <Box
                                    key={variant.name}
                                    component="button"
                                    type="button"
                                    title={variant.name}
                                    aria-label={`Select ${variant.name}`}
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                      handleShadeChange(
                                        product.id,
                                        variant.name
                                      )
                                    }
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      flexShrink: 0,
                                      width: {
                                        xs: 20,
                                        sm: 22,
                                        md: 24,
                                      },
                                      height: {
                                        xs: 20,
                                        sm: 22,
                                        md: 24,
                                      },
                                      p: "2px",
                                      borderRadius: "50%",
                                      border: isSelected
                                        ? "1px solid #382D2A"
                                        : "1px solid transparent",
                                      bgcolor: "transparent",
                                      cursor: "pointer",
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "50%",
                                        bgcolor: variant.color,
                                        border:
                                          "1px solid rgba(0,0,0,0.08)",
                                      }}
                                    />
                                  </Box>
                                );
                              })}
                            </Box>
                          )}
                        </Box>

                        {/* ADD TO BAG */}

                        <Button
                          onClick={() =>
                            handleAddToBag(product, selectedShade)
                          }
                          variant="contained"
                          disableElevation
                          fullWidth
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            minWidth: 0,
                            height: {
                              xs: 28,
                              sm: 31,
                              md: 34,
                            },
                            mt: 0.8,
                            px: { xs: 1, sm: 1.2, md: 1.4 },
                            borderRadius: "2px",
                            bgcolor: "#EEEDEC",
                            color: "#382D2A",
                            fontSize: {
                              xs: 9,
                              sm: 10,
                              md: 11,
                            },
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                            whiteSpace: "nowrap",
                            transition:
                              "background-color 0.25s ease, color 0.25s ease",
                            "&:hover": {
                              bgcolor: "#7B98B5",
                              color: "#fff",
                            },
                          }}
                        >
                          <Box component="span">ADD TO BAG</Box>

                          <Box
                            component="span"
                            sx={{
                              fontSize: {
                                xs: 10,
                                sm: 11,
                                md: 12,
                              },
                              fontWeight: 600,
                              letterSpacing: 0,
                            }}
                          >
                            ${product.price}
                          </Box>
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Previous Arrow */}

          <Box
            component="button"
            type="button"
            aria-label="Previous products"
            onClick={() => swiperRef.current?.slidePrev()}
            sx={{
              ...arrowSx,
              left: { xs: 4, md: 12 },
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 5L8 12L15 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Box>

          {/* Next Arrow */}

          <Box
            component="button"
            type="button"
            aria-label="Next products"
            onClick={() => swiperRef.current?.slideNext()}
            sx={{
              ...arrowSx,
              right: { xs: 4, md: 12 },
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 5L16 12L9 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

const arrowSx = {
  position: "absolute",
  top: "38%",
  transform: "translateY(-50%)",
  zIndex: 5,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: { xs: 34, md: 42 },
  height: { xs: 34, md: 42 },
  p: 0,
  border: "1px solid rgba(56, 45, 42, 0.16)",
  borderRadius: "50%",
  bgcolor: "rgba(255, 255, 255, 0.92)",
  color: "#382D2A",
  cursor: "pointer",
  boxShadow: "0 2px 10px rgba(56, 45, 42, 0.08)",
  backdropFilter: "blur(6px)",
  transition:
    "background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
  "&:hover": {
    bgcolor: "#382D2A",
    color: "#fff",
    borderColor: "#382D2A",
    boxShadow: "0 4px 14px rgba(56, 45, 42, 0.16)",
  },
  "&:focus-visible": {
    outline: "2px solid #7B98B5",
    outlineOffset: 3,
  },
};

const mediaSx = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
};
