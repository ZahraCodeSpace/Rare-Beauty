
"use client";

import { Box, Skeleton } from "@mui/material";

export default function ShadeCarouselSkeleton({
  backgroundColor = "#B44E69",
}) {
  const shimmer = {
    bgcolor: "rgba(255,255,255,0.22)",
    "&::after": {
      background:
        "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
    },
  };

  return (
    <Box
      component="section"
      aria-label="Loading shade collection"
      aria-busy="true"
      sx={{
        width: "100%",
        minHeight: { xs: 620, sm: 680, md: 760 },
        position: "relative",
        overflow: "hidden",
        bgcolor: backgroundColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#fff",
        pb: { xs: 2, md: 3 },
      }}
    >
      <Skeleton
        variant="text"
        animation="wave"
        width={270}
        height={38}
        sx={{
          mx: "auto",
          mt: { xs: 2.5, md: 3 },
          ...shimmer,
        }}
      />

      <Box
        sx={{
          width: "100%",
          height: { xs: 350, sm: 410, md: 455 },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 0.5, sm: 2 },
        }}
      >
        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: { xs: "25%", md: "17%" },
            height: "65%",
            opacity: 0.55,
            borderRadius: "45%",
            ...shimmer,
          }}
        />

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: { xs: "42%", md: "27%" },
            height: "88%",
            borderRadius: "45%",
            ...shimmer,
          }}
        />

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: { xs: "25%", md: "17%" },
            height: "65%",
            opacity: 0.55,
            borderRadius: "45%",
            ...shimmer,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            left: { xs: 2, md: 12 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            fontSize: 28,
            color: "#fff",
          }}
        >
          ←
        </Box>

        <Box
          sx={{
            position: "absolute",
            right: { xs: 2, md: 12 },
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            fontSize: 28,
            color: "#fff",
          }}
        >
          →
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          px: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Skeleton
          variant="text"
          animation="wave"
          width={220}
          height={28}
          sx={{ ...shimmer, mb: 0.5 }}
        />

        <Skeleton
          variant="text"
          animation="wave"
          width={90}
          height={22}
          sx={{ ...shimmer, mb: 0.5 }}
        />

        <Skeleton
          variant="text"
          animation="wave"
          width="55%"
          height={22}
          sx={{
            ...shimmer,
            maxWidth: 300,
            mb: 1.5,
          }}
        />

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            width: "100%",
            maxWidth: 515,
            height: 44,
            borderRadius: "3px",
            border: "1px solid rgba(255,255,255,0.7)",
            ...shimmer,
          }}
        />

        <Skeleton
          variant="text"
          animation="wave"
          width={110}
          height={30}
          sx={{ ...shimmer, mt: 0.8 }}
        />
      </Box>
    </Box>
  );
}
