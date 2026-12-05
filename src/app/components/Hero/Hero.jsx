
"use client";

import Link from "next/link";

import { Box, Button, Typography } from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const mainColor = "#6F0936";

const slides = [
  {
    image: "/images/hero/hero1.jpg",
    mobileImage: "/images/hero/hero1-mobile.jpg",
    eyebrow: "TODAY ONLY | 11.29",
    title: "30% off Positive Light Liquid Luminizer**",
    description:
      "Plus, 20% off sitewide and a FREE Puffy Makeup Bag with $75+ USD or Puffy Traveler Tote with $125+ USD.",
    buttonText: "SHOP NOW",
    href: "/products",
    textColor: mainColor,
    buttonBg: mainColor,
    buttonColor: "#ffffff",
  },
  {
    image: "/images/hero/hero2.webp",
    mobileImage: "/images/hero/hero2-mobile.webp",
    eyebrow: "CYBER WEEK EVENT | 11.26–12.1",
    title: "20% off Sitewide",
    description:
      "Plus, a FREE gift with qualifying orders, and a special offer every day of the week. Exclusions apply.",
    buttonText: "SHOP NOW",
    href: "/products/bestsellers",
    textColor: "#ffffff",
    buttonBg: "#ffffff",
    buttonColor: mainColor,
    desktopButtonBg: "transparent",
    desktopButtonColor: "#ffffff",
    desktopButtonBorder: "1px solid #ffffff",
  },
];

export default function Hero() {
  return (
    <Box
      sx={{
        width: "100%",
        height: {
          xs: "135vw",
          sm: "115vw",
          md: "120vh",
        },
        minHeight: {
          xs: 520,
          md: 650,
        },
        maxHeight: {
          md: 1000,
        },
        position: "relative",
        overflow: "hidden",

        "& .swiper": {
          width: "100%",
          height: "100%",
        },

        "& .swiper-wrapper": {
          height: "100%",
        },

        "& .swiper-slide": {
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
        },

        "& .swiper-pagination": {
          bottom: {
            xs: 7,
            md: 22,
          },
        },

        "& .swiper-pagination-bullet": {
          bgcolor: {
            xs: "#ffffff",
            md: mainColor,
          },
          opacity: 0.5,
          width: 7,
          height: 7,
          transition: "all 0.3s ease",
        },

        "& .swiper-pagination-bullet-active": {
          opacity: 1,
          width: 22,
          borderRadius: 4,
        },
      }}
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        speed={1000}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        pagination={{
          clickable: true,
        }}
        grabCursor
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* Background Image */}
            <Box
              component="picture"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "block",
              }}
            >
              <source
                media="(max-width: 899px)"
                srcSet={slide.mobileImage}
              />

              <Box
                component="img"
                src={slide.image}
                alt={slide.title}
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </Box>

            {/* Text Content */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: {
                  xs: "flex-start",
                  md: "center",
                },
                justifyContent: {
                  xs: "center",
                  md: "flex-start",
                },
                px: {
                  xs: 2,
                  sm: 4,
                  md: "3.1vw",
                  lg: "3.1vw",
                },
                pt: {
                  xs: "14px",
                  sm: "18px",
                  md: 0,
                },
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: {
                    xs: 350,
                    sm: 420,
                    md: 500,
                  },
                  mx: {
                    xs: "auto",
                    md: 0,
                  },
                  display: "flex",
                  flexDirection: "column",
                  alignItems: {
                    xs: "center",
                    md: "flex-start",
                  },
                }}
              >
                {/* Eyebrow */}
                <Typography
                  sx={{
                    color: slide.textColor,
                    fontSize: {
                      xs: 11,
                      md: 12,
                    },
                    letterSpacing: 3,
                    fontWeight: 500,
                    mb: {
                      xs: 1,
                      md: 2,
                    },
                  }}
                >
                  {slide.eyebrow}
                </Typography>

                {/* Title */}
                <Typography
                  component="h1"
                  sx={{
                    color: slide.textColor,
                    fontFamily: "var(--font-bodoni), serif",
                    fontSize: {
                      xs: "clamp(28px, 8.5vw, 35px)",
                      sm: 48,
                      md: 56,
                    },
                    lineHeight: {
                      xs: 1.02,
                      md: 1.05,
                    },
                    fontWeight: 400,
                    mb: {
                      xs: 0.8,
                      md: 2,
                    },
                    textAlign: {
                      xs: "center",
                      md: "left",
                    },
                    width: "100%",
                  }}
                >
                  {slide.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    color: slide.textColor,
                    fontSize: {
                      xs: 13,
                      md: 16,
                    },
                    lineHeight: {
                      xs: 1.4,
                      md: 1.5,
                    },
                    mb: {
                      xs: 1.2,
                      md: 2.5,
                    },
                    maxWidth: {
                      xs: 350,
                      md: 440,
                    },
                    textAlign: {
                      xs: "center",
                      md: "left",
                    },
                  }}
                >
                  {slide.description}
                </Typography>

                {/* Button */}
                <Button
                  component={Link}
                  href={slide.href}
                  sx={{
                    width: {
                      xs: 175,
                      md: 155,
                    },
                    minHeight: {
                      xs: 36,
                      md: 38,
                    },
                    bgcolor: {
                      xs: slide.buttonBg,
                      md: slide.desktopButtonBg || slide.buttonBg,
                    },
                    color: {
                      xs: slide.buttonColor,
                      md: slide.desktopButtonColor || slide.buttonColor,
                    },
                    border: {
                      xs: "none",
                      md: slide.desktopButtonBorder || "none",
                    },
                    borderRadius: 0,
                    px: 2,
                    py: 0.5,
                    fontSize: {
                      xs: 10,
                      md: 11,
                    },
                    letterSpacing: 3,
                    fontWeight: 500,
                    boxShadow: "none",

                    "&:hover": {
                      bgcolor: {
                        xs: slide.buttonBg,
                        md: slide.desktopButtonBg || slide.buttonBg,
                      },
                      opacity: 0.85,
                      boxShadow: "none",
                    },
                  }}
                >
                  {slide.buttonText}
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
