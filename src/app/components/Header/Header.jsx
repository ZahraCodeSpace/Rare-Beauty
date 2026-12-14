
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Alert,
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Stack,
  Toolbar,
  Typography,
  Collapse,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import CartDrawer from "../CartDrawer/CartDrawer";
import { useCartStore } from "../../store/useCartStore";

const mainColor = "#6F0936";
const menuFont = '"Helvetica Neue", "Avenir Next", Arial, sans-serif';

const featureImage =
  "https://res.cloudinary.com/p9tvsild/image/upload/v1797168621/Jet-Lag-Overnight-Bundle-Model.jpg";

const giftImage =
  "https://res.cloudinary.com/p9tvsild/image/upload/v1797170381/Holiday-gift-guide-V2.jpg";

const aboutImage =
  "https://res.cloudinary.com/p9tvsild/image/upload/v1797170646/HP-About-Navigation.jpg";

const shopLinks = [
  { title: "SHOP ALL", href: "/shop" },
  { title: "BEST SELLERS", href: "/collections/best-sellers" },
  { title: "SKINCARE", href: "/collections/skincare" },
  { title: "MAKEUP", href: "/collections/makeup" },
  { title: "LIP CARE", href: "/collections/lip-care" },
  { title: "BODY CARE", href: "/collections/body-care" },
  { title: "SETS", href: "/collections/sets" },
  {
    title: "JET LAG™ COLLECTION",
    href: "/collections/jet-lag",
  },
];

const giftLinks = [
  { title: "GIFTS UNDER $25", href: "/shop?maxPrice=25" },
  { title: "GIFTS UNDER $50", href: "/shop?maxPrice=50" },
  { title: "GIFTS UNDER $75", href: "/shop?maxPrice=75" },
  { title: "GIFT SETS", href: "/collections/sets" },
];

const aboutLinks = [
  { title: "OUR STORY", href: "/pages/about" },
  { title: "SUSTAINABILITY", href: "/pages/sustainability" },
  { title: "RECYCLE WITH US", href: "/pages/recycling-program" },
];

const benefitLinks = [
  { title: "Hydrating", href: "/shop?benefit=hydrating" },
  { title: "Moisturizing", href: "/shop?benefit=moisturizing" },
  { title: "Brightening", href: "/shop?benefit=brightening" },
  { title: "Soothing", href: "/shop?benefit=soothing" },
];

const ingredientLinks = [
  {
    title: "Hyaluronic Acid",
    href: "/shop?ingredient=hyaluronic-acid",
  },
  {
    title: "Niacinamide",
    href: "/shop?ingredient=niacinamide",
  },
  {
    title: "Tiger Grass",
    href: "/shop?ingredient=tiger-grass",
  },
  {
    title: "Vitamin C",
    href: "/shop?ingredient=vitamin-c",
  },
];

const otherMenuItems = [
  { title: "Blog", href: "/blogs/blog" },
];

const menuLinkSx = {
  position: "relative",
  display: "inline-block",
  width: "fit-content",
  color: "#49313D",
  fontFamily: menuFont,
  fontSize: { md: 13, lg: 14 },
  fontWeight: 400,
  lineHeight: 1.5,
  letterSpacing: "0.015em",
  textDecoration: "none",
  transition: "color 0.25s ease",

  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: -3,
    width: "0%",
    height: "1px",
    bgcolor: mainColor,
    transition: "width 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
  },

  "&:hover": {
    color: mainColor,
  },

  "&:hover::after": {
    width: "100%",
  },
};

const mobileLinkSx = {
  position: "relative",
  display: "block",
  width: "fit-content",
  py: 1.1,
  color: "#49313D",
  fontFamily: menuFont,
  fontSize: 13,
  letterSpacing: "0.025em",
  textDecoration: "none",
  transition: "color 0.25s ease",

  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: 4,
    width: "0%",
    height: "1px",
    bgcolor: mainColor,
    transition: "width 0.3s ease",
  },

  "&:hover": {
    color: mainColor,
  },

  "&:hover::after": {
    width: "100%",
  },
};

const topMenuButtonSx = {
  position: "relative",
  px: 0,
  minWidth: "auto",
  color: mainColor,
  fontFamily: menuFont,
  fontSize: { md: 15, lg: 16 },
  fontWeight: 500,
  letterSpacing: "0.015em",
  textTransform: "none",
  transition: "color 0.25s ease",

  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: 3,
    width: "0%",
    height: "1px",
    bgcolor: mainColor,
    transition: "width 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
  },

  "&:hover": {
    bgcolor: "transparent",
    color: "#9B315F",
  },

  "&:hover::after": {
    width: "100%",
  },
};

const mobileSectionTitleSx = {
  color: mainColor,
  fontFamily: menuFont,
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  mb: 1.2,
};

function desktopPanelSx(isOpen, maxHeight = 520) {
  return {
    position: "absolute",
    top: "100%",
    left: 0,
    width: "100%",
    bgcolor: "#fffdfb",
    borderTop: "1px solid #f0e5e9",
    boxShadow: "0 15px 35px rgba(65, 26, 43, 0.09)",
    display: { xs: "none", md: "block" },
    zIndex: 10,
    maxHeight: isOpen
      ? `min(${maxHeight}px, calc(100vh - 76px))`
      : "0px",
    opacity: isOpen ? 1 : 0,
    transform: isOpen ? "translateY(0)" : "translateY(-9px)",
    visibility: isOpen ? "visible" : "hidden",
    pointerEvents: isOpen ? "auto" : "none",
    overflowX: "hidden",
    overflowY: isOpen ? "auto" : "hidden",
    transition: `
      max-height 450ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 280ms ease,
      transform 450ms cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0s linear ${isOpen ? "0s" : "450ms"}
    `,
  };
}

/* DESKTOP LINKS */

function DesktopLinks({ items, onNavigate, uppercase = false }) {
  return (
    <Stack
      spacing={{ md: 2, lg: 2.3 }}
      sx={{
        alignItems: "flex-start",
      }}
    >
      {items.map((item) => (
        <Box
          key={item.title}
          component={Link}
          href={item.href}
          onClick={onNavigate}
          sx={{
            ...menuLinkSx,
            color: uppercase ? "#171717" : undefined,
            fontSize: uppercase ? { md: 14, lg: 16 } : undefined,
            fontWeight: uppercase ? 500 : 400,
            letterSpacing: uppercase ? "0.045em" : undefined,
            textTransform: uppercase ? "uppercase" : "none",
          }}
        >
          {item.title}
        </Box>
      ))}
    </Stack>
  );
}

/* MOBILE LINKS */

function MobileLinkList({
  items,
  onNavigate,
  uppercase = false,
}) {
  return (
    <Stack
      spacing={0.25}
      sx={{
        alignItems: "flex-start",
      }}
    >
      {items.map((item) => (
        <Box
          key={item.title}
          component={Link}
          href={item.href}
          onClick={onNavigate}
          sx={{
            ...mobileLinkSx,
            fontSize: uppercase ? 11 : 13,
            fontWeight: uppercase ? 600 : 400,
            letterSpacing: uppercase ? "0.065em" : "0.025em",
            textTransform: uppercase ? "uppercase" : "none",
          }}
        >
          {item.title}
        </Box>
      ))}
    </Stack>
  );
}

/* MOBILE MENU IMAGE */

function MobileMenuImage({ src, alt, position = "center" }) {
  return (
    <Box
      sx={{
        width: "100%",
        height: {
          xs: 185,
          sm: 230,
        },
        overflow: "hidden",
        bgcolor: "#F1EAE7",
        mb: 3,
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        sx={{
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
          objectPosition: position,
        }}
      />
    </Box>
  );
}

/* MOBILE MENU SECTION */

function MobileMenuSection({ title, children, border = true }) {
  return (
    <Box
      sx={{
        py: 2.5,
        borderBottom: border ? "1px solid #eee8e5" : "none",
      }}
    >
      <Typography sx={mobileSectionTitleSx}>
        {title}
      </Typography>

      {children}
    </Box>
  );
}

/* HEADER */

export default function Header() {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  /* CART STORE */

  const cartItems = useCartStore((state) => state.items);
  const notification = useCartStore((state) => state.notification);
  const clearNotification = useCartStore(
    (state) => state.clearNotification
  );

  const itemCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  );

  /* DESKTOP MENU STATES */

  const [shopOpen, setShopOpen] = useState(false);
  const [giftsOpen, setGiftsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  /*
    فقط یک منوی موبایل می‌تواند باز باشد:
    null = همه بسته
    shop = منوی Shop باز
    gifts = منوی Gifts باز
    about = منوی About باز
  */

  const [mobileOpenSection, setMobileOpenSection] = useState(null);

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileOpenSection(null);
  };

  const toggleMobileSection = (section) => {
    setMobileOpenSection((previous) =>
      previous === section ? null : section
    );
  };

  const closeDesktopMenus = () => {
    setShopOpen(false);
    setGiftsOpen(false);
    setAboutOpen(false);
  };

  const showShopMenu = () => {
    setGiftsOpen(false);
    setAboutOpen(false);
    setShopOpen(true);
  };

  const toggleShopMenu = () => {
    setGiftsOpen(false);
    setAboutOpen(false);
    setShopOpen((previous) => !previous);
  };

  const showGiftsMenu = () => {
    setShopOpen(false);
    setAboutOpen(false);
    setGiftsOpen(true);
  };

  const toggleGiftsMenu = () => {
    setShopOpen(false);
    setAboutOpen(false);
    setGiftsOpen((previous) => !previous);
  };

  const showAboutMenu = () => {
    setShopOpen(false);
    setGiftsOpen(false);
    setAboutOpen(true);
  };

  const toggleAboutMenu = () => {
    setShopOpen(false);
    setGiftsOpen(false);
    setAboutOpen((previous) => !previous);
  };

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar + 1,
        width: "100%",
        fontFamily: menuFont,
      }}
    >
      {/* MAIN HEADER */}

      <AppBar
        position="relative"
        onMouseLeave={closeDesktopMenus}
        sx={{
          bgcolor: "#fffdfb",
          color: mainColor,
          boxShadow: "none",
          borderBottom: "1px solid #f0e5e9",
          overflow: "visible",
          fontFamily: menuFont,

          "& .MuiButton-root": {
            fontFamily: menuFont,
          },

          "& .MuiIconButton-root": {
            color: mainColor,
            transition: "color 0.2s ease",

            "&:hover": {
              bgcolor: "transparent",
              color: "#A13C68",
            },
          },
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 76 },
              position: "relative",
              justifyContent: "space-between",
              px: { xs: 1, md: 3, lg: 5 },
            }}
          >
            {/* LEFT SIDE */}

            <Box
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* MOBILE MENU BUTTON */}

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

              {/* DESKTOP NAVIGATION */}

              <Stack
                direction="row"
                spacing={{ md: 2.2, lg: 3.2 }}
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                }}
              >
                <Button
                  onMouseEnter={showShopMenu}
                  onClick={toggleShopMenu}
                  aria-expanded={shopOpen}
                  aria-haspopup="true"
                  sx={topMenuButtonSx}
                >
                  Shop
                </Button>

                <Button
                  onMouseEnter={showGiftsMenu}
                  onClick={toggleGiftsMenu}
                  aria-expanded={giftsOpen}
                  aria-haspopup="true"
                  sx={topMenuButtonSx}
                >
                  Gifts
                </Button>

                <Button
                  onMouseEnter={showAboutMenu}
                  onClick={toggleAboutMenu}
                  aria-expanded={aboutOpen}
                  aria-haspopup="true"
                  sx={topMenuButtonSx}
                >
                  About
                </Button>

                {otherMenuItems.map((item) => (
                  <Button
                    key={item.title}
                    component={Link}
                    href={item.href}
                    onMouseEnter={closeDesktopMenus}
                    sx={topMenuButtonSx}
                  >
                    {item.title}
                  </Button>
                ))}
              </Stack>
            </Box>

            {/* CENTER LOGO */}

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
                fontSize: { xs: 24, md: 33 },
                fontWeight: 500,
                letterSpacing: 0.5,
                whiteSpace: "nowrap",
              }}
            >
              Rare Beauty
            </Typography>

            {/* RIGHT SIDE ICONS */}

            <Stack
              direction="row"
              spacing={{ xs: 0, md: 1 }}
              sx={{
                flex: 1,
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              {/* SEARCH */}

              <IconButton
                disableRipple
                component={Link}
                href="/search"
                aria-label="Search"
              >
                <SearchIcon />
              </IconButton>

              {/* SHOPPING BAG WITH ITEM COUNT */}

              <Badge
                badgeContent={itemCount}
                invisible={itemCount === 0}
                max={99}
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    bgcolor: "#6F0936",
                    color: "#fff",
                    fontSize: 9,
                    fontWeight: 700,
                    minWidth: 17,
                    height: 17,
                    border: "1px solid #fffdfb",
                    top: 5,
                    right: 5,
                  },
                }}
              >
                <IconButton
                  disableRipple
                  onClick={() => setCartOpen(true)}
                  aria-label={`Shopping bag, ${itemCount} items`}
                >
                  <ShoppingBagOutlinedIcon />
                </IconButton>
              </Badge>
            </Stack>
          </Toolbar>
        </Container>

        {/* DESKTOP SHOP MEGA MENU */}

        <Box
          onMouseEnter={showShopMenu}
          role="region"
          aria-label="Shop navigation"
          aria-hidden={!shopOpen}
          sx={desktopPanelSx(shopOpen, 520)}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                md: "1.1fr 0.85fr 1.05fr 2fr",
              },
              minHeight: { md: 460, lg: 500 },
            }}
          >
            <Box
              sx={{
                px: { md: 2.5, lg: 3.5, xl: 5 },
                py: { md: 3.5, lg: 4 },
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: { md: 1.8, lg: 2 },
              }}
            >
              <DesktopLinks
                items={shopLinks}
                onNavigate={closeDesktopMenus}
                uppercase
              />
            </Box>

            <Box
              sx={{
                px: { md: 2, lg: 2.5 },
                py: { md: 3.5, lg: 4 },
              }}
            >
              <Typography sx={mobileSectionTitleSx}>
                BY BENEFIT
              </Typography>

              <DesktopLinks
                items={benefitLinks}
                onNavigate={closeDesktopMenus}
              />
            </Box>

            <Box
              sx={{
                px: { md: 2, lg: 2.5 },
                py: { md: 3.5, lg: 4 },
              }}
            >
              <Typography sx={mobileSectionTitleSx}>
                BY INGREDIENTS
              </Typography>

              <DesktopLinks
                items={ingredientLinks}
                onNavigate={closeDesktopMenus}
              />
            </Box>

            {/* SHOP IMAGE */}

            <Box
              sx={{
                position: "relative",
                minHeight: { md: 460, lg: 500 },
                overflow: "hidden",
                bgcolor: "#eee5e0",
              }}
            >
              <Box
                component="img"
                src={featureImage}
                alt="Jet Lag Overnight Bundle"
                loading="eager"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 35%",
                  display: "block",
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* DESKTOP GIFTS MEGA MENU */}

        <Box
          onMouseEnter={showGiftsMenu}
          role="region"
          aria-label="Gifts navigation"
          aria-hidden={!giftsOpen}
          sx={desktopPanelSx(giftsOpen, 390)}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                md: "36% 64%",
              },
              minHeight: { md: 350, lg: 390 },
            }}
          >
            {/* GIFTS IMAGE */}

            <Box
              sx={{
                position: "relative",
                minHeight: { md: 350, lg: 390 },
                overflow: "hidden",
                bgcolor: "#eee5e0",
              }}
            >
              <Box
                component="img"
                src={giftImage}
                alt="Holiday Gift Guide"
                loading="eager"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </Box>

            <Box
              sx={{
                px: { md: 3.5, lg: 5, xl: 7 },
                py: { md: 3.5, lg: 4.5 },
              }}
            >
              <DesktopLinks
                items={giftLinks}
                onNavigate={closeDesktopMenus}
                uppercase
              />
            </Box>
          </Box>
        </Box>

        {/* DESKTOP ABOUT MEGA MENU */}

        <Box
          onMouseEnter={showAboutMenu}
          role="region"
          aria-label="About navigation"
          aria-hidden={!aboutOpen}
          sx={desktopPanelSx(aboutOpen, 410)}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                md: "36% 64%",
              },
              minHeight: { md: 360, lg: 410 },
            }}
          >
            {/* ABOUT IMAGE */}

            <Box
              sx={{
                position: "relative",
                minHeight: { md: 360, lg: 410 },
                overflow: "hidden",
                bgcolor: "#e7e5df",
              }}
            >
              <Box
                component="img"
                src={aboutImage}
                alt="Summer Fridays About"
                loading="eager"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                }}
              />
            </Box>

            <Box
              sx={{
                px: { md: 3.5, lg: 5, xl: 7 },
                py: { md: 3.5, lg: 4.5 },
              }}
            >
              <DesktopLinks
                items={aboutLinks}
                onNavigate={closeDesktopMenus}
                uppercase
              />
            </Box>
          </Box>
        </Box>
      </AppBar>

      {/* MOBILE DRAWER */}

      <Drawer
        anchor="left"
        open={open}
        onClose={closeMobileMenu}
        transitionDuration={350}
        sx={{
          display: { xs: "block", md: "none" },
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
              fontFamily: menuFont,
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
            px: { xs: 2.5, sm: 3 },
            py: 2.5,
            fontFamily: menuFont,
          }}
        >
          <List disablePadding>
            {/* MOBILE SHOP */}

            <ListItemButton
              disableRipple
              onClick={() => toggleMobileSection("shop")}
              aria-expanded={mobileOpenSection === "shop"}
              aria-controls="mobile-shop-panel"
              sx={{
                color: mainColor,
                py: 2,
                px: 0,
                borderBottom: "1px solid #eee8e5",
                "&:hover": { bgcolor: "transparent" },
              }}
            >
              <ListItemText
                primary="Shop"
                slotProps={{
                  primary: {
                    sx: {
                      fontFamily: menuFont,
                      fontSize: 16,
                      fontWeight: 600,
                      color: mainColor,
                    },
                  },
                }}
              />

              <Typography sx={{ fontSize: 23, fontWeight: 300 }}>
                {mobileOpenSection === "shop" ? "−" : "+"}
              </Typography>
            </ListItemButton>

            <Collapse
              id="mobile-shop-panel"
              in={mobileOpenSection === "shop"}
              timeout={350}
              unmountOnExit
            >
              <Box
                sx={{
                  px: 0.5,
                  pt: 2.5,
                  pb: 3,
                }}
              >
                <MobileMenuImage
                  src={featureImage}
                  alt="Jet Lag Overnight Bundle"
                  position="center 35%"
                />

                <MobileMenuSection title="SHOP">
                  <MobileLinkList
                    items={shopLinks}
                    onNavigate={closeMobileMenu}
                    uppercase
                  />
                </MobileMenuSection>

                <MobileMenuSection title="BY BENEFIT">
                  <MobileLinkList
                    items={benefitLinks}
                    onNavigate={closeMobileMenu}
                  />
                </MobileMenuSection>

                <MobileMenuSection
                  title="BY INGREDIENTS"
                  border={false}
                >
                  <MobileLinkList
                    items={ingredientLinks}
                    onNavigate={closeMobileMenu}
                  />
                </MobileMenuSection>
              </Box>
            </Collapse>

            {/* MOBILE GIFTS */}

            <ListItemButton
              disableRipple
              onClick={() => toggleMobileSection("gifts")}
              aria-expanded={mobileOpenSection === "gifts"}
              aria-controls="mobile-gifts-panel"
              sx={{
                color: mainColor,
                py: 2,
                px: 0,
                borderBottom: "1px solid #eee8e5",
                "&:hover": { bgcolor: "transparent" },
              }}
            >
              <ListItemText
                primary="Gifts"
                slotProps={{
                  primary: {
                    sx: {
                      fontFamily: menuFont,
                      fontSize: 16,
                      fontWeight: 600,
                      color: mainColor,
                    },
                  },
                }}
              />

              <Typography sx={{ fontSize: 23, fontWeight: 300 }}>
                {mobileOpenSection === "gifts" ? "−" : "+"}
              </Typography>
            </ListItemButton>

            <Collapse
              id="mobile-gifts-panel"
              in={mobileOpenSection === "gifts"}
              timeout={350}
              unmountOnExit
            >
              <Box
                sx={{
                  px: 0.5,
                  pt: 2.5,
                  pb: 3,
                }}
              >
                <MobileMenuImage
                  src={giftImage}
                  alt="Holiday Gift Guide"
                />

                <MobileMenuSection
                  title="GIFT GUIDE"
                  border={false}
                >
                  <MobileLinkList
                    items={giftLinks}
                    onNavigate={closeMobileMenu}
                    uppercase
                  />
                </MobileMenuSection>
              </Box>
            </Collapse>

            {/* MOBILE ABOUT */}

            <ListItemButton
              disableRipple
              onClick={() => toggleMobileSection("about")}
              aria-expanded={mobileOpenSection === "about"}
              aria-controls="mobile-about-panel"
              sx={{
                color: mainColor,
                py: 2,
                px: 0,
                borderBottom: "1px solid #eee8e5",
                "&:hover": { bgcolor: "transparent" },
              }}
            >
              <ListItemText
                primary="About"
                slotProps={{
                  primary: {
                    sx: {
                      fontFamily: menuFont,
                      fontSize: 16,
                      fontWeight: 600,
                      color: mainColor,
                    },
                  },
                }}
              />

              <Typography sx={{ fontSize: 23, fontWeight: 300 }}>
                {mobileOpenSection === "about" ? "−" : "+"}
              </Typography>
            </ListItemButton>

            <Collapse
              id="mobile-about-panel"
              in={mobileOpenSection === "about"}
              timeout={350}
              unmountOnExit
            >
              <Box
                sx={{
                  px: 0.5,
                  pt: 2.5,
                  pb: 3,
                }}
              >
                <MobileMenuImage
                  src={aboutImage}
                  alt="Summer Fridays About"
                />

                <MobileMenuSection
                  title="DISCOVER"
                  border={false}
                >
                  <MobileLinkList
                    items={aboutLinks}
                    onNavigate={closeMobileMenu}
                    uppercase
                  />
                </MobileMenuSection>
              </Box>
            </Collapse>

            {/* BLOG */}

            {otherMenuItems.map((item) => (
              <ListItemButton
                key={item.title}
                disableRipple
                component={Link}
                href={item.href}
                onClick={closeMobileMenu}
                sx={{
                  color: mainColor,
                  py: 2,
                  px: 0,
                  borderBottom: "1px solid #eee8e5",
                  "&:hover": {
                    bgcolor: "transparent",
                  },
                }}
              >
                <ListItemText
                  primary={item.title}
                  slotProps={{
                    primary: {
                      sx: {
                        fontFamily: menuFont,
                        fontSize: 16,
                        fontWeight: 600,
                        letterSpacing: "0.01em",
                      },
                    },
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* SHOPPING BAG DRAWER */}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />

      {/* GLOBAL CART NOTIFICATION */}

      <Snackbar
        key={notification?.id || "cart-notification"}
        open={Boolean(notification)}
        autoHideDuration={2600}
        onClose={(_, reason) => {
          if (reason !== "clickaway") {
            clearNotification();
          }
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          onClose={clearNotification}
          severity={
            notification?.message?.toLowerCase().includes("coming")
              ? "info"
              : "success"
          }
          variant="filled"
          sx={{
            bgcolor: "#6F0936",
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.02em",
            boxShadow: "0 5px 20px rgba(65, 26, 43, 0.2)",
            "& .MuiAlert-icon": {
              color: "#fff",
            },
            "& .MuiAlert-action": {
              color: "#fff",
            },
          }}
        >
          {notification?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
