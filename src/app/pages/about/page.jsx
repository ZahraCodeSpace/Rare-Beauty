
import {
  Box,
  Container,
  Typography,
} from "@mui/material";

const mainColor = "#6F0936";

const displayFont = "var(--font-bodoni), Georgia, serif";
const bodyFont = '"Helvetica Neue", Arial, sans-serif';

const images = {
  hero: "https://res.cloudinary.com/p9tvsild/image/upload/v1797173432/AboutUs-Header.jpg",

  founders:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173530/Hero-MandL-About_Us.jpg",

  philosophy:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173553/Banner-AboutUs-V2.jpg",

  gallery: [
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173589/Bronzing_Drops_Cover.jpg",

    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173621/blushes-about-us-carroussel.jpg",

    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173641/HP_Holiday_Social_Feed_7.jpg",
  ],

  values: [
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173664/Values-AboutUs-4.jpg",

    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173682/Values-AboutUs-2.jpg",

    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173701/Values-AboutUs-3.jpg",
  ],
};

const values = [
  {
    number: "01",
    title: "Sensorial & Intuitive",
    subtitle: "Craveable. Intuitive. Made to be used.",
    description:
      "We believe beauty should feel as good as it works. Thoughtful textures, enjoyable formulas and intuitive formats make everyday routines easier and more effortless.",
    image: images.values[0],
  },
  {
    number: "02",
    title: "That Summer Fridays Feeling",
    subtitle: "Warm. Effortless. Connected.",
    description:
      "We believe beauty is also a feeling. Warmth, optimism and the relaxed energy of a perfect summer day inspire the experiences we create.",
    image: images.values[1],
  },
  {
    number: "03",
    title: "Effortlessly Effective",
    subtitle: "Easy. Everyday. Essentials.",
    description:
      "We believe great beauty essentials should have a purpose. Products should fit naturally into your routine without making it complicated.",
    image: images.values[2],
  },
];

const imageSx = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const paragraphSx = {
  fontFamily: bodyFont,
  fontSize: { xs: 14, md: 15 },
  fontWeight: 400,
  lineHeight: { xs: 1.9, md: 2 },
  color: "#75666A",
};

function Eyebrow({ children }) {
  return (
    <Typography
      sx={{
        fontFamily: bodyFont,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.19em",
        color: "#9B6680",
        textTransform: "uppercase",
      }}
    >
      {children}
    </Typography>
  );
}

export default function AboutPage() {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: "#fffdfb",
        color: "#392D31",
        overflow: "hidden",
      }}
    >
      {/* Hero image with centered Our Story title */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
  xs: 300,
  sm: 360,
  md: 430,
  lg: 480,
},
          overflow: "hidden",
          bgcolor: "#DCE9EC",
        }}
      >
        <Box
          component="img"
          src={images.hero}
          alt="Summer Fridays ocean and summer landscape"
          sx={imageSx}
        />

        {/* Subtle overlay for title readability */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.06), rgba(0,0,0,0.2))",
          }}
        />

        <Typography
          component="h1"
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            px: 2,
            textAlign: "center",
            fontFamily: displayFont,
            fontSize: {
              xs: 48,
              sm: 65,
              md: 84,
              lg: 100,
            },
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "0.015em",
            color: "#fff",
            textShadow: "0 3px 22px rgba(0,0,0,0.22)",
          }}
        >
          Our Story
        </Typography>
      </Box>

      {/* Page introduction */}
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
            component="h2"
            sx={{
              fontFamily: displayFont,
              fontSize: {
                xs: 38,
                sm: 48,
                md: 58,
              },
              fontWeight: 400,
              color: mainColor,
              lineHeight: 1.15,
              mt: 2,
              mb: 3,
            }}
          >
            A Story Inspired by Summer
          </Typography>

          <Typography sx={paragraphSx}>
            Inspired by the ease of Southern California,
            Summer Fridays began with a shared love for
            skincare, makeup and effortless everyday beauty.
          </Typography>
        </Box>
      </Container>

      {/* Founders story */}
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            alignItems: "center",
            gap: { xs: 4, md: 8, lg: 11 },
          }}
        >
          <Box
            sx={{
              height: {
                xs: 420,
                sm: 540,
                md: 620,
              },
              overflow: "hidden",
              bgcolor: "#F1E9E7",
            }}
          >
            <Box
              component="img"
              src={images.founders}
              alt="Summer Fridays founders Lauren and Marianna"
              loading="lazy"
              sx={{
                ...imageSx,
                objectPosition: "center",
              }}
            />
          </Box>

          <Box
            sx={{
              maxWidth: 530,
              mx: { xs: "auto", md: 0 },
              px: { xs: 2, md: 0 },
              py: { xs: 2, md: 5 },
            }}
          >
            <Eyebrow>WHERE IT ALL BEGAN</Eyebrow>

            <Typography
              component="h2"
              sx={{
                fontFamily: displayFont,
                fontSize: { xs: 37, md: 49 },
                fontWeight: 400,
                lineHeight: 1.16,
                color: mainColor,
                mt: 2,
                mb: 3,
              }}
            >
              Two Friends. One Shared Vision.
            </Typography>

            <Typography sx={paragraphSx}>
              On the coast of Southern California, two
              friends with a shared passion for skincare
              and makeup imagined a more effortless way
              to approach everyday beauty.
            </Typography>

            <Typography sx={{ ...paragraphSx, mt: 2.5 }}>
              Lauren and Marianna combined their industry
              experience and personal routines to create
              products that could do more without making
              beauty feel complicated.
            </Typography>

            <Typography sx={{ ...paragraphSx, mt: 2.5 }}>
              Their first creation, Jet Lag Mask, brought
              that vision to life. A versatile, multi-purpose
              skincare essential that quickly captured
              the attention of beauty lovers.
            </Typography>

            <Typography
              sx={{
                fontFamily: displayFont,
                fontSize: { xs: 26, md: 31 },
                color: mainColor,
                lineHeight: 1.5,
                mt: 3.5,
              }}
            >
              Fewer steps. Thoughtful essentials.
              More joy in your everyday routine.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Philosophy */}
      <Box
        sx={{
          mt: { xs: 9, md: 13 },
          bgcolor: "#EAF2F3",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            minHeight: { md: 560 },
          }}
        >
          <Box
            sx={{
              minHeight: {
                xs: 330,
                sm: 430,
                md: 560,
              },
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src={images.philosophy}
              alt="Summer Fridays beauty and lifestyle"
              loading="lazy"
              sx={imageSx}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              px: { xs: 3, sm: 6, lg: 10 },
              py: { xs: 7, md: 9 },
            }}
          >
            <Box sx={{ maxWidth: 480 }}>
              <Eyebrow>OUR VISION</Eyebrow>

              <Typography
                component="h2"
                sx={{
                  fontFamily: displayFont,
                  fontSize: { xs: 39, md: 52 },
                  fontWeight: 400,
                  color: mainColor,
                  lineHeight: 1.15,
                  mt: 2,
                  mb: 3,
                }}
              >
                Beauty That Feels Like Summer
              </Typography>

              <Typography sx={paragraphSx}>
                Summer Fridays is inspired by the feeling
                of summer: warm, effortless, optimistic
                and always within reach.
              </Typography>

              <Typography sx={{ ...paragraphSx, mt: 2.5 }}>
                From skincare and hybrid makeup to
                fragrance and body care, our vision
                is to bring ease and a little escape
                into everyday routines.
              </Typography>

              <Typography sx={{ ...paragraphSx, mt: 2.5 }}>
                We believe a beauty routine should be
                something you look forward to, not
                another task on your to-do list.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Editorial image gallery */}
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr 1fr",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 1.5, md: 3 },
            py: { xs: 5, md: 8 },
          }}
        >
          {images.gallery.map((image, index) => (
            <Box
              key={image}
              sx={{
                overflow: "hidden",
                bgcolor: "#EEF0F0",
                height: {
                  xs: index === 2 ? 190 : 220,
                  sm: 310,
                  md: 390,
                },
                gridColumn: {
                  xs: index === 2 ? "1 / -1" : "auto",
                  md: "auto",
                },
              }}
            >
              <Box
                component="img"
                src={image}
                alt={`Summer Fridays beauty collection ${index + 1}`}
                loading="lazy"
                sx={{
                  ...imageSx,
                  transition: "transform 0.6s ease",
                  "&:hover": {
                    transform: "scale(1.025)",
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </Container>

      {/* Our Values */}
      <Container maxWidth="xl">
        <Box
          sx={{
            pt: { xs: 6, md: 9 },
            pb: { xs: 8, md: 12 },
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
                fontFamily: displayFont,
                fontSize: { xs: 49, md: 64 },
                fontWeight: 400,
                color: mainColor,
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
                    bgcolor: "#F0E9E8",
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
                      height: {
                        xs: 340,
                        sm: 370,
                        md: 390,
                      },
                      display: "block",
                      objectFit: "cover",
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
                    fontFamily: displayFont,
                    fontWeight: 400,
                    fontSize: { xs: 29, md: 33 },
                    color: mainColor,
                    mt: 1.5,
                    mb: 1.5,
                  }}
                >
                  {value.title}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#9B6680",
                    letterSpacing: "0.035em",
                    mb: 1.5,
                  }}
                >
                  {value.subtitle}
                </Typography>

                <Typography sx={paragraphSx}>
                  {value.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
