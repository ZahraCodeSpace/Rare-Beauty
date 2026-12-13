
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Divider,
  Typography,
} from "@mui/material";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

const mainColor = "#6F0936";
const displayFont = "var(--font-bodoni), Georgia, serif";
const bodyFont = '"Helvetica Neue", Arial, sans-serif';

const images = {
  hero: "https://res.cloudinary.com/p9tvsild/image/upload/v1797174140/rh-desktop.jpg",

  products:
    "https://res.cloudinary.com/p9tvsild/image/upload/v1797174160/recycle-faq-v3.jpg",
};

const steps = [
  {
    number: "01",
    title: "Collect",
    description:
      "Gather at least five eligible empty Summer Fridays products.",
  },
  {
    number: "02",
    title: "Request",
    description:
      "Use the button below to request your free shipping label.",
  },
  {
    number: "03",
    title: "Ship",
    description:
      "Pack your empty products and send them in for recycling.",
  },
  {
    number: "04",
    title: "Shop",
    description:
      "Receive a $25 e-gift card by email to use on your next purchase.",
  },
];

const faqItems = [
  {
    question: "What products are eligible for the recycling program?",
    answer:
      "Most primary packaging made of glass, aluminum or mixed materials qualifies. Exclusions include Gentle Reset Daily Exfoliating Pads, Jet Lag Eye Patches, sample sizes and single-use packets. Limited-edition sets count as one item, and all products from the set must be returned together.",
  },
  {
    question: "How should I prepare my products for recycling?",
    answer:
      "Preparation instructions can vary by product. Check the individual product page for the correct recycling instructions.",
  },
  {
    question: "Can I return more than five empty products?",
    answer:
      "Yes. Five is the minimum required for the gift card, and you can send additional empties. The maximum gift-card amount available through the program is $25 per month.",
  },
  {
    question: "How long does it take to receive the e-gift card?",
    answer:
      "The gift card is emailed within 10 business days after your package arrives and the returned products have been verified. It does not expire.",
  },
  {
    question: "Are international customers eligible?",
    answer:
      "The recycling program is currently available only to customers in the continental United States.",
  },
  {
    question: "Can I include products from other brands?",
    answer:
      "Yes. Other brands' empty packaging can be included in your shipment, but those products will not count toward the $25 gift-card reward.",
  },
  {
    question: "How do I receive a return label?",
    answer:
      "Use the button above to open the return portal and request your free label. Return your package within 14 days of receiving the label, before it expires.",
  },
];

const eyebrowSx = {
  fontFamily: bodyFont,
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: "0.19em",
  color: "#9B6680",
  textTransform: "uppercase",
};

const paragraphSx = {
  fontFamily: bodyFont,
  fontSize: { xs: 14, md: 15 },
  fontWeight: 400,
  lineHeight: { xs: 1.9, md: 2 },
  color: "#75666A",
};

function Eyebrow({ children }) {
  return <Typography sx={eyebrowSx}>{children}</Typography>;
}

function RecyclingStep({ number, title, description }) {
  return (
    <Box
      sx={{
        minHeight: { xs: 190, md: 230 },
        px: { xs: 2.5, md: 3 },
        py: { xs: 3.5, md: 4 },
        textAlign: "center",
        bgcolor: "#F5F7F8",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          fontFamily: displayFont,
          fontSize: 34,
          fontWeight: 400,
          color: "#A6B8C2",
          mb: 2,
        }}
      >
        {number}
      </Typography>

      <Typography
        component="h3"
        sx={{
          fontFamily: displayFont,
          fontSize: { xs: 27, md: 30 },
          fontWeight: 400,
          color: mainColor,
          mb: 1.5,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          ...paragraphSx,
          maxWidth: 240,
          fontSize: 13,
        }}
      >
        {description}
      </Typography>
    </Box>
  );
}

export default function RecyclingProgramPage() {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: "#fffdfb",
        color: "#392D31",
        overflow: "hidden",
      }}
    >
      {/* HERO IMAGE WITH TITLE */}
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
          bgcolor: "#DCE6ED",
        }}
      >
        <Box
          component="img"
          src={images.hero}
          alt="Water drops - Summer Fridays recycling program"
          sx={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(20,35,48,0.10), rgba(20,35,48,0.30))",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            textAlign: "center",
            px: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: bodyFont,
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: "#fff",
              mb: 2,
            }}
          >
            SUMMER FRIDAYS
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: displayFont,
              fontSize: {
                xs: 52,
                sm: 68,
                md: 90,
                lg: 105,
              },
              fontWeight: 400,
              lineHeight: 1.05,
              color: "#fff",
              textShadow: "0 2px 20px rgba(0,0,0,0.16)",
            }}
          >
            Recycle with Us
          </Typography>
        </Box>
      </Box>

      {/* INTRODUCTION */}
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            mx: "auto",
            py: { xs: 7, md: 10 },
            px: { xs: 1, md: 3 },
          }}
        >
          <Eyebrow>GIVE YOUR EMPTIES A SECOND LIFE</Eyebrow>

          <Typography
            component="h2"
            sx={{
              fontFamily: displayFont,
              fontSize: {
                xs: 35,
                sm: 43,
                md: 52,
              },
              fontWeight: 400,
              lineHeight: 1.2,
              color: mainColor,
              mt: 2.5,
              mb: 3,
            }}
          >
            A Little Love for Our Planet
          </Typography>

          <Typography
            sx={{
              ...paragraphSx,
              maxWidth: 720,
              mx: "auto",
            }}
          >
            Send back five or more empty Summer Fridays products
            and receive a $25 e-gift card to use on your next
            purchase at SummerFridays.com.*
          </Typography>
        </Box>
      </Container>

      {/* HOW IT WORKS */}
      <Box
        sx={{
          bgcolor: "#fffdfb",
          pb: { xs: 8, md: 11 },
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              textAlign: "center",
              mb: { xs: 4, md: 5 },
            }}
          >
            <Eyebrow>FOUR SIMPLE STEPS</Eyebrow>

            <Typography
              component="h2"
              sx={{
                fontFamily: displayFont,
                fontSize: { xs: 42, md: 58 },
                fontWeight: 400,
                color: mainColor,
                mt: 2,
              }}
            >
              How it Works
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 1fr",
                md: "repeat(4, 1fr)",
              },
              gap: { xs: 1.5, md: 2 },
            }}
          >
            {steps.map((step) => (
              <RecyclingStep
                key={step.number}
                {...step}
              />
            ))}
          </Box>

          {/* SHIPPING LABEL BUTTON */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: { xs: 5, md: 6 },
              px: 2,
            }}
          >
            <Box
              component="a"
              href="https://summerfridays.com/apps/redo/returns-portal/recycle"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: { xs: "100%", sm: 270 },
                minHeight: 52,
                px: 4,
                bgcolor: mainColor,
                border: `1px solid ${mainColor}`,
                color: "#fff",
                fontFamily: bodyFont,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textDecoration: "none",
                textAlign: "center",
                transition: "all 0.25s ease",

                "&:hover": {
                  bgcolor: "transparent",
                  color: mainColor,
                },
              }}
            >
              GET YOUR FREE SHIPPING LABEL
            </Box>
          </Box>

          <Typography
            sx={{
              fontFamily: bodyFont,
              fontSize: 11,
              color: "#98898A",
              textAlign: "center",
              mt: 2.5,
              lineHeight: 1.8,
              px: 2,
            }}
          >
            *The recycling reward is currently available to
            customers in the continental United States only.
          </Typography>
        </Container>
      </Box>

      <Divider sx={{ borderColor: "#EEE7E5" }} />

      {/* PRODUCT IMAGE AND FAQ */}
      <Box
        sx={{
          bgcolor: "#F2F5F7",
          py: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "0.9fr 1.1fr",
              },
              alignItems: "start",
              gap: { xs: 5, md: 8, lg: 11 },
            }}
          >
            {/* PRODUCT IMAGE */}
            <Box
              sx={{
                width: "100%",
                overflow: "hidden",
                bgcolor: "#DDE8F0",
              }}
            >
              <Box
                component="img"
                src={images.products}
                alt="Summer Fridays empty blue product tubes ready for recycling"
                loading="lazy"
                sx={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  objectFit: "cover",
                }}
              />
            </Box>

            {/* FAQ CONTENT */}
            <Box>
              <Eyebrow>FAQ.</Eyebrow>

              <Typography
                component="h2"
                sx={{
                  fontFamily: displayFont,
                  fontSize: {
                    xs: 43,
                    sm: 50,
                    md: 58,
                  },
                  fontWeight: 400,
                  lineHeight: 1.1,
                  color: mainColor,
                  mt: 2,
                  mb: 1.5,
                }}
              >
                For the Curious.
              </Typography>

              <Typography
                sx={{
                  ...paragraphSx,
                  mb: 4,
                }}
              >
                You Asked, We Answered.
              </Typography>

              <Box>
                {faqItems.map((item, index) => (
                  <Accordion
                    key={item.question}
                    disableGutters
                    elevation={0}
                    sx={{
                      bgcolor: "transparent",
                      borderTop:
                        index === 0
                          ? "1px solid #D9DDE0"
                          : "none",
                      borderBottom: "1px solid #D9DDE0",
                      "&::before": {
                        display: "none",
                      },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <ExpandMoreRoundedIcon
                          sx={{
                            color: mainColor,
                            fontSize: 23,
                          }}
                        />
                      }
                      sx={{
                        minHeight: 68,
                        px: 0,
                        "& .MuiAccordionSummary-content": {
                          my: 2,
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: bodyFont,
                          fontSize: { xs: 12, md: 13 },
                          fontWeight: 600,
                          letterSpacing: "0.045em",
                          color: "#51464A",
                          pr: 2,
                          lineHeight: 1.7,
                        }}
                      >
                        {item.question}
                      </Typography>
                    </AccordionSummary>

                    <AccordionDetails
                      sx={{
                        px: 0,
                        pt: 0,
                        pb: 3,
                      }}
                    >
                      <Typography sx={paragraphSx}>
                        {item.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
