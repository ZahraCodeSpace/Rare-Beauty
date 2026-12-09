"use client";

import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";

export default function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        height: {
          xs: 650,
          sm: 850,
          md: 750,
        },
        minHeight: {
          xs: 620,
          sm: 680,
          md: 560,
        },
        overflow: "hidden",
        bgcolor: "#B9827F",
        color: "#fff",
      }}
    >
      {/* Responsive hero image */}
      <Box
        component="picture"
        sx={{
          position: "absolute",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100%",
        }}
      >
        <Box
          component="img"
          src="https://res.cloudinary.com/p9tvsild/image/upload/v1796745433/Dew-Kissed_Luxury_Skincare_Still_Life.png"
          alt="Luxury skincare and beauty products"
          sx={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: {
              xs: "center bottom",
              md: "center",
            },
          }}
        />
      </Box>

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: {
            xs: "linear-gradient(180deg, rgba(80, 35, 40, 0.30) 0%, rgba(80, 35, 40, 0.05) 45%, rgba(80, 35, 40, 0) 100%)",
            md: "linear-gradient(90deg, rgba(80, 35, 40, 0.18) 0%, rgba(80, 35, 40, 0.03) 48%, rgba(80, 35, 40, 0) 70%)",
          },
        }}
      />

      {/* Hero content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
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
            lg: "3.2vw",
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
              xs: 420,
              md: 530,
              lg: 600,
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
                xs: "clamp(38px, 9vw, 48px)",
                sm: "clamp(48px, 6vw, 62px)",
                md: "clamp(54px, 4.2vw, 72px)",
              },
              fontWeight: 400,
              lineHeight: {
                xs: 1.02,
                md: 0.98,
              },
              letterSpacing: "-0.035em",
              mb: {
                xs: 2,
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
              maxWidth: 470,
              fontSize: {
                xs: 15,
                sm: 17,
                md: 18,
              },
              fontWeight: 500,
              lineHeight: 1.5,
              mb: {
                xs: 3,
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
                xs: 210,
                md: 220,
              },
              minHeight: 44,
              px: 3,
              borderRadius: 0,
              borderColor: "#fff",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.28em",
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
    </Box>
  );
}