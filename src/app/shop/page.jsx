
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  Box,
  Container,
  Typography,
  Button,
  Divider,
} from "@mui/material";

const IMAGES = {
  ocean:
    "https://summerfridays.com/cdn/shop/files/AboutUs-Header.jpg?v=1729285459&width=768",

  founders:
    "https://summerfridays.com/cdn/shop/files/Hero-MandL-About_Us.jpg?v=1794867545&width=1000",

  brand:
    "https://summerfridays.com/cdn/shop/files/Banner-AboutUs-V2.jpg?v=1794867688&width=768",

  valuesOne:
    "https://summerfridays.com/cdn/shop/files/Values-AboutUs-1.jpg?v=1794867685&width=500",

  valuesTwo:
    "https://summerfridays.com/cdn/shop/files/blushes-about-us-carroussel.jpg?v=1757368809&width=500",

  valuesThree:
    "https://summerfridays.com/cdn/shop/files/HP_Holiday_Social_Feed_7.jpg?v=1763761641&width=500",
};

const mainColor = "#6F0936";

const fontDisplay = "var(--font-bodoni), Georgia, serif";

const fontBody = '"Helvetica Neue", Arial, sans-serif';

const OTHER_PAGES = {
  sustainability: {
    eyebrow: "OUR APPROACH",
    title: "Sustainability",
    description:
      "Making thoughtful choices starts with understanding the materials, packaging and everyday decisions behind the products we use.",
    sections: [
      {
        title: "Thoughtful Choices",
        text: "We believe customers should have clear information about the products and packaging they choose.",
      },
      {
        title: "Packaging Awareness",
        text: "Check packaging materials and recycling symbols to understand how each component should be handled.",
      },
      {
        title: "Small Everyday Steps",
        text: "Being mindful of what we use and how we dispose of it is a simple way to build more thoughtful routines.",
      },
    ],
  },

  "recycling-program": {
    eyebrow: "TAKE CARE",
    title: "Recycle With Us",
    description:
      "A little attention to packaging can help make everyday beauty routines more thoughtful.",
    sections: [
      {
        title: "Check the Materials",
        text: "Look at the material and recycling symbols on each packaging component before sorting it.",
      },
      {
        title: "Follow Local Guidelines",
        text: "Recycling rules vary depending on your location. Check your local recycling instructions for the correct way to dispose of each material.",
      },
      {
        title: "Make Informed Choices",
        text: "Separate packaging components when necessary and follow the instructions provided by your local recycling service.",
      },
    ],
  },
};

const values = [
  {
    number: "01",
    title: "Sensorial & Intuitive",
    subtitle: "Beauty that feels effortless.",
    description:
      "We love thoughtful textures, comfortable formulas and easy-to-use products. Every detail should make your daily routine feel simple and enjoyable.",
    image: IMAGES.valuesOne,
    imagePosition: "center",
  },
  {
    number: "02",
    title: "That Summer Feeling",
    subtitle: "Warm. Effortless. Connected.",
    description:
      "Beauty is also about how a moment makes you feel. Our inspiration comes from the warmth, optimism and relaxed feeling of a perfect summer day.",
    image: IMAGES.valuesTwo,
    imagePosition: "center",
  },
  {
    number: "03",
    title: "Effortlessly Effective",
    subtitle: "Easy everyday essentials.",
    description:
      "We believe a good routine does not need to be complicated. Our philosophy is centered on useful essentials that fit naturally into everyday life.",
    image: IMAGES.valuesThree,
    imagePosition: "center",
  },
];

const editorialSx = {
  color: "#75666A",
  fontFamily: fontBody,
  fontSize: { xs: 14, md: 15 },
  lineHeight: { xs: 1.9, md: 2 },
  letterSpacing: "0.005em",
};

const sectionHeadingSx = {
  color: "#392D31",
  fontFamily: fontDisplay,
  fontSize: { xs: 30, md: 43 },
  fontWeight: 400,
  lineHeight: 1.2,
};

function Eyebrow({ children }) {
  return (
    <Typography
      sx={{
        color: "#9B6680",
        fontFamily: fontBody,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </Typography>
  );
}

function AboutPage() {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: "#fffdfb",
        color: "#392D31",
        overflow: "hidden",
      }}
    >
      {/* Ocean Hero */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 190, sm: 260, md: 350 },
          overflow: "hidden",
          bgcolor: "#D7E8ED",
        }}
      >
        <Box
          component="img"
          src={IMAGES.ocean}
          alt="Calm ocean and summer sky"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </Box>

      {/* Page Intro */}
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 7, md: 10 },
            maxWidth: 790,
            mx: "auto",
          }}
        >
          <Eyebrow>THE BRAND</Eyebrow>

          <Typography
            component="h1"
            sx={{
              ...sectionHeadingSx,
              fontSize: { xs: 48, sm: 62, md: 76 },
              mt: 2,
              mb: 3,
            }}
          >
            Our Story
          </Typography>

          <Typography sx={editorialSx}>
            Inspired by the ease of summer and the beauty of everyday
            rituals, our story is about creating products that make
            your daily routine something to look forward to.
          </Typography>
        </Box>
      </Container>

      {/* Founders Story */}
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            alignItems: "center",
            gap: { xs: 4, md: 8, lg: 12 },
          }}
        >
          <Box
            sx={{
              overflow: "hidden",
              bgcolor: "#F0E7E1",
            }}
          >
            <Box
              component="img"
              src={IMAGES.founders}
              alt="Summer Fridays founders"
              loading="lazy"
              sx={{
                width: "100%",
                height: { xs: 420, sm: 550, md: 650 },
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          </Box>

          <Box
            sx={{
              maxWidth: 520,
              mx: { xs: "auto", md: 0 },
              px: { xs: 2, md: 0 },
              py: { xs: 1, md: 4 },
            }}
          >
            <Eyebrow>WHERE IT ALL BEGAN</Eyebrow>

            <Typography
              component="h2"
              sx={{
                ...sectionHeadingSx,
                mt: 2.5,
                mb: 3,
              }}
            >
              A Simpler Approach to Beauty
            </Typography>

            <Typography sx={editorialSx}>
              Inspired by Southern California, Summer Fridays
              began with a shared love for skincare and makeup.
              Two friends imagined a more effortless way to
              approach everyday beauty.
            </Typography>

            <Typography sx={{ ...editorialSx, mt: 2.5 }}>
              Their first creation, Jet Lag Mask, captured the
              idea of a versatile and easy-to-use skincare
              essential. Its launch helped shape the philosophy
              that continues to inspire the brand.
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: mainColor,
                fontFamily: fontDisplay,
                fontSize: { xs: 25, md: 30 },
                lineHeight: 1.4,
              }}
            >
              Fewer steps. Thoughtful essentials. Everyday beauty.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Brand Philosophy */}
      <Box
        sx={{
          mt: { xs: 8, md: 13 },
          bgcolor: "#EAF3F5",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            minHeight: { md: 490 },
          }}
        >
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 300, sm: 420, md: 490 },
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src={IMAGES.brand}
              alt="Summer-inspired skincare lifestyle"
              loading="lazy"
              sx={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: { xs: 3, sm: 6, lg: 10 },
              py: { xs: 7, md: 8 },
            }}
          >
            <Box sx={{ maxWidth: 470 }}>
              <Eyebrow>OUR PHILOSOPHY</Eyebrow>

              <Typography
                component="h2"
                sx={{
                  ...sectionHeadingSx,
                  mt: 2.5,
                  mb: 3,
                }}
              >
                Beauty That Fits Your Everyday
              </Typography>

              <Typography sx={editorialSx}>
                We take inspiration from the feeling of summer:
                warm, optimistic, relaxed and full of possibility.
              </Typography>

              <Typography sx={{ ...editorialSx, mt: 2.5 }}>
                From skincare and hybrid makeup to fragrance and
                body care, our vision is to make everyday routines
                feel intuitive, enjoyable and easy to return to.
              </Typography>

              <Typography sx={{ ...editorialSx, mt: 2.5 }}>
                Because a beauty routine should be more than
                another task. It should be a moment you look
                forward to.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Values */}
      <Container maxWidth="xl">
        <Box
          sx={{
            pt: { xs: 9, md: 13 },
            pb: { xs: 7, md: 10 },
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 600,
              mx: "auto",
              mb: { xs: 5, md: 8 },
            }}
          >
            <Eyebrow>WHAT WE BELIEVE</Eyebrow>

            <Typography
              component="h2"
              sx={{
                ...sectionHeadingSx,
                fontSize: { xs: 42, md: 58 },
                mt: 2,
              }}
            >
              Our Values
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              },
              gap: { xs: 5, md: 3, lg: 4 },
            }}
          >
            {values.map((value) => (
              <Box key={value.number}>
                <Box
                  sx={{
                    overflow: "hidden",
                    bgcolor: "#F1E9E7",
                    mb: 3,
                  }}
                >
                  <Box
                    component="img"
                    src={value.image}
                    alt={value.title}
                    loading="lazy"
                    sx={{
                      width: "100%",
                      height: { xs: 330, md: 390 },
                      display: "block",
                      objectFit: "cover",
                      objectPosition: value.imagePosition,
                      transition: "transform 0.6s ease",

                      "&:hover": {
                        transform: "scale(1.025)",
                      },
                    }}
                  />
                </Box>

                <Eyebrow>VALUE {value.number}</Eyebrow>

                <Typography
                  component="h3"
                  sx={{
                    fontFamily: fontDisplay,
                    fontWeight: 400,
                    fontSize: { xs: 27, md: 31 },
                    color: mainColor,
                    mt: 1.5,
                    mb: 1,
                  }}
                >
                  {value.title}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: fontBody,
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#9B6680",
                    letterSpacing: "0.025em",
                    mb: 1.5,
                  }}
                >
                  {value.subtitle}
                </Typography>

                <Typography sx={editorialSx}>
                  {value.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      {/* Press */}
      <Box
        sx={{
          bgcolor: "#F5F0ED",
          py: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center" }}>
            <Eyebrow>IN THE SPOTLIGHT</Eyebrow>

            <Typography
              component="h2"
              sx={{
                ...sectionHeadingSx,
                mt: 2,
                mb: 5,
              }}
            >
              Featured in the Press
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 2,
              }}
            >
              {["Byrdie", "Vogue Business", "Forbes"].map(
                (publication) => (
                  <Box
                    key={publication}
                    sx={{
                      borderTop: "1px solid #DCCED0",
                      borderBottom: "1px solid #DCCED0",
                      py: 3,
                    }}
                  >
                    <Typography
                      sx={{
                        color: mainColor,
                        fontFamily: fontDisplay,
                        fontSize: { xs: 26, md: 33 },
                      }}
                    >
                      {publication}
                    </Typography>
                  </Box>
                )
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Bottom CTA */}
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 8, md: 11 },
          }}
        >
          <Typography
            sx={{
              color: mainColor,
              fontFamily: fontDisplay,
              fontSize: { xs: 34, md: 48 },
              mb: 3,
            }}
          >
            Make Everyday Feel Special
          </Typography>

          <Button
            component={Link}
            href="/shop"
            variant="outlined"
            sx={{
              minWidth: 190,
              minHeight: 46,
              borderRadius: 0,
              borderColor: mainColor,
              color: mainColor,
              fontFamily: fontBody,
              fontSize: 11,
              letterSpacing: "0.13em",
              fontWeight: 600,
              "&:hover": {
                bgcolor: mainColor,
                color: "#fff",
                borderColor: mainColor,
              },
            }}
          >
            EXPLORE SHOP
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

function OtherInformationPage({ page }) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "#fffdfb",
        color: "#392D31",
        py: { xs: 8, md: 13 },
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 760,
            mx: "auto",
            mb: { xs: 7, md: 10 },
          }}
        >
          <Eyebrow>{page.eyebrow}</Eyebrow>

          <Typography
            component="h1"
            sx={{
              ...sectionHeadingSx,
              fontSize: { xs: 48, sm: 60, md: 76 },
              mt: 2,
              mb: 3,
            }}
          >
            {page.title}
          </Typography>

          <Typography sx={editorialSx}>
            {page.description}
          </Typography>
        </Box>

        <Divider sx={{ borderColor: "#EDE4E7", mb: 4 }} />

        {page.sections.map((section, index) => (
          <Box
            key={section.title}
            sx={{
              py: { xs: 3, md: 4 },
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "200px 1fr",
              },
              gap: { xs: 1.5, md: 5 },
            }}
          >
            <Typography
              sx={{
                fontFamily: fontDisplay,
                fontSize: 27,
                color: mainColor,
              }}
            >
              {section.title}
            </Typography>

            <Typography sx={editorialSx}>
              {section.text}
            </Typography>
          </Box>
        ))}

        <Divider sx={{ borderColor: "#EDE4E7", mt: 3 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 6,
          }}
        >
          <Button
            component={Link}
            href="/shop"
            variant="outlined"
            sx={{
              minWidth: 180,
              minHeight: 46,
              borderRadius: 0,
              borderColor: mainColor,
              color: mainColor,
              fontFamily: fontBody,
              fontSize: 11,
              letterSpacing: "0.12em",
              fontWeight: 600,
              "&:hover": {
                bgcolor: mainColor,
                color: "#fff",
                borderColor: mainColor,
              },
            }}
          >
            EXPLORE SHOP
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default async function InformationPage({ params }) {
  const { slug } = await params;

  if (slug === "about") {
    return <AboutPage />;
  }

  const page = OTHER_PAGES[slug];

  if (!page) {
    notFound();
  }

  return <OtherInformationPage page={page} />;
}
