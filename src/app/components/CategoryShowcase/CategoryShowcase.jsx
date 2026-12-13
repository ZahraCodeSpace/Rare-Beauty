
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { Jost } from "next/font/google";

const showcaseFont = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const categories = [
  {
    href: "/collections/skincare-hybrid-makeup",
    eyebrow: "BEST-SELLING",
    title: "Skincare + Hybrid-Makeup",
    image: "/images/categories/Shelfie_homepage_95d77953-2794-456f-898a-31eac04d99eb.jpg",
    alt: "Skincare and hybrid makeup collection",
  },
  {
    href: "/products/4",
    eyebrow: "AWARD-WINNING",
    title: "Lip Butter Balm",
    image: "/images/categories/LBBSugarPlum_homepage.jpg",
    alt: "Lip Butter Balm collection",
  },
  {
    href: "/collections/eczema-safe-essentials",
    eyebrow: "SOOTHING",
    title: "Eczema-Safe Essentials",
    image: "/images/categories/NEA_homepage_3e1d5588-97bf-4f7c-9273-9010c2e9bc01.jpg",
    alt: "Soothing skincare essentials",
  },
];

export default function CategoryShowcase() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        px: { xs: 2, md: "4vw" },
        py: { xs: 2.5, md: 5.25 },
        bgcolor: "#fff",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: { xs: 2, md: 2.25 },
        }}
      >
        {categories.map((category, index) => (
          <Link
            key={category.href}
            href={category.href}
            style={{
              display: "block",
              width: "100%",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: {
                  xs: 520,
                  sm: 570,
                  md: 610,
                },
                overflow: "hidden",
                borderRadius: "3px",
                bgcolor: "#eee8e2",
                "&:hover .category-image": {
                  transform: "scale(1.055)",
                },
                "&:hover .category-arrow": {
                  transform: "translateX(6px)",
                },
              }}
            >
              <Image
                src={category.image}
                alt={category.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                className="category-image"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  px: { xs: 2.5, md: 3 },
                  py: { xs: 2.5, md: 3.5 },
                  background:
                    "linear-gradient(to bottom, transparent 42%, rgba(0,0,0,0.04) 55%, rgba(0,0,0,0.52) 100%)",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily: showcaseFont.style.fontFamily,
                      color: "#fff",
                      fontSize: "14px",
                      fontWeight: 600,
                      letterSpacing: "0.8px",
                      lineHeight: 1.3,
                      mb: 0.8,
                    }}
                  >
                    {category.eyebrow}
                  </Typography>

                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: showcaseFont.style.fontFamily,
                      color: "#fff",
                      fontSize: "24px",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      letterSpacing: "-0.2px",
                      whiteSpace: "nowrap",
                      mb: 1.5,
                    }}
                  >
                    {category.title}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      color: "#fff",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: showcaseFont.style.fontFamily,
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "1px",
                        lineHeight: 1.5,
                      }}
                    >
                      SHOP NOW
                    </Typography>

                    <Typography
                      className="category-arrow"
                      sx={{
                        fontFamily: "Arial, sans-serif",
                        fontSize: "19px",
                        fontWeight: 400,
                        lineHeight: 1,
                        transition: "transform 0.3s ease",
                      }}
                    >
                      →
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Link>
        ))}
      </Box>
    </Box>
  );
}
