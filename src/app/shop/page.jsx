
import { Box, Container, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard/ProductCard";
import ScrollReveal from "../components/ScrollReveal";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

export default async function ShopPage() {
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
      throw new Error("One or more product APIs failed to load");
    }

    const productLists = await Promise.all(
      responses.map((response) => response.json())
    );

    if (productLists.some((list) => !Array.isArray(list))) {
      throw new Error("Products response is not an array");
    }

    products = productLists
      .flat()
      .sort((a, b) => Number(a.id) - Number(b.id));
  } catch (err) {
    console.error("Products Fetch Error:", err);
    error = true;
  }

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
        {/* Shop Heading */}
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

          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: "#897873",
            }}
          >
            {products.length} PRODUCTS
          </Typography>
        </Box>

        {/* Products */}
        <Box sx={{ pt: { xs: 2.5, md: 3.5 } }}>
          {error ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography color="error">
                Products could not be loaded.
              </Typography>
            </Box>
          ) : products.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography color="text.secondary">
                No products found.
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
              {products.map((product, index) => (
                <ScrollReveal
                  key={product.id}
                  delay={(index % 4) * 0.07}
                >
                  <ProductCard
                    product={product}
                  />
                </ScrollReveal>
              ))}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
