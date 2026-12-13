"use client";

import { Box, Skeleton } from "@mui/material";

export default function ProductDetailsSkeleton() {
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#fff",
        overflow: "hidden",
        "&, & *": {
          boxSizing: "border-box",
        },
      }}
    >
      {/* =====================================
          PRODUCT INFORMATION
      ===================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "44fr 56fr",
          },
          alignItems: "stretch",
          width: "100%",
        }}
      >
        {/* LEFT: GALLERY */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 1fr) 100px",
            },
            gap: {
              xs: 0,
              md: 1.5,
            },
            minWidth: 0,
          }}
        >
          {/* MAIN IMAGE */}

          <Skeleton
            variant="rectangular"
            animation="wave"
            sx={{
              width: "100%",
              aspectRatio: "1.1 / 1",
              bgcolor: "#EEEAE7",
            }}
          />

          {/* DESKTOP THUMBNAILS */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              flexDirection: "column",
              gap: 1,
            }}
          >
            {[1, 2, 3, 4, 5].map((item) => (
              <Skeleton
                key={item}
                variant="rectangular"
                animation="wave"
                sx={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  bgcolor: "#EEEAE7",
                }}
              />
            ))}
          </Box>

          {/* MOBILE THUMBNAILS */}

          <Box
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
              gap: 1,
              py: 1.5,
              overflow: "hidden",
            }}
          >
            {[1, 2, 3, 4, 5].map((item) => (
              <Skeleton
                key={item}
                variant="rectangular"
                animation="wave"
                sx={{
                  flex: "0 0 90px",
                  width: 90,
                  height: 90,
                  bgcolor: "#EEEAE7",
                }}
              />
            ))}
          </Box>
        </Box>

        {/* RIGHT: PRODUCT INFORMATION */}

        <Box
          sx={{
            width: "100%",
            maxWidth: 660,
            justifySelf: "center",
            px: {
              xs: 3,
              sm: 4,
              md: "clamp(20px, 2vw, 34px)",
            },
            py: {
              xs: 3,
              md: 3,
            },
          }}
        >
          {/* BADGE */}

          <Skeleton
            variant="rounded"
            animation="wave"
            width={105}
            height={25}
            sx={{
              bgcolor: "#EAE5E1",
              mb: 2,
              borderRadius: "20px",
            }}
          />

          {/* PRODUCT NAME */}

          <Skeleton
            variant="text"
            animation="wave"
            width="90%"
            height={45}
            sx={{ bgcolor: "#EAE5E1" }}
          />

          <Skeleton
            variant="text"
            animation="wave"
            width="60%"
            height={38}
            sx={{
              bgcolor: "#EAE5E1",
              mt: -1,
            }}
          />

          {/* RATING */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              my: 2,
            }}
          >
            <Skeleton
              variant="rounded"
              animation="wave"
              width={100}
              height={19}
              sx={{ bgcolor: "#EAE5E1" }}
            />

            <Skeleton
              variant="text"
              animation="wave"
              width={75}
              height={19}
              sx={{ bgcolor: "#EAE5E1" }}
            />
          </Box>

          {/* BENEFITS */}

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.8,
              mb: 2,
            }}
          >
            {[85, 105, 100, 90].map((width, index) => (
              <Skeleton
                key={index}
                variant="rounded"
                animation="wave"
                width={width}
                height={26}
                sx={{
                  bgcolor: "#EAE5E1",
                  borderRadius: "5px",
                }}
              />
            ))}
          </Box>

          {/* DESCRIPTION */}

          <Box sx={{ mb: 2 }}>
            <Skeleton
              variant="text"
              animation="wave"
              width="100%"
              height={19}
              sx={{ bgcolor: "#EAE5E1" }}
            />
            <Skeleton
              variant="text"
              animation="wave"
              width="96%"
              height={19}
              sx={{ bgcolor: "#EAE5E1" }}
            />
            <Skeleton
              variant="text"
              animation="wave"
              width="72%"
              height={19}
              sx={{ bgcolor: "#EAE5E1" }}
            />
          </Box>

          {/* SIZE */}

          <Skeleton
            variant="text"
            animation="wave"
            width="30%"
            height={20}
            sx={{
              bgcolor: "#EAE5E1",
              mb: 2,
            }}
          />

          {/* POINTS */}

          <Skeleton
            variant="text"
            animation="wave"
            width="65%"
            height={22}
            sx={{
              bgcolor: "#EAE5E1",
              mb: 2,
            }}
          />

          {/* VARIANTS */}

          <Box
            sx={{
              borderTop: "1px solid #E5E2DE",
              pt: 2,
              mb: 2.5,
            }}
          >
            <Skeleton
              variant="text"
              animation="wave"
              width={145}
              height={20}
              sx={{
                bgcolor: "#EAE5E1",
                mb: 1.5,
              }}
            />

            <Skeleton
              variant="text"
              animation="wave"
              width={85}
              height={18}
              sx={{
                bgcolor: "#EAE5E1",
                mb: 1.5,
              }}
            />

            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                flexWrap: "wrap",
              }}
            >
              {[1, 2, 3, 4, 5].map((item) => (
                <Skeleton
                  key={item}
                  variant="circular"
                  animation="wave"
                  width={40}
                  height={40}
                  sx={{ bgcolor: "#EAE5E1" }}
                />
              ))}
            </Box>
          </Box>

          {/* PRICE */}

          <Box
            sx={{
              borderTop: "1px solid #E5E2DE",
              pt: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
            }}
          >
            <Skeleton
              variant="text"
              animation="wave"
              width={90}
              height={34}
              sx={{ bgcolor: "#EAE5E1" }}
            />
          </Box>

          {/* QUANTITY AND ADD TO BAG */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "88px minmax(0, 1fr)",
              gap: 0.7,
            }}
          >
            <Skeleton
              variant="rounded"
              animation="wave"
              width="100%"
              height={48}
              sx={{
                bgcolor: "#EAE5E1",
                borderRadius: "4px",
              }}
            />

            <Skeleton
              variant="rounded"
              animation="wave"
              width="100%"
              height={48}
              sx={{
                bgcolor: "#DCE5EB",
                borderRadius: "4px",
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* =====================================
          HOW TO USE
      ===================================== */}

      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gridAutoRows: {
            xs: "auto",
            md: "620px",
          },
          gap: 1.5,
          px: {
            xs: 2,
            md: 4,
            lg: 6,
          },
          py: {
            xs: 4,
            md: 5,
          },
        }}
      >
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: "100%",
            aspectRatio: {
              xs: "1 / 1",
              md: "auto",
            },
            height: {
              md: "100%",
            },
            bgcolor: "#EEEAE7",
          }}
        />

        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: "100%",
            aspectRatio: {
              xs: "1 / 1",
              md: "auto",
            },
            height: {
              md: "100%",
            },
            bgcolor: "#EEEAE7",
          }}
        />

        <Box
          sx={{
            minHeight: {
              xs: 300,
              md: 620,
            },
            bgcolor: "#EAF0F4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            px: 4,
            py: 5,
            gap: 2,
          }}
        >
          <Skeleton
            variant="text"
            animation="wave"
            width="75%"
            height={38}
            sx={{ bgcolor: "#D5E0E7" }}
          />

          {[1, 2, 3].map((item) => (
            <Box
              key={item}
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <Skeleton
                variant="text"
                animation="wave"
                width="55%"
                height={27}
                sx={{ bgcolor: "#D5E0E7" }}
              />

              <Skeleton
                variant="text"
                animation="wave"
                width="90%"
                height={20}
                sx={{ bgcolor: "#D5E0E7" }}
              />

              <Skeleton
                variant="text"
                animation="wave"
                width="75%"
                height={20}
                sx={{ bgcolor: "#D5E0E7" }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* =====================================
          KEY INGREDIENTS
      ===================================== */}

      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: {
            xs: 2,
            md: 3,
          },
          px: {
            xs: 2,
            md: 4,
            lg: 6,
          },
          py: {
            xs: 4,
            md: 5,
          },
        }}
      >
        {/* INGREDIENT IMAGE */}

        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            width: "100%",
            aspectRatio: {
              xs: "1 / 1",
              md: "4 / 5",
            },
            maxHeight: {
              md: 760,
            },
            bgcolor: "#EEEAE7",
          }}
        />

        {/* INGREDIENT TEXT */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            px: {
              xs: 3,
              sm: 4,
              md: 5,
              lg: 7,
            },
            py: {
              xs: 4,
              md: 6,
            },
            gap: 2,
          }}
        >
          <Skeleton
            variant="text"
            animation="wave"
            width="65%"
            height={43}
            sx={{
              bgcolor: "#EAE5E1",
              mb: 2,
            }}
          />

          {[1, 2, 3, 4].map((item) => (
            <Box
              key={item}
              sx={{
                width: "100%",
                borderBottom: "1px solid #E5E2DE",
                pb: 2,
              }}
            >
              <Skeleton
                variant="text"
                animation="wave"
                width="75%"
                height={25}
                sx={{ bgcolor: "#EAE5E1" }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}