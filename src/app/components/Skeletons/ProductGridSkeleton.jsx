"use client";

import { Box } from "@mui/material";
import ProductCardSkeleton from "./ProductCardSkeleton";

export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <Box
      role="status"
      aria-label="Loading products"
      aria-busy="true"
      sx={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(3, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        columnGap: {
          xs: 1.5,
          sm: 2.5,
          md: 3,
        },
        rowGap: {
          xs: 4,
          sm: 4.5,
          md: 5,
        },
        alignItems: "stretch",
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Box key={index} sx={{ minWidth: 0 }}>
          <ProductCardSkeleton />
        </Box>
      ))}
    </Box>
  );
}