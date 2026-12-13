
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Box,
  Button,
  Chip,
  Typography,
} from "@mui/material";

import { useCartStore } from "../../store/useCartStore";

const swatchColors = {
  "mocha bonbon": "#B78362",
  "vanilla beige": "#D8C2A3",
  "pink sugar": "#E8AFC4",
  "brown sugar": "#985B43",
  "pink guava": "#D95778",
  "sugar plum": "#84425D",
  vanilla: "#E6D3B0",
  "strawberry soft serve": "#EA9FB5",
  "toasted marshmallow": "#D5B39A",
  "iced coffee": "#815744",
  "hot cocoa": "#674237",
  cherry: "#C32F4D",
  poppy: "#D64A43",
  "sweet mint": "#9DBF9F",
  "pistachio milk": "#A8B987",
  sand: "#D6AE7F",
  clay: "#B97854",
  dune: "#C9974D",
  desert: "#915B3F",
  haze: "#744A3D",
  sienna: "#75463B",
  "soft strawberry": "#D36D7E",
  "pink sunset": "#E78A72",
  "sweet rosé": "#D987A1",
  "toasted terracotta": "#A95E49",
  "dusty rose": "#B36F82",
  "berry spritz": "#963A59",
  "pink guava blush": "#D85F7E",
  sugar: "#C17F8B",
  toffee: "#956044",
  rosé: "#B96679",
  latte: "#89664E",
  pecan: "#86563F",
  cinnamon: "#A04E39",
  espresso: "#49332D",
  brownie: "#704333",
  almond: "#AF7758",
  slipper: "#D4778D",
  rosette: "#A84D6D",
  maple: "#92513D",
  plum: "#703B59",
  mocha: "#79503F",
  "shade 1": "#F0CDB0",
  "shade 2.5": "#E3B18D",
  "shade 5": "#C48660",
  "shade 10": "#805038",
  "pink cloud": "#DF9EB6",
  "rose bud": "#BD6987",
  "bare sand": "#C4A184",
  "warm beige": "#AD7959",
  "blush dreams": "#CE727E",
  "soft mauve": "#99677D",
  "midnight berry": "#66354C",
  "rosewood nights": "#804A4B",
  bronzing: "#AD7044",
  illuminating: "#DDB875",
};

function parseArray(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
}

function parseObject(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      return parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed)
        ? parsed
        : {};
    } catch {
      return {};
    }
  }

  return {};
}

function getSwatchColor(name, index) {
  const normalizedName = String(name).trim().toLowerCase();

  const fallbackColors = [
    "#C96F82",
    "#B98561",
    "#A36B76",
    "#D9A36F",
  ];

  return (
    swatchColors[normalizedName] ||
    fallbackColors[index % fallbackColors.length]
  );
}

function getProductColors(product) {
  if (Array.isArray(product.colors)) {
    return product.colors
      .map((color) =>
        typeof color === "string"
          ? color
          : color?.name || ""
      )
      .filter(Boolean);
  }

  if (typeof product.colors === "string") {
    return product.colors
      .split(",")
      .map((color) => color.trim())
      .filter(Boolean);
  }

  const variants = parseArray(product.variants);

  return variants
    .map((variant) =>
      typeof variant === "string"
        ? variant
        : variant?.name || ""
    )
    .filter(Boolean);
}

function getShadeImage(product, selectedShade) {
  if (!selectedShade) {
    return product.avatar || product.cardImage || "";
  }

  const variants = parseArray(product.variants);

  const selectedVariant = variants.find((variant) => {
    const variantName =
      typeof variant === "string"
        ? variant
        : variant?.name || variant?.title || "";

    return (
      variantName.trim().toLowerCase() ===
      selectedShade.trim().toLowerCase()
    );
  });

  const variantImages = parseObject(product.variantImages);

  const imageFromVariant =
    selectedVariant && typeof selectedVariant === "object"
      ? selectedVariant.image ||
        selectedVariant.mainImage ||
        selectedVariant.imageUrl
      : "";

  const imageFromVariantImages =
    variantImages[selectedShade] ||
    Object.entries(variantImages).find(
      ([name]) =>
        name.trim().toLowerCase() ===
        selectedShade.trim().toLowerCase()
    )?.[1];

  return (
    imageFromVariant ||
    imageFromVariantImages ||
    product.avatar ||
    product.cardImage ||
    ""
  );
}

export default function ProductCard({ product }) {
  const colors = getProductColors(product);

  const [selectedShade, setSelectedShade] = useState(
    product.shade || colors[0] || ""
  );

  const [added, setAdded] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  const currentImage = getShadeImage(product, selectedShade);

  const productUrl = selectedShade
    ? `/products/${product.id}?shade=${encodeURIComponent(selectedShade)}`
    : `/products/${product.id}`;

  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(product.price) || 0);

  const handleAddToBag = () => {
    addItem(product, selectedShade);
    setAdded(true);
  };

  return (
    <Box
      component="article"
      sx={{
        height: "100%",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        bgcolor: "transparent",
        "&:hover .product-card-image": {
          transform: {
            xs: "none",
            md: "scale(1.045)",
          },
        },
      }}
    >
      {/* PRODUCT IMAGE */}

      <Link
        href={productUrl}
        style={{
          display: "block",
          textDecoration: "none",
        }}
      >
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
          {product.badge && (
            <Chip
              label={product.badge}
              size="small"
              sx={{
                position: "absolute",
                zIndex: 2,
                top: { xs: 8, md: 12 },
                left: { xs: 8, md: 12 },
                height: 25,
                borderRadius: 1,
                bgcolor: "#fff",
                color: "#382D2A",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.07em",
                "& .MuiChip-label": {
                  px: 1.3,
                },
              }}
            />
          )}

          <Box
            component="img"
            className="product-card-image"
            src={currentImage}
            alt={`${product.name} ${selectedShade}`}
            loading="lazy"
            sx={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "contain",
              transition: "transform 0.7s cubic-bezier(0.2, 0.65, 0.3, 1)",
            }}
          />
        </Box>
      </Link>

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

        <Box sx={{ minHeight: { xs: 42, md: 48 } }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: "var(--font-geist-sans), Arial, sans-serif",
              fontSize: { xs: 13, sm: 15, md: 16 },
              fontWeight: 650,
              color: "#382D2A",
              lineHeight: 1.45,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.name}
          </Typography>
        </Box>

        {/* SELECTED SHADE */}

        <Box
          sx={{
            height: 23,
            display: "flex",
            alignItems: "center",
          }}
        >
          {selectedShade && (
            <Typography
              sx={{
                fontSize: 11,
                color: "#96746E",
                fontWeight: 500,
                letterSpacing: "0.02em",
              }}
            >
              {selectedShade}
            </Typography>
          )}
        </Box>

        {/* DESCRIPTION */}

        <Box sx={{ minHeight: { xs: 55, md: 56 } }}>
          <Typography
            sx={{
              fontSize: { xs: 10, sm: 12, md: 12 },
              lineHeight: 1.7,
              color: "#766C67",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.description}
          </Typography>
        </Box>

        {/* COLOR SWATCHES */}

        <Box
          sx={{
            height: { xs: 60, sm: 60, md: 36 },
            minHeight: { xs: 60, sm: 60, md: 36 },
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, 28px)",
            alignContent: "center",
            justifyContent: "start",
            columnGap: "2px",
            rowGap: "2px",
            width: "100%",
            minWidth: 0,
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          {colors.map((color, index) => {
            const isSelected =
              selectedShade.toLowerCase() === color.toLowerCase();

            return (
              <Box
                key={color}
                component="button"
                type="button"
                title={color}
                aria-label={`Select ${color}`}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedShade(color);
                  setAdded(false);
                }}
                sx={{
                  appearance: "none",
                  width: 28,
                  height: 28,
                  p: 0,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "none",
                  borderRadius: "50%",
                  bgcolor: "transparent",
                  cursor: "pointer",
                  touchAction: "manipulation",
                  WebkitTapHighlightColor: "transparent",
                  transition: "transform 0.2s ease",
                  "&:hover": {
                    transform: {
                      xs: "none",
                      md: "scale(1.08)",
                    },
                  },
                  "&:focus-visible": {
                    outline: "2px solid #8B6565",
                    outlineOffset: 1,
                  },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    width: 20,
                    height: 20,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: getSwatchColor(color, index),
                    border: isSelected
                      ? "1.5px solid #FFFFFF"
                      : "1px solid rgba(50, 35, 30, 0.18)",
                    boxShadow: isSelected
                      ? "0 0 0 1.5px #765357, 0 2px 5px rgba(0,0,0,0.12)"
                      : "0 1px 3px rgba(0,0,0,0.13)",
                    transition: "all 0.2s ease",
                  }}
                />
              </Box>
            );
          })}
        </Box>

        {/* ADD TO BAG */}

        <Button
          onClick={handleAddToBag}
          fullWidth
          disableElevation
          sx={{
            mt: "auto",
            height: 43,
            minHeight: 43,
            px: 1.5,
            borderRadius: 0,
            bgcolor: added ? "#7C9986" : "#EDE5E1",
            color: added ? "#fff" : "#382D2A",
            display: "flex",
            justifyContent: "space-between",
            gap: 1,
            fontSize: { xs: 9, sm: 10, md: 11 },
            fontWeight: 700,
            letterSpacing: "0.09em",
            transition: "background-color 0.3s ease, color 0.3s ease",
            "&:hover": {
              bgcolor: added ? "#6B8876" : "#382D2A",
              color: "#fff",
            },
          }}
        >
          <span>{added ? "ADDED TO BAG" : "ADD TO BAG"}</span>
          <span>{price}</span>
        </Button>
      </Box>
    </Box>
  );
}
