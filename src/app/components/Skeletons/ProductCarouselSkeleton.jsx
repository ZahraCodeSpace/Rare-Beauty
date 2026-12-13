"use client";

import { Box } from "@mui/material";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function ProductCarouselSkeleton({ count = 6 }) {
  return (
    <Box
      role="status"
      aria-label="Loading recommended products"
      sx={{
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: {
            xs: 1.5,
            sm: 2,
            md: 2.5,
          },
          width: "100%",
        }}
      >
        {Array.from({ length: count }, (_, index) => (
          <Box
            key={index}
            sx={{
              flex: {
                xs: "0 0 82%",
                sm: "0 0 calc((100% - 16px) / 2)",
                md: "0 0 calc((100% - 60px) / 4)",
              },
              minWidth: 0,
            }}
          >
            <ProductCardSkeleton />
          </Box>
        ))}
      </Box>
    </Box>
  );
}