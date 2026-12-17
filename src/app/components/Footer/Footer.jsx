
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Box,
  Typography,
  Grid,
  IconButton,
  Divider,
  TextField,
  Button,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const EMAIL = "Zahrakhanezad12@gmail.com";

const COLORS = {
  background: "#F0E8DF",
  burgundy: "#6F0936",
  muted: "#806B6D",
  line: "rgba(111, 9, 54, 0.22)",
};

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/ZahraCodeSpace",
    icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zahrakh-dev/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/zahrakh__dev/",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: EmailOutlinedIcon,
    external: false,
  },
];

const SHOP_LINKS = [
  { label: "Shop All", href: "/shop" },
  { label: "Best Sellers", href: "/shop?category=best-sellers" },
];

const CATEGORY_LINKS = [
  { label: "Skincare", href: "/shop?category=skincare" },
  { label: "Lip Care", href: "/shop?category=lip-care" },
  { label: "Makeup", href: "/shop?category=makeup" },
];

const INFORMATION_LINKS = [
  {
    label: "Contact Us",
    href: `mailto:${EMAIL}?subject=Contact%20Rare%20Beauty`,
  },
  {
    label: "FAQs",
    href: `mailto:${EMAIL}?subject=Product%20Questions`,
  },
  {
    label: "Shipping",
    href: `mailto:${EMAIL}?subject=Shipping%20Question`,
  },
  {
    label: "Returns",
    href: `mailto:${EMAIL}?subject=Returns%20Question`,
  },
];

const linkSx = {
  color: COLORS.muted,
  textDecoration: "none",
  display: "inline-flex",
  width: "fit-content",
  fontSize: {
    xs: 11,
    sm: 12,
    md: 13,
  },
  lineHeight: 1.6,
  transition: "color 200ms ease, transform 200ms ease",

  "&:hover": {
    color: COLORS.burgundy,
    transform: "translateX(3px)",
  },
};

function FooterLink({ label, href }) {
  const isEmail = href.startsWith("mailto:");
  const isExternal = href.startsWith("http");

  if (isEmail || isExternal) {
    return (
      <Box
        component="a"
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        sx={linkSx}
      >
        {label}
      </Box>
    );
  }

  return (
    <Box
      component={Link}
      href={href}
      sx={linkSx}
    >
      {label}
    </Box>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography
        sx={{
          color: COLORS.burgundy,
          fontSize: {
            xs: 9,
            md: 10,
            lg: 11,
          },
          fontWeight: 700,
          letterSpacing: {
            xs: "0.5px",
            md: "1.1px",
          },
          mb: 1.8,
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: {
            xs: 1.2,
            md: 1.5,
          },
        }}
      >
        {links.map((link) => (
          <FooterLink
            key={link.label}
            {...link}
          />
        ))}
      </Box>
    </Box>
  );
}

export default function Footer() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      router.push("/search");
      return;
    }

    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        backgroundColor: COLORS.background,
        color: COLORS.burgundy,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1600,
          mx: "auto",
          px: {
            xs: 3,
            sm: 4,
            md: 6,
            lg: 7,
          },
          pt: {
            xs: 4,
            md: 4.5,
          },
          pb: 2,
        }}
      >
        {/* چیدمان سه‌بخشی فوتر */}

        <Grid
          container
          columnSpacing={{
            xs: 0,
            sm: 3,
            md: 3,
            lg: 3,
          }}
          rowSpacing={{
            xs: 3.5,
            md: 0,
          }}
          sx={{
            alignItems: "center",
          }}
        >
          {/* بخش اول: عکس */}

          <Grid size={{ xs: 12, sm: 4, md: 2.5 }}>
            <Box
              component="img"
              src="/footer/footer.png"
              alt="Zahra"
          sx={{
  width: "100%",
  maxWidth: {
    xs: "100%",
    sm: 260,
  },
  height: {
    xs: 360,
    sm: 310,
    md: 340,
  },
  objectFit: "cover",
  objectPosition: "center center",
  display: "block",
  mx: {
    xs: "auto",
    sm: 0,
  },
  border: `1px solid ${COLORS.line}`,
}}
            />
          </Grid>

          {/* بخش دوم: معرفی شخصی */}

          <Grid size={{ xs: 12, sm: 8, md: 4.5 }}>
            <Box
              sx={{
                height: "100%",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                px: {
                  xs: 0,
                  sm: 1,
                  md: 1.5,
                },
                py: {
                  xs: 0,
                  md: 1,
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  letterSpacing: "1.8px",
                  color: COLORS.muted,
                  fontWeight: 600,
                  mb: 1.5,
                }}
              >
                ABOUT THE DEVELOPER
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-bodoni), serif",
                  fontSize: {
                    xs: 38,
                    sm: 38,
                    md: 43,
                    lg: 48,
                  },
                  lineHeight: 1.02,
                  fontWeight: 500,
                  letterSpacing: "-0.7px",
                  color: COLORS.burgundy,
                }}
              >
                ZAHRA
                <br />
                KHANZAD.
              </Typography>

              <Typography
                sx={{
                  mt: 1.5,
                  fontSize: {
                    xs: 10,
                    md: 11,
                  },
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  color: COLORS.burgundy,
                }}
              >
                FRONT-END DEVELOPER
              </Typography>

              <Box
                sx={{
                  width: 34,
                  height: "1px",
                  backgroundColor: COLORS.burgundy,
                  my: 1.8,
                }}
              />

              <Typography
                sx={{
                  maxWidth: 320,
                  fontSize: {
                    xs: 11,
                    sm: 11,
                    md: 12,
                  },
                  lineHeight: 1.85,
                  color: COLORS.muted,
                }}
              >
                Creating thoughtful, responsive digital
                experiences with creativity and attention
                to detail.
              </Typography>

              {/* آیکون‌های شبکه‌های اجتماعی */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.2,
                  mt: 2.3,
                  flexWrap: "wrap",
                }}
              >
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;

                  return (
                    <IconButton
                      key={social.label}
                      component="a"
                      href={social.href}
                      target={
                        social.external ? "_blank" : undefined
                      }
                      rel={
                        social.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      title={social.label}
                      sx={{
                        width: {
                          xs: 38,
                          md: 40,
                        },
                        height: {
                          xs: 38,
                          md: 40,
                        },
                        color: COLORS.burgundy,
                        border: `1px solid ${COLORS.line}`,
                        borderRadius: "50%",
                        transition: "all 200ms ease",

                        "&:hover": {
                          color: COLORS.background,
                          backgroundColor: COLORS.burgundy,
                          borderColor: COLORS.burgundy,
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <Icon
                        sx={{
                          fontSize: {
                            xs: 18,
                            md: 19,
                          },
                        }}
                      />
                    </IconButton>
                  );
                })}
              </Box>
            </Box>
          </Grid>

          {/* بخش سوم: جست‌وجو و ستون‌های لینک */}

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: {
                  xs: 2.5,
                  md: 2.2,
                },
              }}
            >
              {/* عنوان و جست‌وجوی متصل به صفحه اصلی سرچ */}

              <Box>
                <Typography
                  sx={{
                    fontSize: 9,
                    letterSpacing: "1.5px",
                    color: COLORS.muted,
                    fontWeight: 600,
                    mb: 0.8,
                  }}
                >
                  DISCOVER RARE BEAUTY
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "var(--font-bodoni), serif",
                    fontSize: {
                      xs: 27,
                      sm: 29,
                      md: 28,
                      lg: 33,
                    },
                    lineHeight: 1.1,
                    color: COLORS.burgundy,
                    mb: 1.6,
                  }}
                >
                  Find your favorites.
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSearch}
                  sx={{
                    display: "flex",
                    width: "100%",
                    minHeight: 43,
                    border: `1px solid ${COLORS.line}`,
                    borderRadius: "30px",
                    overflow: "hidden",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    transition: "border-color 200ms ease",

                    "&:focus-within": {
                      borderColor: COLORS.burgundy,
                    },
                  }}
                >
                  <TextField
                    fullWidth
                    variant="standard"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search products by name..."
                    aria-label="Search products by name"
                    slotProps={{
                      input: {
                        disableUnderline: true,
                      },
                    }}
                    sx={{
                      justifyContent: "center",
                      px: 2,

                      "& input": {
                        color: COLORS.burgundy,
                        fontSize: {
                          xs: 11,
                          md: 12,
                        },
                      },

                      "& input::placeholder": {
                        color: COLORS.muted,
                        opacity: 1,
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    aria-label="Search"
                    sx={{
                      minWidth: 46,
                      px: 1,
                      color: COLORS.background,
                      backgroundColor: COLORS.burgundy,
                      borderRadius: 0,

                      "&:hover": {
                        backgroundColor: "#510626",
                      },
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  </Button>
                </Box>
              </Box>

              <Divider
                sx={{
                  borderColor: COLORS.line,
                }}
              />

              {/* سه ستون لینک */}

              <Grid
                container
                width="100%"
                columnSpacing={{
                  xs: 1.5,
                  sm: 2,
                  md: 2,
                  lg: 2.5,
                }}
              >
                <Grid size={{ xs: 4 }}>
                  <FooterLinkGroup
                    title="SHOP"
                    links={SHOP_LINKS}
                  />
                </Grid>

                <Grid size={{ xs: 4 }}>
                  <FooterLinkGroup
                    title="CATEGORIES"
                    links={CATEGORY_LINKS}
                  />
                </Grid>

                <Grid size={{ xs: 4 }}>
                  <FooterLinkGroup
                    title="CUSTOMER CARE"
                    links={INFORMATION_LINKS}
                  />
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>

        {/* جداکننده و کپی‌رایت */}

        <Divider
          sx={{
            borderColor: COLORS.line,
            mt: {
              xs: 3.5,
              md: 3,
            },
            mb: 1.8,
          }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            gap: 1.2,
          }}
        >
          <Typography
            sx={{
              fontSize: 9,
              letterSpacing: "0.5px",
              color: COLORS.muted,
              textAlign: "center",
            }}
          >
            © 2026 RARE BEAUTY. ALL RIGHTS RESERVED.
          </Typography>

          <Typography
            sx={{
              fontSize: 9,
              letterSpacing: "0.5px",
              color: COLORS.muted,
              textAlign: "center",
            }}
          >
            DESIGNED & DEVELOPED BY ZAHRA KHANZAD
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
