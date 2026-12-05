
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  Collapse,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const mainColor = "rgb(111, 9, 54)";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [shopMobileOpen, setShopMobileOpen] = useState(false);

  const menuItems = [
    { title: "CYBER WEEK", href: "/cyber-week" },
    { title: "SHADE FINDER", href: "/shade-finder" },
    { title: "RARE IMPACT", href: "/rare-impact" },
  ];

  const shopCategories = [
    {
      title: "NEW",
      href: "/products/new",
      image: "/images/categories/LATE-FA26-NAVIGATION-NEW.webp",
    },
    {
      title: "BESTSELLERS",
      href: "/products/bestsellers",
      image: "/images/categories/GNAV-SU26-BESTSELLERS.webp",
    },
    {
      title: "FACE",
      href: "/products/face",
      image: "/images/categories/GNAV-SU26-FACE.webp",
    },
    {
      title: "BODY",
      href: "/products/body",
      image: "/images/categories/BFCM26-WEB-NAVIGATION.webp",
    },
    {
      title: "LIP",
      href: "/products/lip",
      image: "/images/categories/GNAV-LIP-FA26-SP-LIP-OIL-STICK.webp",
    },
    {
      title: "EYE",
      href: "/products/eye",
      image:
        "/images/categories/GNAV-SU26-BROW-HARMONY-TINTED-FLEXIBLE-LIFTING-GEL-EYE-COLLECTION-SG.webp",
    },
  ];

  const closeMobileMenu = () => {
    setOpen(false);
    setShopMobileOpen(false);
  };

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar + 1,
        width: "100%",
      }}
    >


      {/* Main header */}
      <AppBar
        position="relative"
        onMouseLeave={() => setShopOpen(false)}
        sx={{
          bgcolor: "#fffdfb",
          color: mainColor,
          boxShadow: "none",
          borderBottom: "1px solid #f1e8e5",
          overflow: "visible",

          "& .MuiIconButton-root": {
            color: mainColor,
            "&:hover": {
              bgcolor: "transparent",
              opacity: 1,
              transform: "none",
            },
          },
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 70 },
              position: "relative",
              justifyContent: "space-between",
              px: { xs: 1, md: 3, lg: 5 },
            }}
          >
            {/* Left side */}
            <Box
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* Mobile menu button */}
              <IconButton
                disableRipple
                onClick={() =>
                  open ? closeMobileMenu() : setOpen(true)
                }
                aria-label={open ? "Close menu" : "Open menu"}
                sx={{
                  display: { xs: "flex", md: "none" },
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </IconButton>

              {/* Desktop navigation */}
              <Stack
                direction="row"
                spacing={{ md: 1, lg: 2 }}
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                }}
              >
                {/* SHOP */}
                <Button
                  onMouseEnter={() => setShopOpen(true)}
                  onClick={() => setShopOpen(true)}
                  sx={{
                    color: mainColor,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    position: "relative",
                    px: 1,

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 4,
                      left: 8,
                      width: shopOpen
                        ? "calc(100% - 16px)"
                        : "0%",
                      height: "1px",
                      bgcolor: mainColor,
                      transition: "width 0.3s ease",
                    },

                    "&:hover": {
                      bgcolor: "transparent",
                    },

                    "&:hover::after": {
                      width: "calc(100% - 16px)",
                    },
                  }}
                >
                  SHOP
                </Button>

                {/* Other navigation items */}
                {menuItems.map((item) => (
                  <Button
                    key={item.title}
                    component={Link}
                    href={item.href}
                    onMouseEnter={() => setShopOpen(false)}
                    sx={{
                      color: mainColor,
                      fontSize: 13,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      position: "relative",
                      px: 1,

                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 4,
                        left: 8,
                        width: "0%",
                        height: "1px",
                        bgcolor: mainColor,
                        transition: "width 0.3s ease",
                      },

                      "&:hover": {
                        bgcolor: "transparent",
                      },

                      "&:hover::after": {
                        width: "calc(100% - 16px)",
                      },
                    }}
                  >
                    {item.title}
                  </Button>
                ))}
              </Stack>
            </Box>

            {/* Center logo */}
            <Typography
              component={Link}
              href="/"
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                color: mainColor,
                textDecoration: "none",
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: { xs: 24, md: 32 },
                fontWeight: 500,
                letterSpacing: 0.5,
                whiteSpace: "nowrap",
              }}
            >
              Rare Beauty
            </Typography>

            {/* Right side icons */}
            <Stack
              direction="row"
              spacing={{ xs: 0, md: 1 }}
              sx={{
                flex: 1,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <IconButton disableRipple aria-label="Search">
                <SearchIcon />
              </IconButton>

              <IconButton
                disableRipple
                aria-label="Account"
                sx={{
                  display: { xs: "none", sm: "flex" },
                }}
              >
                <AccountCircleOutlinedIcon />
              </IconButton>

              <IconButton
                disableRipple
                component={Link}
                href="/cart"
                aria-label="Shopping cart"
              >
                <ShoppingBagOutlinedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>

        {/* Desktop SHOP mega menu */}
        {shopOpen && (
          <Box
            onMouseEnter={() => setShopOpen(true)}
            sx={{
              position: "absolute",
              top: "100%",
              left: 0,
              width: "100%",
              minHeight: "43vh",
              bgcolor: "#fffdfb",
              borderTop: "1px solid #f1e8e5",
              boxShadow: "0 12px 25px rgba(0,0,0,0.07)",
              py: { md: 3, lg: 4 },
              display: { xs: "none", md: "flex" },
              alignItems: "flex-start",
            }}
          >
            <Container maxWidth="xl">
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
                  columnGap: { md: 2, lg: 3, xl: 4 },
                  justifyItems: "center",
                  maxWidth: 1320,
                  mx: "auto",
                }}
              >
                {shopCategories.map((item) => (
                  <Box
                    key={item.title}
                    component={Link}
                    href={item.href}
                    onClick={() => setShopOpen(false)}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      textDecoration: "none",
                      color: mainColor,
                      minWidth: 0,
                      width: "100%",
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: { md: 150, lg: 180, xl: 195 },
                        height: { md: 150, lg: 180, xl: 195 },
                        maxWidth: "100%",
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.25s ease",

                        "&:hover": {
                          transform: "scale(1.05)",
                        },
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: { md: 11, lg: 13 },
                        letterSpacing: 1,
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Container>
          </Box>
        )}
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="left"
        open={open}
        onClose={closeMobileMenu}
        transitionDuration={300}
        sx={{
          display: { xs: "block", md: "none" },

          // Drawer stays below the sticky header.
          zIndex: (theme) => theme.zIndex.appBar,
        }}
        slotProps={{
          paper: {
            sx: {
              position: "fixed",
              top: "64px",
height: "calc(100dvh - 64px)",
              left: 0,
              width: "100vw",
              maxWidth: "100vw",
             
              boxSizing: "border-box",
              borderRadius: 0,
              bgcolor: "#fffdfb",
              color: mainColor,
              boxShadow: "none",
              overflowY: "auto",
            },
          },

          backdrop: {
            sx: {
              top: "64px",
height: "calc(100dvh - 64px)",
            },
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            minHeight: "100%",
            px: 3,
            py: 3,
          }}
        >
          <List disablePadding>
            {/* Mobile SHOP */}
            <ListItemButton
              disableRipple
              onClick={() => setShopMobileOpen(!shopMobileOpen)}
              sx={{
                color: mainColor,
                py: 2,

                "& .MuiListItemText-primary": {
                  display: "inline-block",
                  position: "relative",

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    bottom: -4,
                    width: shopMobileOpen ? "100%" : "0%",
                    height: "1px",
                    bgcolor: mainColor,
                    transition: "width 0.3s ease",
                  },
                },

                "&:hover": {
                  bgcolor: "transparent",
                },

                "&:hover .MuiListItemText-primary::after": {
                  width: "100%",
                },
              }}
            >
              <ListItemText
                primary="SHOP"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 14,
                      letterSpacing: 1,
                    },
                  },
                }}
              />

              <Typography sx={{ fontSize: 22 }}>
                {shopMobileOpen ? "−" : "+"}
              </Typography>
            </ListItemButton>

            {/* Mobile SHOP categories */}
            <Collapse in={shopMobileOpen} timeout="auto" unmountOnExit>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  justifyItems: "center",
                  alignContent: "start",
                  columnGap: 2,
                  rowGap: 4,
                  px: 1,
                  py: 3,
                  minHeight: "48dvh",
                }}
              >
                {shopCategories.map((item) => (
                  <Box
                    key={item.title}
                    component={Link}
                    href={item.href}
                    onClick={closeMobileMenu}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      textDecoration: "none",
                      color: mainColor,
                      width: "100%",
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: "clamp(140px, 42vw, 170px)",
                        height: "clamp(140px, 42vw, 170px)",
                        maxWidth: "100%",
                        borderRadius: "50%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 12,
                        letterSpacing: 1,
                        fontWeight: 500,
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Collapse>

            {/* Other mobile menu items */}
            {menuItems.map((item) => (
              <ListItemButton
                key={item.title}
                disableRipple
                component={Link}
                href={item.href}
                onClick={closeMobileMenu}
                sx={{
                  color: mainColor,
                  py: 2,
                  "&:hover": {
                    bgcolor: "transparent",
                    textDecoration: "underline",
                    textUnderlineOffset: 6,
                  },
                }}
              >
                <ListItemText
                  primary={item.title}
                  slotProps={{
                    primary: {
                      sx: {
                        fontSize: 14,
                        letterSpacing: 1,
                      },
                    },
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
