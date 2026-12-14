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
  line: "rgba(111, 9, 54, 0.23)",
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

const CONNECT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/zahrakh__dev/",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zahrakh-dev/",
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/ZahraCodeSpace",
    external: true,
  },
];

const linkSx = {
  color: COLORS.burgundy,
  textDecoration: "none",
  display: "inline-flex",
  width: "fit-content",
  fontSize: {
    xs: 13,
    md: 14,
    lg: 15,
  },
  lineHeight: 1.55,
  position: "relative",
  transition: "opacity 250ms ease",

  "&::after": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: -4,
    width: 0,
    height: "1px",
    backgroundColor: COLORS.burgundy,
    transition: "width 250ms ease",
  },

  "&:hover": {
    opacity: 0.75,
  },

  "&:hover::after": {
    width: "100%",
  },
};

function FooterLink({ label, href, external = false }) {
  const isEmail = href.startsWith("mailto:");

  if (isEmail) {
    return (
      <Box
        component="a"
        href={href}
        sx={linkSx}
      >
        {label}
      </Box>
    );
  }

  if (external) {
    return (
      <Box
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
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

function FooterColumn({ title, links }) {
  return (
    <Box>
      <Typography
        sx={{
          fontSize: {
            xs: 11,
            md: 12,
          },
          letterSpacing: "1.5px",
          fontWeight: 600,
          mb: 2.5,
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
            xs: 1.5,
            md: 1.8,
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
        overflow: "hidden",
        backgroundColor: COLORS.background,
        color: COLORS.burgundy,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1800px",
          mx: "auto",
          px: {
            xs: 3,
            sm: 4,
            md: 5,
            lg: 7,
          },
          pt: {
            xs: 4,
            md: 5,
            lg: 5.5,
          },
          pb: {
            xs: 3,
            md: 3.5,
          },
        }}
      >
        <Grid
          container
          columnSpacing={{
            xs: 0,
            md: 5,
            lg: 7,
          }}
          rowSpacing={{
            xs: 5,
            md: 0,
          }}
        >
          {/* LEFT: DEVELOPER PROFILE */}

          <Grid size={{ xs: 12, md: 5 }}>
            <Grid
              container
              columnSpacing={{
                xs: 2,
                sm: 3,
              }}
              sx={{
                alignItems: "stretch",
              }}
            >
              {/* PORTRAIT AND SOCIAL ICONS */}

              <Grid size={{ xs: 6, md: 6 }}>
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 320,
                    height: {
                      xs: 320,
                      sm: 360,
                      md: 400,
                      lg: 420,
                    },
                    backgroundColor: "#DFCEC3",
                    border: `1px solid ${COLORS.line}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-bodoni), serif",
                      fontSize: {
                        xs: 48,
                        sm: 58,
                        md: 66,
                      },
                      color: COLORS.burgundy,
                      opacity: 0.7,
                    }}
                  >
                    ZK
                  </Typography>

                  <Typography
                    sx={{
                      position: "absolute",
                      bottom: 12,
                      fontSize: 9,
                      letterSpacing: "2px",
                      color: COLORS.burgundy,
                    }}
                  >
                    YOUR PHOTO
                  </Typography>
                </Box>

                {/* ICONS ONLY — HORIZONTAL ROW */}

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    maxWidth: 320,
                    mt: 2.5,
                    px: {
                      xs: 0,
                      sm: 0.5,
                    },
                    gap: 0.5,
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
                            xs: 33,
                            sm: 39,
                            md: 42,
                          },
                          height: {
                            xs: 33,
                            sm: 39,
                            md: 42,
                          },
                          flexShrink: 0,
                          color: COLORS.burgundy,
                          border: `1px solid ${COLORS.line}`,
                          borderRadius: "50%",
                          transition: "all 250ms ease",

                          "&:hover": {
                            color: COLORS.background,
                            backgroundColor: COLORS.burgundy,
                            borderColor: COLORS.burgundy,
                            transform: "translateY(-3px)",
                          },
                        }}
                      >
                        <Icon
                          sx={{
                            fontSize: {
                              xs: 15,
                              sm: 17,
                              md: 19,
                            },
                          }}
                        />
                      </IconButton>
                    );
                  })}
                </Box>
              </Grid>

              {/* DEVELOPER DETAILS */}

              <Grid size={{ xs: 6, md: 6 }}>
                <Box
                  sx={{
                    minWidth: 0,
                    pl: {
                      xs: 1.5,
                      sm: 2.5,
                      md: 3,
                    },
                    borderLeft: `1px solid ${COLORS.line}`,
                    minHeight: {
                      xs: 320,
                      sm: 360,
                      md: 400,
                      lg: 420,
                    },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: {
                        xs: 8,
                        sm: 9,
                        md: 10,
                      },
                      letterSpacing: {
                        xs: "0.8px",
                        md: "2px",
                      },
                      mb: 2,
                      fontWeight: 500,
                    }}
                  >
                    ABOUT THE DEVELOPER
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "var(--font-bodoni), serif",
                      fontSize: {
                        xs: 27,
                        sm: 35,
                        md: 42,
                        lg: 49,
                      },
                      fontWeight: 500,
                      lineHeight: 0.98,
                      letterSpacing: "-0.5px",
                    }}
                  >
                    ZAHRA
                    <br />
                    KHANZAD.
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1.8,
                      fontSize: {
                        xs: 8,
                        sm: 9,
                        md: 10,
                      },
                      letterSpacing: {
                        xs: "0.5px",
                        md: "1.4px",
                      },
                      fontWeight: 600,
                    }}
                  >
                    FRONT-END DEVELOPER
                  </Typography>

                  <Box
                    sx={{
                      width: 38,
                      height: "2px",
                      backgroundColor: COLORS.burgundy,
                      my: 2,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: {
                        xs: 11,
                        sm: 12,
                        md: 13,
                      },
                      lineHeight: 1.85,
                      color: COLORS.muted,
                    }}
                  >
                    Building thoughtful, responsive digital
                    experiences with creativity and attention
                    to detail.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Grid>

          {/* RIGHT SIDE */}

          <Grid size={{ xs: 12, md: 7 }}>
            {/* PRODUCT SEARCH */}

            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                width: "100%",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-bodoni), serif",
                  fontSize: {
                    xs: 30,
                    sm: 36,
                    md: 40,
                    lg: 44,
                  },
                  letterSpacing: "1px",
                  lineHeight: 1.1,
                  mb: 2,
                }}
              >
                FIND YOUR FAVORITE
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  minHeight: {
                    xs: 48,
                    md: 56,
                  },
                  border: `1px solid ${COLORS.line}`,
                  borderRadius: "40px",
                  overflow: "hidden",
                  backgroundColor: "rgba(255,255,255,0.16)",
                  transition: "border-color 250ms ease",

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
                    px: {
                      xs: 2,
                      md: 3,
                    },

                    "& input": {
                      color: COLORS.burgundy,
                      fontFamily: "var(--font-bodoni), serif",
                      fontSize: {
                        xs: 14,
                        md: 18,
                      },
                    },

                    "& input::placeholder": {
                      color: "#795A65",
                      opacity: 1,
                    },
                  }}
                />

                <Button
                  type="submit"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    minWidth: {
                      xs: 105,
                      sm: 140,
                      md: 155,
                    },
                    px: 2,
                    borderRadius: 0,
                    backgroundColor: COLORS.burgundy,
                    color: COLORS.background,
                    fontSize: {
                      xs: 10,
                      md: 12,
                    },
                    letterSpacing: "1.5px",
                    fontWeight: 500,
                    whiteSpace: "nowrap",

                    "&:hover": {
                      backgroundColor: "#510626",
                    },
                  }}
                >
                  SEARCH
                </Button>
              </Box>
            </Box>

            <Divider
              sx={{
                borderColor: COLORS.line,
                mt: 3,
                mb: 3,
              }}
            />

            {/* THREE COLUMNS */}

            <Grid
              container
              spacing={{
                xs: 2.5,
                sm: 3,
                md: 2.5,
                lg: 3.5,
              }}
            >
              <Grid size={{ xs: 6, sm: 4 }}>
                <FooterColumn
                  title="SHOP"
                  links={SHOP_LINKS}
                />
              </Grid>

              <Grid size={{ xs: 6, sm: 4 }}>
                <FooterColumn
                  title="INFORMATION"
                  links={INFORMATION_LINKS}
                />
              </Grid>

              {/* CONNECT — THE PREVIOUSLY EMPTY COLUMN */}

              <Grid size={{ xs: 6, sm: 4 }}>
                <FooterColumn
                  title="CONNECT"
                  links={CONNECT_LINKS}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* LARGE BRAND WORDMARK */}

        <Box
          sx={{
            mt: {
              xs: 4.5,
              md: 5.5,
              lg: 6,
            },
            pt: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-bodoni), serif",
              fontSize: {
                xs: "12vw",
                sm: "11vw",
                md: "10.5vw",
                lg: "10vw",
              },
              lineHeight: 0.9,
              textAlign: "center",
              whiteSpace: "nowrap",
              fontWeight: 500,
              letterSpacing: {
                xs: "-1.5px",
                md: "-4px",
              },
              color: COLORS.burgundy,
            }}
          >
            RARE BEAUTY
          </Typography>
        </Box>

        {/* COPYRIGHT */}

        <Divider
          sx={{
            borderColor: COLORS.line,
            mt: 2,
            mb: 2,
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Typography
            sx={{
              fontSize: 10,
              letterSpacing: "0.7px",
              textAlign: "center",
            }}
          >
            © 2026 RARE BEAUTY. ALL RIGHTS RESERVED.
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              letterSpacing: "0.7px",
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