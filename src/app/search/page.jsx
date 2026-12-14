
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  InputBase,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ImageNotSupportedOutlinedIcon from "@mui/icons-material/ImageNotSupportedOutlined";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

const COLORS = {
  background: "#FFFAF7",
  burgundy: "#6F0936",
  text: "#382D2A",
  muted: "#987C76",
  line: "#EDE2DE",
};

const popularSearches = [
  "Lip Butter Balm",
  "Jet Lag Mask",
  "Blush",
  "Flushed Lip Stain",
];

const categories = [
  {
    title: "BEST SELLERS",
    href: "/shop?category=best-sellers",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FMulti-Product-April-26.jpg%3Fv%3D1777582763%26width%3D1000",
  },
  {
    title: "SKINCARE",
    href: "/shop?category=skincare",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FPDP-Collection-Cover-JL-Serum.jpg%3Fv%3D1729028158",
  },
  {
    title: "LIP CARE",
    href: "/shop?category=lip-care",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FLBB-How-To-Use.png%3Fv%3D1747261603%26width%3D750",
  },
  {
    title: "MAKEUP",
    href: "/shop?category=makeup",
    image:
      "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FBlush-Blog-Group.jpg%3Fv%3D1751557495%26width%3D1000",
  },
];

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Shared matching rule:
// search ONLY inside the product name.
function matchesProductName(productName, query) {
  const name = normalize(productName);
  const terms = normalize(query).split(" ").filter(Boolean);

  if (!name || terms.length === 0) {
    return false;
  }

  return terms.every((term) => name.includes(term));
}

function getProductImage(product) {
  return product.avatar || product.cardImage || "";
}

function getProductPrice(product) {
  const rawPrice = product.price;

  if (
    rawPrice === null ||
    rawPrice === undefined ||
    rawPrice === ""
  ) {
    return "";
  }

  const numericPrice = Number(
    String(rawPrice).replace(/[^0-9.]/g, "")
  );

  if (!Number.isFinite(numericPrice)) {
    return String(rawPrice);
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(numericPrice);
}

async function fetchProducts(url) {
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid products response");
  }

  return data;
}

export default function SearchPage() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  // Receive the query sent from the footer.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");

    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, []);

  const closeSearch = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  // Lock background scroll and support Escape.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeSearch();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  // Load products from both APIs.
  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      try {
        const results = await Promise.allSettled(
          API_URLS.map((url) => fetchProducts(url))
        );

        if (!isActive) return;

        const successfulResults = results.filter(
          (result) => result.status === "fulfilled"
        );

        if (successfulResults.length === 0) {
          setProducts([]);
          setApiError(true);
          return;
        }

        const allProducts = successfulResults.flatMap(
          (result) => result.value
        );

        const uniqueProducts = Array.from(
          new Map(
            allProducts.map((product) => [
              String(product.id),
              product,
            ])
          ).values()
        ).sort((a, b) => Number(a.id) - Number(b.id));

        setProducts(uniqueProducts);
        setApiError(false);
      } catch (error) {
        console.error("Search products error:", error);

        if (isActive) {
          setApiError(true);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isActive = false;
    };
  }, []);

  // Same exact search rule used by the footer.
  const filteredProducts = useMemo(() => {
    if (!normalize(query)) {
      return [];
    }

    return products
      .filter((product) =>
        matchesProductName(product.name, query)
      )
      .sort((a, b) => {
        const nameA = normalize(a.name);
        const nameB = normalize(b.name);
        const normalizedQuery = normalize(query);

        if (nameA === normalizedQuery) return -1;
        if (nameB === normalizedQuery) return 1;

        if (nameA.startsWith(normalizedQuery)) return -1;
        if (nameB.startsWith(normalizedQuery)) return 1;

        return Number(a.id) - Number(b.id);
      });
  }, [products, query]);

  const hasQuery = query.trim().length > 0;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        width: "100%",
        height: "100dvh",
        minHeight: "100dvh",
        overflowX: "hidden",
        overflowY: "auto",
        bgcolor: COLORS.background,
        color: COLORS.text,
        fontFamily: "var(--font-geist-sans), Arial, sans-serif",
      }}
    >
      {/* SEARCH HEADER */}

      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 5,
          bgcolor: COLORS.background,
          borderBottom: `1px solid ${COLORS.line}`,
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              height: { xs: 65, md: 82 },
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              px: { xs: 0, md: 2 },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 9, md: 11 },
                color: COLORS.muted,
                letterSpacing: "0.16em",
                fontWeight: 600,
              }}
            >
              DISCOVER
            </Typography>

            <Typography
              component={Link}
              href="/"
              sx={{
                textDecoration: "none",
                fontFamily: "var(--font-bodoni), Georgia, serif",
                fontSize: { xs: 23, md: 31 },
                fontWeight: 500,
                color: COLORS.burgundy,
                whiteSpace: "nowrap",
              }}
            >
              Rare Beauty
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <IconButton
                onClick={closeSearch}
                aria-label="Close search"
                sx={{
                  color: COLORS.burgundy,
                  "&:hover": {
                    bgcolor: "#F1E8E4",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>
        </Container>

        {/* SEARCH INPUT */}

        <Container maxWidth="lg">
          <Box
            sx={{
              pb: { xs: 2.5, md: 3.5 },
              px: { xs: 0, md: 2 },
            }}
          >
            <Box
              sx={{
                height: { xs: 53, md: 62 },
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: { xs: 1.5, md: 2.5 },
                border: "1px solid #9E6F79",
                bgcolor: "#fff",
                transition: "border-color 0.2s ease",

                "&:focus-within": {
                  borderColor: COLORS.burgundy,
                  boxShadow: `0 0 0 1px ${COLORS.burgundy}`,
                },
              }}
            >
              <SearchIcon
                sx={{
                  color: COLORS.burgundy,
                  fontSize: { xs: 22, md: 25 },
                }}
              />

              <InputBase
                fullWidth
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products by name..."
                inputProps={{
                  "aria-label": "Search products by name",
                }}
                sx={{
                  fontSize: { xs: 13, md: 16 },
                  color: COLORS.text,

                  "& input::placeholder": {
                    color: "#A18C85",
                    opacity: 1,
                  },
                }}
              />

              {query && (
                <IconButton
                  size="small"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  sx={{ color: "#8D7771" }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* PAGE CONTENT */}

      <Container
        maxWidth="xl"
        sx={{
          pt: { xs: 3.5, md: 5 },
          pb: { xs: 7, md: 10 },
          px: { xs: 2, sm: 3, md: 5 },
        }}
      >
        {!hasQuery ? (
          <>
            {/* POPULAR SEARCHES */}

            <Box sx={{ mb: { xs: 5, md: 7 } }}>
              <Typography
                sx={{
                  mb: 2.5,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: COLORS.muted,
                }}
              >
                POPULAR SEARCHES
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.2,
                }}
              >
                {popularSearches.map((item) => (
                  <Button
                    key={item}
                    onClick={() => setQuery(item)}
                    variant="outlined"
                    sx={{
                      px: { xs: 1.8, md: 2.5 },
                      py: 1,
                      borderRadius: 0,
                      borderColor: "#DCCBC5",
                      color: COLORS.burgundy,
                      fontSize: { xs: 10, md: 11 },
                      fontWeight: 500,
                      letterSpacing: "0.04em",
                      textTransform: "none",

                      "&:hover": {
                        borderColor: COLORS.burgundy,
                        bgcolor: "#F6ECE9",
                      },
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* CATEGORIES */}

            <Box>
              <Typography
                sx={{
                  mb: 2.5,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: COLORS.muted,
                }}
              >
                EXPLORE CATEGORIES
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    md: "repeat(4, minmax(0, 1fr))",
                  },
                  gap: { xs: 1.5, md: 2.5 },
                }}
              >
                {categories.map((category) => (
                  <Box
                    key={category.title}
                    component={Link}
                    href={category.href}
                    sx={{
                      position: "relative",
                      display: "block",
                      aspectRatio: "0.91 / 1",
                      overflow: "hidden",
                      bgcolor: "#F0E8E3",
                      textDecoration: "none",

                      "&:hover img": {
                        transform: "scale(1.045)",
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                      sx={{
                        width: "100%",
                        height: "100%",
                        display: "block",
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
                        p: { xs: 1.5, md: 2.5 },
                        background:
                          "linear-gradient(transparent 45%, rgba(25,15,15,0.48))",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: { xs: 11, md: 13 },
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                        }}
                      >
                        {category.title}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </>
        ) : (
          <Box sx={{ maxWidth: 950, mx: "auto" }}>
            {/* SEARCH RESULTS */}

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontSize: { xs: 25, md: 34 },
                  fontFamily: "var(--font-bodoni), Georgia, serif",
                  color: COLORS.burgundy,
                }}
              >
                Search Results
              </Typography>

              {!loading && !apiError && (
                <Typography
                  sx={{
                    mt: 0.7,
                    fontSize: 11,
                    color: COLORS.muted,
                    letterSpacing: "0.06em",
                  }}
                >
                  {filteredProducts.length} PRODUCTS FOUND
                </Typography>
              )}
            </Box>

            {loading ? (
              <Box
                sx={{
                  minHeight: 220,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <CircularProgress
                  size={27}
                  sx={{ color: COLORS.burgundy }}
                />

                <Typography sx={{ fontSize: 12, color: COLORS.muted }}>
                  Searching products...
                </Typography>
              </Box>
            ) : apiError ? (
              <Box sx={{ py: 9, textAlign: "center" }}>
                <Typography sx={{ color: COLORS.burgundy, mb: 1 }}>
                  We couldn't load the products.
                </Typography>

                <Typography sx={{ fontSize: 12, color: COLORS.muted }}>
                  Please check your connection and try again.
                </Typography>
              </Box>
            ) : filteredProducts.length > 0 ? (
              <Box sx={{ width: "100%" }}>
                {filteredProducts.map((product) => {
                  const image = getProductImage(product);
                  const price = getProductPrice(product);

                  return (
                    <Box
                      key={product.id}
                      component={Link}
                      href={`/products/${product.id}`}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "76px minmax(0, 1fr) auto",
                          sm: "100px minmax(0, 1fr) auto",
                        },
                        alignItems: "center",
                        gap: { xs: 1.5, sm: 2.5 },
                        py: 1.5,
                        px: { xs: 0.5, sm: 1.5 },
                        borderBottom: `1px solid ${COLORS.line}`,
                        color: "inherit",
                        textDecoration: "none",
                        transition: "background-color 0.2s ease",

                        "&:hover": {
                          bgcolor: "#F7EFEB",
                        },

                        "&:hover .more-details": {
                          color: COLORS.burgundy,
                        },
                      }}
                    >
                      {/* PRODUCT IMAGE */}

                      <Box
                        sx={{
                          width: { xs: 76, sm: 100 },
                          height: { xs: 76, sm: 100 },
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                          bgcolor: "#F2ECE7",
                        }}
                      >
                        {image ? (
                          <Box
                            component="img"
                            src={image}
                            alt={product.name || "Product"}
                            loading="lazy"
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                              display: "block",
                            }}
                          />
                        ) : (
                          <ImageNotSupportedOutlinedIcon
                            sx={{
                              color: "#B99D96",
                              fontSize: 25,
                            }}
                          />
                        )}
                      </Box>

                      {/* PRODUCT NAME */}

                      <Box
                        sx={{
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          gap: 0.7,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: 12, sm: 15 },
                            fontWeight: 600,
                            lineHeight: 1.5,
                            color: COLORS.text,
                          }}
                        >
                          {product.name}
                        </Typography>

                        <Typography
                          className="more-details"
                          sx={{
                            fontSize: 10,
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                            color: COLORS.muted,
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                            transition: "color 0.2s ease",
                          }}
                        >
                          MORE DETAILS
                        </Typography>
                      </Box>

                      {/* PRODUCT PRICE */}

                      <Typography
                        sx={{
                          fontSize: { xs: 12, sm: 14 },
                          fontWeight: 600,
                          color: COLORS.text,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {price}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box sx={{ py: 9, textAlign: "center" }}>
                <SearchIcon
                  sx={{
                    fontSize: 38,
                    color: "#B99D96",
                    mb: 1.5,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 21,
                    color: COLORS.burgundy,
                    mb: 1,
                    fontFamily: "var(--font-bodoni), Georgia, serif",
                  }}
                >
                  No products found
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: COLORS.muted,
                  }}
                >
                  Try another product name.
                </Typography>
              </Box>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
