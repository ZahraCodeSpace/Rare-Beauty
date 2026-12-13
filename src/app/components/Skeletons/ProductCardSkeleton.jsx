"use client";

import { Box, Skeleton } from "@mui/material";

export default function ProductCardSkeleton() {
  return (
    <Box
      sx={{
        height: "100%",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "transparent",
      }}
    >
      {/* PRODUCT IMAGE */}

      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1",
          overflow: "hidden",
          bgcolor: "#F4EFEC",
          border: "1px solid rgba(120, 91, 82, 0.06)",
        }}
      >
        {/* IMAGE PLACEHOLDER */}

        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: "100%",
            height: "100%",
            bgcolor: "#EAE4E0",
            "&::after": {
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
            },
          }}
        />

        {/* BADGE PLACEHOLDER */}

        <Skeleton
          variant="rounded"
          animation="wave"
          width={76}
          height={23}
          sx={{
            position: "absolute",
            top: { xs: 8, md: 12 },
            left: { xs: 8, md: 12 },
            bgcolor: "#DED7D2",
          }}
        />
      </Box>

      {/* PRODUCT INFORMATION */}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          pt: { xs: 1.5, md: 2 },
        }}
      >
        {/* PRODUCT NAME */}

        <Box
          sx={{
            minHeight: { xs: 42, md: 48 },
          }}
        >
          <Skeleton
            variant="text"
            animation="wave"
            width="88%"
            height={23}
            sx={{ bgcolor: "#EAE5E1" }}
          />

          <Skeleton
            variant="text"
            animation="wave"
            width="62%"
            height={21}
            sx={{
              bgcolor: "#EAE5E1",
              mt: -0.5,
            }}
          />
        </Box>

        {/* SELECTED SHADE */}

        <Box
          sx={{
            height: 23,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Skeleton
            variant="text"
            animation="wave"
            width="38%"
            height={17}
            sx={{ bgcolor: "#EAE5E1" }}
          />
        </Box>

        {/* DESCRIPTION */}

        <Box
          sx={{
            minHeight: { xs: 55, md: 56 },
          }}
        >
          <Skeleton
            variant="text"
            animation="wave"
            width="95%"
            height={18}
            sx={{ bgcolor: "#EAE5E1" }}
          />

          <Skeleton
            variant="text"
            animation="wave"
            width="76%"
            height={18}
            sx={{
              bgcolor: "#EAE5E1",
              mt: -0.4,
            }}
          />
        </Box>

        {/* COLOR SWATCHES */}

        <Box
          sx={{
            minHeight: 36,
            display: "flex",
            alignItems: "center",
            gap: 1,
            width: "100%",
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <Skeleton
              key={item}
              variant="circular"
              animation="wave"
              width={20}
              height={20}
              sx={{
                flexShrink: 0,
                bgcolor: "#E5DDD8",
              }}
            />
          ))}
        </Box>

        {/* ADD TO BAG */}

        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            mt: "auto",
            width: "100%",
            height: 43,
            minHeight: 43,
            borderRadius: 0,
            bgcolor: "#EAE2DD",
          }}
        />
      </Box>
    </Box>
  );
}