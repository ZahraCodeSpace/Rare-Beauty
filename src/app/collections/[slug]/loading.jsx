import { Box, Container, Skeleton } from "@mui/material";

import ProductGridSkeleton from "../../components/Skeletons/ProductGridSkeleton";

export default function CollectionLoading() {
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
        {/* COLLECTION HEADER */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: { xs: 2, md: 2.5 },
            borderBottom: "1px solid #EAE5E1",
            gap: 2,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Skeleton
              variant="text"
              animation="wave"
              width={100}
              height={18}
              sx={{ bgcolor: "#EAE5E1", mb: 0.5 }}
            />

            <Skeleton
              variant="text"
              animation="wave"
              width="65%"
              height={{ xs: 35, md: 48 }}
              sx={{ bgcolor: "#EAE5E1" }}
            />
          </Box>

          <Skeleton
            variant="text"
            animation="wave"
            width={85}
            height={22}
            sx={{
              bgcolor: "#EAE5E1",
              flexShrink: 0,
            }}
          />
        </Box>

        {/* COLLECTION DESCRIPTION */}

        <Box sx={{ py: 1.5 }}>
          <Skeleton
            variant="text"
            animation="wave"
            width="55%"
            height={22}
            sx={{ bgcolor: "#EAE5E1" }}
          />
        </Box>

        {/* PRODUCTS GRID */}

        <Box sx={{ pt: { xs: 1.5, md: 2.5 } }}>
          <ProductGridSkeleton count={8} />
        </Box>
      </Container>
    </Box>
  );
}