
"use client";

import Link from "next/link";

import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Typography,
} from "@mui/material";

import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";

import { useCartStore } from "../../store/useCartStore";

/* HELPERS */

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


function getCartItemImage(product, shade) {
  const variants = parseArray(product?.variants);
  const normalizedShade = String(shade || "").trim().toLowerCase();

  const selectedVariant = variants.find((variant) => {
    const name =
      typeof variant === "string"
        ? variant
        : variant?.name || variant?.title || "";

    return name.trim().toLowerCase() === normalizedShade;
  });

  const variantImages = parseObject(product?.variantImages);

  const imageFromVariant =
    selectedVariant && typeof selectedVariant === "object"
      ? selectedVariant.image ||
        selectedVariant.mainImage ||
        selectedVariant.imageUrl ||
        selectedVariant.carouselImage
      : "";

  const imageFromVariantImages =
    variantImages[shade] ||
    Object.entries(variantImages).find(
      ([name]) =>
        name.trim().toLowerCase() === normalizedShade
    )?.[1];

  return (
    imageFromVariant ||
    imageFromVariantImages ||
    product?.avatar ||
    product?.cardImage ||
    ""
  );
}


function getPrice(value) {
  const numericPrice = Number(
    String(value ?? "").replace(/[^0-9.]/g, "")
  );

  return Number.isFinite(numericPrice) ? numericPrice : 0;
}

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

/* CART DRAWER */

export default function CartDrawer({ open, onClose }) {
  const items = useCartStore((state) => state.items);

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const showNotification = useCartStore(
    (state) => state.showNotification
  );

  /* TOTAL ITEMS */

  const itemCount = items.reduce(
    (total, item) => total + Math.max(0, Number(item.quantity) || 0),
    0
  );

  /* SUBTOTAL */

  const subtotal = items.reduce(
    (total, item) =>
      total +
      getPrice(item.product?.price) *
        Math.max(0, Number(item.quantity) || 0),
    0
  );

  const handleCheckout = () => {
    showNotification("Checkout is coming soon.");
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      transitionDuration={320}
      sx={{
        zIndex: (theme) => theme.zIndex.modal + 5,
      }}
      slotProps={{
        paper: {
          sx: {
            width: {
              xs: "100%",
              sm: 420,
              md: 450,
            },
            maxWidth: "100vw",
            height: "100dvh",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            bgcolor: "#FFFAF7",
            color: "#382D2A",
            borderLeft: "1px solid #E9DCD6",
            boxShadow: "-12px 0 35px rgba(49, 26, 34, 0.12)",
            overflow: "hidden",
          },
        },
        backdrop: {
          sx: {
            backgroundColor: "rgba(35, 21, 26, 0.48)",
          },
        },
      }}
    >
      <Box
        sx={{
          height: "100%",
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* DRAWER HEADER */}

        <Box
          sx={{
            minHeight: 70,
            px: { xs: 2, sm: 2.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #EDE2DE",
            bgcolor: "#FFFAF7",
            flexShrink: 0,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
            <Typography
              sx={{
                fontSize: { xs: 13, sm: 14 },
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "#6F0936",
              }}
            >
              YOUR BAG
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                color: "#917770",
                fontWeight: 500,
              }}
            >
              ({itemCount})
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            aria-label="Close shopping bag"
            sx={{
              color: "#6F0936",
              "&:hover": {
                bgcolor: "#F1E8E4",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* CART ITEMS */}

        {items.length > 0 ? (
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              overscrollBehavior: "contain",
              px: { xs: 2, sm: 2.5 },
              py: 1.5,
              "&::-webkit-scrollbar": {
                width: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                bgcolor: "#D8C6BE",
                borderRadius: 5,
              },
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "#A18A82",
                mb: 1.5,
              }}
            >
              {itemCount} ITEMS IN YOUR BAG
            </Typography>

            {items.map((item) => {
              const product = item.product;
              const image = getCartItemImage(product, item.shade);
              const unitPrice = getPrice(product?.price);
              const lineTotal = unitPrice * item.quantity;

              return (
                <Box key={item.key}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "100px minmax(0, 1fr)",
                        sm: "112px minmax(0, 1fr)",
                      },
                      gap: { xs: 1.7, sm: 2 },
                      py: 2.2,
                    }}
                  >
                    {/* PRODUCT IMAGE */}

                    <Box
                      component={Link}
                      href={`/products/${product.id}`}
                      onClick={onClose}
                      sx={{
                        width: "100%",
                        height: { xs: 112, sm: 124 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        bgcolor: "#F2ECE7",
                        textDecoration: "none",
                      }}
                    >
                      {image ? (
                        <Box
                          component="img"
                          src={image}
                          alt={product.name || "Product"}
                          sx={{
                            width: "100%",
                            height: "100%",
                            display: "block",
                            objectFit: "contain",
                          }}
                        />
                      ) : (
                        <ShoppingBagOutlinedIcon
                          sx={{
                            fontSize: 28,
                            color: "#B99D96",
                          }}
                        />
                      )}
                    </Box>

                    {/* PRODUCT DETAILS */}

                    <Box
                      sx={{
                        minWidth: 0,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 1.2,
                      }}
                    >
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Typography
                            component={Link}
                            href={`/products/${product.id}`}
                            onClick={onClose}
                            sx={{
                              color: "#382D2A",
                              textDecoration: "none",
                              fontSize: 13,
                              fontWeight: 650,
                              lineHeight: 1.5,
                              flex: 1,
                              minWidth: 0,
                              "&:hover": {
                                color: "#6F0936",
                              },
                            }}
                          >
                            {product.name}
                          </Typography>

                          <Typography
                            sx={{
                              flexShrink: 0,
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#382D2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {formatPrice(lineTotal)}
                          </Typography>
                        </Box>

                        {item.shade && (
                          <Typography
                            sx={{
                              mt: 0.6,
                              fontSize: 11,
                              color: "#96746E",
                            }}
                          >
                            {item.shade}
                          </Typography>
                        )}

                        <Typography
                          sx={{
                            mt: 0.5,
                            fontSize: 10,
                            color: "#A18A82",
                          }}
                        >
                          {formatPrice(unitPrice)} each
                        </Typography>
                      </Box>

                      {/* QUANTITY AND DELETE */}

                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{
                            height: 34,
                            display: "flex",
                            alignItems: "center",
                            border: "1px solid #DCCBC5",
                            bgcolor: "#fff",
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              decreaseQuantity(item.key)
                            }
                            aria-label="Decrease quantity"
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 0,
                              color: "#6F0936",
                            }}
                          >
                            <RemoveIcon sx={{ fontSize: 15 }} />
                          </IconButton>

                          <Typography
                            sx={{
                              width: 25,
                              textAlign: "center",
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#382D2A",
                            }}
                          >
                            {item.quantity}
                          </Typography>

                          <IconButton
                            size="small"
                            onClick={() =>
                              increaseQuantity(item.key)
                            }
                            aria-label="Increase quantity"
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 0,
                              color: "#6F0936",
                            }}
                          >
                            <AddIcon sx={{ fontSize: 15 }} />
                          </IconButton>
                        </Box>

                        <IconButton
                          size="small"
                          onClick={() => removeItem(item.key)}
                          aria-label="Remove product"
                          title="Remove product"
                          sx={{
                            color: "#9D827B",
                            "&:hover": {
                              color: "#6F0936",
                              bgcolor: "#F2E6E2",
                            },
                          }}
                        >
                          <DeleteOutlineOutlinedIcon
                            sx={{ fontSize: 20 }}
                          />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>

                  <Divider sx={{ borderColor: "#EDE2DE" }} />
                </Box>
              );
            })}
          </Box>
        ) : (
          /* EMPTY CART */

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              px: 4,
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 76,
                height: 76,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #E6D8D2",
                borderRadius: "50%",
                mb: 3,
              }}
            >
              <ShoppingBagOutlinedIcon
                sx={{
                  fontSize: 32,
                  color: "#8E625F",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 23,
                color: "#6F0936",
                mb: 1,
              }}
            >
              Your bag is empty
            </Typography>

            <Typography
              sx={{
                maxWidth: 260,
                fontSize: 12,
                color: "#927C75",
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              Discover your favorites and find something you'll love.
            </Typography>

            <Button
              component={Link}
              href="/shop"
              onClick={onClose}
              variant="contained"
              disableElevation
              sx={{
                width: "100%",
                maxWidth: 240,
                height: 46,
                borderRadius: 0,
                bgcolor: "#6F0936",
                color: "#fff",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                "&:hover": {
                  bgcolor: "#510629",
                },
              }}
            >
              EXPLORE PRODUCTS
            </Button>
          </Box>
        )}

        {/* FIXED CART SUMMARY */}

        {items.length > 0 && (
          <Box
            sx={{
              flexShrink: 0,
              px: { xs: 2, sm: 2.5 },
              pt: 2.2,
              pb: "max(18px, env(safe-area-inset-bottom))",
              bgcolor: "#FFFAF7",
              borderTop: "1px solid #E9DCD6",
              boxShadow: "0 -7px 22px rgba(65, 26, 43, 0.035)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.2,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#6F0936",
                }}
              >
                SUBTOTAL
              </Typography>

              <Typography
                sx={{
                  fontSize: 19,
                  fontWeight: 700,
                  color: "#382D2A",
                }}
              >
                {formatPrice(subtotal)}
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 10,
                color: "#927C75",
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              Shipping and taxes are calculated at checkout.
            </Typography>

            <Button
              fullWidth
              onClick={handleCheckout}
              disableElevation
              sx={{
                height: 49,
                borderRadius: 0,
                bgcolor: "#6F0936",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.15em",
                "&:hover": {
                  bgcolor: "#510629",
                },
              }}
            >
              CHECKOUT
              <Box
                component="span"
                sx={{ ml: "auto", fontSize: 13 }}
              >
                {formatPrice(subtotal)}
              </Box>
            </Button>

            <Button
              fullWidth
              onClick={onClose}
              disableRipple
              sx={{
                mt: 1,
                height: 36,
                color: "#80645E",
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.1em",
                "&:hover": {
                  bgcolor: "transparent",
                  color: "#6F0936",
                },
              }}
            >
              CONTINUE SHOPPING
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
