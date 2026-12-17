
import { Box, Container, Typography } from "@mui/material";

import ProductCard from "../components/ProductCard/ProductCard";
import ScrollReveal from "../components/ScrollReveal";

const API_URLS = [
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products",
  "https://6b14132bfcefbeb981f43a38.mockapi.io/products-extra",
];

export const dynamic = "force-dynamic";

const BENEFIT_LABELS = {
  hydrating: "Hydrating",
  moisturizing: "Moisturizing",
  brightening: "Brightening",
  soothing: "Soothing",
};

const INGREDIENT_LABELS = {
  "hyaluronic-acid": "Hyaluronic Acid",
  niacinamide: "Niacinamide",
  "tiger-grass": "Tiger Grass",
  "vitamin-c": "Vitamin C",
};

const CATEGORY_LABELS = {
  "best-sellers": "Best Sellers",
  skincare: "Skincare",
  "lip-care": "Lip Care",
  makeup: "Makeup",
};

const CATEGORY_EYEBROWS = {
  "best-sellers": "CUSTOMER FAVORITES",
  skincare: "SKINCARE ESSENTIALS",
  "lip-care": "LIP CARE ESSENTIALS",
  makeup: "MAKEUP COLLECTION",
};

const BEST_SELLER_IDS = new Set([
  "15",
  "2",
  "3",
  "5",
  "17",
  "13",
  "12",
  "11",
  "14",
]);

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ");
}

function parseValue(value) {
  if (typeof value !== "string") return value;

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function collectText(value, result = []) {
  const parsed = parseValue(value);

  if (typeof parsed === "string" || typeof parsed === "number") {
    const text = String(parsed).trim();

    if (text && normalize(text) !== "full ingredient list") {
      result.push(text);
    }

    return result;
  }

  if (Array.isArray(parsed)) {
    parsed.forEach((item) => collectText(item, result));
    return result;
  }

  if (parsed && typeof parsed === "object") {
    Object.entries(parsed).forEach(([key, item]) => {
      if (normalize(key) !== "full ingredient list") {
        collectText(item, result);
      }
    });
  }

  return result;
}

function getProductCategory(product) {
  const declaredCategories = [
    product.category,
    product.categories,
    product.productCategory,
    product.productType,
    product.type,
  ]
    .flatMap((value) => collectText(value))
    .map(normalize);

  const declaredText = declaredCategories.join(" ");

  if (/\b(lip care|lipcare|lips)\b/.test(declaredText)) {
    return "lip-care";
  }

  if (
    /\b(makeup|cosmetics)\b/.test(declaredText) &&
    !declaredText.includes("hybrid")
  ) {
    return "makeup";
  }

  if (
    /\b(skincare|skin care)\b/.test(declaredText) &&
    !declaredText.includes("hybrid")
  ) {
    return "skincare";
  }

  const name = normalize(product.name);

  if (
    /\b(lip|lipstick|lipgloss|lip gloss|lip oil|lip stain)\b/.test(name)
  ) {
    return "lip-care";
  }

  if (
    /\b(blush|bronzer|skin tint|tint|foundation|concealer|highlighter|mascara|eyeshadow)\b/.test(name)
  ) {
    return "makeup";
  }

  return "skincare";
}

function matchesCategory(product, category) {
  if (!category) return true;

  if (category === "best-sellers") {
    return BEST_SELLER_IDS.has(String(product.id));
  }

  return getProductCategory(product) === category;
}

function matchesBenefit(product, benefit) {
  if (!benefit) return true;

  const productBenefits = collectText(product.benefits);

  return productBenefits.some(
    (item) => normalize(item) === normalize(benefit)
  );
}

function matchesIngredient(product, ingredient) {
  if (!ingredient) return true;

  const ingredients = collectText(product.keyIngredients);

  return ingredients.some((item) =>
    normalize(item).includes(normalize(ingredient))
  );
}

function getPrice(product) {
  const value = Number(
    String(product.price ?? "").replace(/[^0-9.]/g, "")
  );

  return Number.isFinite(value) ? value : 0;
}

async function fetchProducts(url) {
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Products API error: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid products API response.");
  }

  return data;
}

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;

  const category = params?.category
    ? normalize(params.category).replace(/\s+/g, "-")
    : "";

  const benefit = params?.benefit
    ? normalize(params.benefit)
    : "";

  const ingredient = params?.ingredient
    ? normalize(params.ingredient)
    : "";

  const rawMaxPrice = params?.maxPrice;

  const parsedMaxPrice =
    rawMaxPrice !== undefined && rawMaxPrice !== ""
      ? Number(rawMaxPrice)
      : null;

  const maxPrice =
    parsedMaxPrice !== null &&
    Number.isFinite(parsedMaxPrice) &&
    parsedMaxPrice >= 0
      ? parsedMaxPrice
      : null;

  const results = await Promise.allSettled(
    API_URLS.map((url) => fetchProducts(url))
  );

  const products = results
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value)
    .sort((a, b) => Number(a.id) - Number(b.id));

  const allApisFailed = results.every(
    (result) => result.status === "rejected"
  );

  let filteredProducts = products;

  if (category && CATEGORY_LABELS[category]) {
    filteredProducts = filteredProducts.filter((product) =>
      matchesCategory(product, category)
    );
  }

  if (benefit) {
    filteredProducts = filteredProducts.filter((product) =>
      matchesBenefit(product, benefit)
    );
  }

  if (ingredient) {
    filteredProducts = filteredProducts.filter((product) =>
      matchesIngredient(product, ingredient)
    );
  }

  if (maxPrice !== null) {
    filteredProducts = filteredProducts.filter(
      (product) => getPrice(product) <= maxPrice
    );
  }

  let pageTitle = "Shop All";

  let pageDescription =
    "Discover your everyday skincare and makeup essentials.";

  let eyebrow = "EXPLORE THE COLLECTION";

  if (category && CATEGORY_LABELS[category]) {
    pageTitle = CATEGORY_LABELS[category];
    eyebrow = CATEGORY_EYEBROWS[category];

    const descriptions = {
      "best-sellers":
        "Discover some of our most-loved beauty and skincare essentials.",
      skincare:
        "Explore everyday skincare essentials for your routine.",
      "lip-care":
        "Find your favorite lip care essentials.",
      makeup:
        "Discover complexion and makeup favorites.",
    };

    pageDescription = descriptions[category];
  }

  if (maxPrice !== null) {
    pageTitle = `Gifts Under $${maxPrice}`;
    eyebrow = "THE GIFT EDIT";
    pageDescription =
      "Thoughtful little luxuries, made for gifting.";
  } else if (benefit) {
    pageTitle =
      BENEFIT_LABELS[benefit.replace(/\s+/g, "-")] ||
      benefit.replace(/\b\w/g, (letter) => letter.toUpperCase());

    eyebrow = "THE BENEFITS EDIT";

    pageDescription =
      `Discover products selected for ${pageTitle.toLowerCase()}.`;
  } else if (ingredient) {
    pageTitle =
      INGREDIENT_LABELS[ingredient.replace(/\s+/g, "-")] ||
      ingredient.replace(/\b\w/g, (letter) => letter.toUpperCase());

    eyebrow = "INGREDIENT SPOTLIGHT";

    pageDescription =
      `Explore products featuring ${pageTitle}.`;
  }

  return (
    <Box
      sx={{
        minHeight: "70vh",
        bgcolor: "#fff",
        pt: {
          xs: 3,
          sm: 3.5,
          md: 4,
        },
        pb: {
          xs: 7,
          md: 10,
        },
      }}
    >
      <Container maxWidth="xl">
        {/* COLLECTION HEADER */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 2,
            pb: {
              xs: 2,
              md: 2.5,
            },
            borderBottom: "1px solid rgba(111, 9, 54, 0.22)",
          }}
        >
          {/* LEFT: EYEBROW AND TITLE */}

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: {
                  xs: 9,
                  sm: 10,
                  md: 11,
                },
                fontWeight: 700,
                letterSpacing: "0.17em",
                color: "#A17D75",
                mb: {
                  xs: 0.5,
                  md: 0.8,
                },
              }}
            >
              {eyebrow}
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontFamily:
                  '"Bodoni Moda", "Bodoni Moda Fallback", serif',
               fontSize: {
  xs: 26,
  sm: 32,
  md: 34,
},
                fontWeight: 500,
                color: "#382D2A",
                letterSpacing: "-0.035em",
                lineHeight: 1.1,
              }}
            >
              {pageTitle}
            </Typography>
          </Box>

          {/* RIGHT: PRODUCT COUNT */}

          <Box
            sx={{
              flexShrink: 0,
              textAlign: "right",
              pb: {
                xs: 0.5,
                md: 1,
              },
            }}
          >
            <Typography
              sx={{
                fontSize: {
                  xs: 10,
                  sm: 11,
                  md: 12,
                },
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "#82736E",
                whiteSpace: "nowrap",
              }}
            >
              {filteredProducts.length} PRODUCTS
            </Typography>
          </Box>
        </Box>

        {/* DESCRIPTION UNDER THE DIVIDER */}

        <Typography
          sx={{
            mt: {
              xs: 1.5,
              md: 1.8,
            },
            mb: {
              xs: 3,
              md: 3.5,
            },
            maxWidth: 520,
            fontSize: {
              xs: 11,
              sm: 12,
              md: 13,
            },
            lineHeight: 1.8,
            color: "#82736E",
          }}
        >
          {pageDescription}
        </Typography>

        {/* PRODUCTS */}

        {allApisFailed ? (
          <Box
            sx={{
              py: 10,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: 16,
                color: "#382D2A",
                mb: 1,
              }}
            >
              Something went wrong.
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                color: "#82736E",
              }}
            >
              We couldn't load the products. Please try again later.
            </Typography>
          </Box>
        ) : filteredProducts.length === 0 ? (
          <Box
            sx={{
              py: 10,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: 18,
                color: "#382D2A",
                mb: 1,
              }}
            >
              No products found
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                color: "#82736E",
              }}
            >
              Try exploring another collection.
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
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
                md: 6,
              },
              width: "100%",
            }}
          >
            {filteredProducts.map((product) => (
              <Box
                key={product.id}
                sx={{
                  minWidth: 0,
                  width: "100%",
                }}
              >
                <ScrollReveal>
                  <ProductCard product={product} />
                </ScrollReveal>
              </Box>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}
