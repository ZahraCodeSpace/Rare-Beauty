
import { Box, Container, Typography } from "@mui/material";
import { notFound } from "next/navigation";

import ProductCard from "../../components/ProductCard/ProductCard";
import ScrollReveal from "../../components/ScrollReveal";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

const COLLECTIONS = {
  "skincare-hybrid-makeup": {
    eyebrow: "BEST-SELLING",
    title: "Skincare + Hybrid Makeup",
    description: "Discover your everyday beauty essentials.",
    productIds: ["4", "6", "7", "8", "13", "16", "17", "19"],
  },

  "eczema-safe-essentials": {
    eyebrow: "SOOTHING",
    title: "Eczema-Safe Essentials",
    description: "Explore soothing skincare essentials.",
    productIds: ["5", "6", "7", "11", "21", "22", "23", "24"],
  },
};

export const dynamic = "force-dynamic";

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = COLLECTIONS[slug];

  if (!collection) {
    notFound();
  }

  let products = [];
  let error = false;

  try {
    const responses = await Promise.all(
      API_URLS.map((url) =>
        fetch(url, {
          cache: "no-store",
        })
      )
    );

    if (responses.some((response) => !response.ok)) {
      throw new Error("Products API request failed");
    }

    const productLists = await Promise.all(
      responses.map((response) => response.json())
    );

    if (productLists.some((list) => !Array.isArray(list))) {
      throw new Error("Invalid products response");
    }

    products = productLists.flat();
  } catch (err) {
    console.error("Collection Products Error:", err);
    error = true;
  }

  const productMap = new Map(
    products.map((product) => [
      String(product.id),
      product,
    ])
  );

  const selectedProducts = collection.productIds
    .map((id) => productMap.get(String(id)))
    .filter(Boolean);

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
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: { xs: 2, md: 2.5 },
            borderBottom: "1px solid #EAE5E1",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "#897873",
                mb: 0.5,
              }}
            >
              {collection.eyebrow}
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontFamily: "var(--font-bodoni), Georgia, serif",
                fontSize: { xs: 27, md: 38 },
                fontWeight: 400,
                lineHeight: 1.2,
                color: "#382D2A",
              }}
            >
              {collection.title}
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: "#897873",
              whiteSpace: "nowrap",
            }}
          >
            {selectedProducts.length} PRODUCTS
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: 13,
            color: "#897873",
            py: 1.5,
          }}
        >
          {collection.description}
        </Typography>

        <Box sx={{ pt: { xs: 1.5, md: 2.5 } }}>
          {error ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography color="error">
                Products could not be loaded.
              </Typography>
            </Box>
          ) : selectedProducts.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography color="text.secondary">
                Products coming soon.
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))",
                  lg: "repeat(4, minmax(0, 1fr))",
                },
                alignItems: "stretch",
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
              }}
            >
              {selectedProducts.map((product, index) => (
                <ScrollReveal
                  key={product.id}
                  delay={(index % 4) * 0.07}
                >
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
