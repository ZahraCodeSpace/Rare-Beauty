import {
  Box,
  Container,
  Typography,
  Divider,
} from "@mui/material";

const mainColor = "#6F0936";

const displayFont = "var(--font-bodoni), Georgia, serif";
const bodyFont = '"Helvetica Neue", Arial, sans-serif';

const images = {
  hero: "https://res.cloudinary.com/p9tvsild/image/upload/v1797173834/Super_Amino_Gel_Cleanser_-_Goop_5_1.jpg",

  materials:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797173854/Multi-Product-April-26-2.jpg",

  ingredients:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797174092/Blush-Butter-Balm-Dusty-Rose-Model-3.jpg",

  waste:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797174110/recycle_faq_image_v2.jpg",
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

function SustainabilitySection({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  reverse = false,
  background = "#fffdfb",
}) {
  return (
    <Box
      sx={{
        bgcolor: background,
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            alignItems: "center",
            gap: { xs: 0, md: 8, lg: 11 },
            py: { xs: 0, md: 8 },
          }}
        >
          {/* Image */}
          <Box
            sx={{
              order: {
                xs: 0,
                md: reverse ? 2 : 1,
              },
              height: {
                xs: 320,
                sm: 440,
                md: 520,
                lg: 580,
              },
              overflow: "hidden",
              bgcolor: "#F0EBE9",
            }}
          >
            <Box
              component="img"
              src={image}
              alt={imageAlt}
              loading="lazy"
              sx={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
                objectPosition: "center",
                transition: "transform 0.6s ease",

                "&:hover": {
                  transform: "scale(1.02)",
                },
              }}
            />
          </Box>

          {/* Text */}
          <Box
            sx={{
              order: {
                xs: 1,
                md: reverse ? 1 : 2,
              },
              px: { xs: 2, sm: 4, md: 1, lg: 4 },
              py: { xs: 6, md: 5 },
              maxWidth: 540,
              mx: "auto",
            }}
          >
            <Eyebrow>{eyebrow}</Eyebrow>

            <Typography
              component="h2"
              sx={{
                fontFamily: displayFont,
                fontSize: {
                  xs: 37,
                  sm: 43,
                  md: 49,
                  lg: 55,
                },
                fontWeight: 400,
                lineHeight: 1.16,
                color: mainColor,
                mt: 2.5,
                mb: 3,
              }}
            >
              {title}
            </Typography>

            <Typography sx={paragraphSx}>
              {description}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default function SustainabilityPage() {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: "#fffdfb",
        color: "#392D31",
        overflow: "hidden",
      }}
    >
      {/* Hero - Ocean Image */}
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
          bgcolor: "#DCE5E9",
        }}
      >
        <Box
          component="img"
          src={images.hero}
          alt="Ocean and beach view"
          sx={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Image Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.28) 100%)",
          }}
        />

        {/* Hero Title */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
            textAlign: "center",
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: displayFont,
              fontSize: {
                xs: 43,
                sm: 58,
                md: 78,
                lg: 92,
              },
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#FFFFFF",
              textShadow: "0 2px 18px rgba(0,0,0,0.15)",
            }}
          >
            Sustainability + Impact
          </Typography>
        </Box>
      </Box>

      {/* Mindful Product Materials */}
      <SustainabilitySection
        eyebrow="MINDFUL DESIGN"
        title="Mindful Product Materials"
        description="Where possible, Summer Fridays aims to use materials such as aluminum, glass, sugarcane-based plastics and post-consumer recycled plastics. The brand also describes its cartons as using FSC-certified paperboard and environmentally considerate UV inks."
        image={images.materials}
        imageAlt="Summer Fridays product packaging and materials"
      />

      <Divider sx={{ borderColor: "#EEE7E5" }} />

      {/* Conscious Ingredients */}
      <SustainabilitySection
        eyebrow="THOUGHTFUL FORMULAS"
        title="Conscious Ingredients"
        description="Summer Fridays describes its products as vegan and cruelty-free. Its formulas are also presented as being made without parabens, sulfates, phthalates and other ingredients the brand chooses to exclude."
        image={images.ingredients}
        imageAlt="Summer Fridays beauty product and model"
        reverse
        background="#F8F3F0"
      />

      <Divider sx={{ borderColor: "#EEE7E5" }} />

      {/* Reducing Waste - Final Section */}
      <SustainabilitySection
        eyebrow="A MORE MINDFUL FUTURE"
        title="Reducing Waste"
        description="Summer Fridays states that it partners with Pact Collective to support efforts to reduce packaging waste and improve its carbon footprint."
        image={images.waste}
        imageAlt="Summer Fridays packaging and recycling"
      />

    </Box>
  );
}