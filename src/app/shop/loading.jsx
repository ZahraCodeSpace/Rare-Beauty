import { Box, Container, Typography, Skeleton } from "@mui/material";

import ProductGridSkeleton from "../components/Skeletons/ProductGridSkeleton";

export default function ShopLoading() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "#fff",
        color: "#292421",
        pb: { xs: 7, md: 10 },
      }}
    >
      <Container maxWidth="xl">
        {/* SHOP HEADING */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: { xs: 2, md: 2.5 },
            borderBottom: "1px solid #EAE5E1",
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: "var(--font-bodoni), Georgia, serif",
              fontSize: { xs: 32, md: 40 },
              fontWeight: 400,
              lineHeight: 1.2,
              color: "#382D2A",
            }}
          >
            Shop All
          </Typography>

          <Skeleton
            variant="text"
            animation="wave"
            width={90}
            height={22}
            sx={{ bgcolor: "#EAE5E1" }}
          />
        </Box>

        {/* PRODUCT GRID SKELETON */}

        <Box sx={{ pt: { xs: 2.5, md: 3.5 } }}>
          <ProductGridSkeleton count={8} />
        </Box>
      </Container>
    </Box>
  );
}