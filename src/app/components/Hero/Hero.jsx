
"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        height: {
          xs: 570,
          sm: 680,
          md: 750,
        },
        minHeight: {
          xs: 530,
          sm: 620,
          md: 560,
        },
        overflow: "hidden",
        bgcolor: "#B9827F",
        color: "#fff",
      }}
    >
      {/* Hero Image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <picture
          style={{
            display: "block",
            width: "100%",
            height: "100%",
          }}
        >
          <source
            media="(max-width: 599px)"
            srcSet="https://res.cloudinary.com/p9tvsild/image/upload/f_auto,q_100/v1796925879/Pastel_Blue_Skincare_Still_Life.png"
          />

          <img
            src="https://res.cloudinary.com/p9tvsild/image/upload/f_auto,q_100/v1796745433/Dew-Kissed_Luxury_Skincare_Still_Life.png"
            alt="Luxury skincare and beauty products"
            loading="eager"
            fetchPriority="high"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
        </picture>
      </Box>

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: {
            xs: "linear-gradient(180deg, rgba(80, 35, 40, 0.38) 0%, rgba(80, 35, 40, 0.12) 48%, rgba(80, 35, 40, 0.02) 100%)",
            md: "linear-gradient(90deg, rgba(80, 35, 40, 0.22) 0%, rgba(80, 35, 40, 0.05) 50%, rgba(80, 35, 40, 0) 75%)",
          },
        }}
      />

      {/* Hero Content */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          delay: reduceMotion ? 0 : 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            justifyContent: "flex-start",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            px: {
              xs: 2.5,
              sm: 4,
              md: "3.2vw",
            },
            pt: {
              xs: 5,
              sm: 6,
              md: 0,
            },
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: {
                xs: 360,
                sm: 440,
                md: 530,
                lg: 600,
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
              textAlign: {
                xs: "center",
                md: "left",
              },
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: "var(--font-bodoni), Georgia, serif",
                fontSize: {
                  xs: "clamp(36px, 8.5vw, 44px)",
                  sm: "clamp(46px, 6vw, 60px)",
                  md: "clamp(54px, 4.2vw, 72px)",
                },
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "-0.035em",
                mb: {
                  xs: 1.8,
                  md: 2.5,
                },
                textWrap: "balance",
              }}
            >
              The Perfect Gift
              <br />
              Starts Here
            </Typography>

            <Typography
              component="p"
              sx={{
                maxWidth: 420,
                fontSize: {
                  xs: 14,
                  sm: 16,
                  md: 18,
                },
                fontWeight: 500,
                lineHeight: 1.5,
                mb: {
                  xs: 2.5,
                  md: 2.5,
                },
              }}
            >
              Find something they’ll love in just a few steps.
            </Typography>

            <Button
              component={Link}
              href="/shop"
              variant="outlined"
              sx={{
                minWidth: {
                  xs: 185,
                  md: 220,
                },
                minHeight: 44,
                px: 3,
                borderRadius: 0,
                borderColor: "#fff",
                color: "#fff",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.25em",
                "&:hover": {
                  borderColor: "#fff",
                  bgcolor: "rgba(255,255,255,0.12)",
                },
              }}
            >
              NEW SHOP
            </Button>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
}
