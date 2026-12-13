
"use client";

import {
  Box,
  Container,
  Typography,
} from "@mui/material";

const mainColor = "#6F0936";
const bodyFont = '"Helvetica Neue", "Avenir Next", Arial, sans-serif';

const heroImage =
  "https://res.cloudinary.com/p9tvsild/image/upload/v1797175301/Body-Desktop_HP.jpg";

/* Cloudinary Fetch URLs */
const images = {
  shadeDrops:
    "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FShadeDrops_8-US.jpg%3Fv%3D1776463729%26width%3D1000",

  skinimalism:
    "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FHP-Shop-All-Navigation.jpg%3Fv%3D1756327865%26width%3D1000",

  eyePatches:
    "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FJLEP-HP-Steph.jpg%3Fv%3D1774548705%26width%3D1000",

  bronzer:
    "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Ffiles%2FBronzer_Routine.jpg%3Fv%3D1778195859%26width%3D1000",

  sunlitVanilla:
    "https://res.cloudinary.com/p9tvsild/image/fetch/f_auto,q_auto/https%3A%2F%2Fsummerfridays.com%2Fcdn%2Fshop%2Farticles%2FSunlit-Vanilla-3.jpg%3Fv%3D1772647435%26width%3D1000",
};

const articles = {
  featured: [
    {
      category: "Products",
      title: "Everything You Need to Know About Flushed Lip Stain",
      image:
        "https://res.cloudinary.com/p9tvsild/image/upload/v1797175735/653b8582c7634a35b5239d13def2ff92.thumbnail.0000000000.jpg.jpg",
      href: "https://summerfridays.com/blogs/blog/everything-you-need-to-know-about-flushed-lip-stain",
    },
    {
      category: "Routines",
      title:
        "The Hydrating Lip Routine Made For Wherever Summer Takes You",
      image:
        "https://res.cloudinary.com/p9tvsild/image/upload/v1797175767/0b1f47c544774b19a7fbea97e45749ce.thumbnail.0000000000.jpg",
      href: "https://summerfridays.com/blogs/blog/the-hydrating-lip-routine-made-for-wherever-summer-takes-you",
    },
  ],

  editorial: [
    {
      category: "Products",
      title: "Introducing the Body Collection",
      image: heroImage,
      href: "https://summerfridays.com/blogs/blog/introducing-the-body-collection",
    },
    {
      category: "Products",
      title:
        "New + Upgraded: ShadeDrops SPF 50 Mineral Milk Sunscreen",
      image: images.shadeDrops,
      href: "https://summerfridays.com/blogs/blog/new-upgraded-shadedrops-spf-50-mineral-milk-sunscreen",
    },
    {
      category: "Routines",
      title: "What You Need to Know About the Skinimalism Trend",
      image: images.skinimalism,
      href: "https://summerfridays.com/blogs/blog/what-you-need-to-know-about-the-skinimalism-trend",
    },
    {
      category: "Routines",
      title: "Why You Need Eye Patches in Your Routine",
      image: images.eyePatches,
      href: "https://summerfridays.com/blogs/blog/why-you-need-eye-patches-in-your-routine",
    },
  ],

  latest: [
    {
      category: "Products",
      title:
        "Meet Bronzer Butter Balm—Your Sun-Kissed Skin Essential",
      image: images.bronzer,
      href: "https://summerfridays.com/blogs/blog/meet-bronzer-butter-balm-your-sun-kissed-skin-essential",
    },
    {
      category: "Products",
      title: "Introducing Sunlit Vanilla™ Eau de Parfum",
      image: images.sunlitVanilla,
      href: "https://summerfridays.com/blogs/blog/introducing-sunlit-vanilla-eau-de-parfum",
    },
  ],
};

function BlogCard({ article, imageRatio = "1 / 1" }) {
  return (
    <Box
      component="article"
      sx={{
        minWidth: 0,
        width: "100%",
      }}
    >
      {/* ARTICLE IMAGE */}
      <Box
        component="a"
        href={article.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={article.title}
        sx={{
          display: "block",
          width: "100%",
          aspectRatio: imageRatio,
          overflow: "hidden",
          bgcolor: "#F1EAE7",
        }}
      >
        <Box
          component="img"
          src={article.image}
          alt={article.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
            transition: "transform 0.6s ease",

            "&:hover": {
              transform: "scale(1.025)",
            },
          }}
        />
      </Box>

      {/* ARTICLE INFORMATION */}
      <Box sx={{ pt: 1.5 }}>
        <Typography
          component="p"
          sx={{
            fontFamily: bodyFont,
            fontSize: { xs: 12, md: 14 },
            fontWeight: 500,
            lineHeight: 1.5,
            color: "#171717",
            mb: 0.5,
          }}
        >
          {article.category}
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontFamily: bodyFont,
            fontSize: {
              xs: 15,
              sm: 16,
              md: 18,
            },
            fontWeight: 500,
            lineHeight: 1.4,
            letterSpacing: "0.045em",
            textTransform: "uppercase",
            color: "#111",
            mb: 0.6,
          }}
        >
          {article.title}
        </Typography>

        {/* READ MORE */}
        <Box
          component="a"
          href={article.href}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.2,
            fontFamily: bodyFont,
            fontSize: 11,
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#111",
            textDecoration: "none",
            transition: "color 0.2s ease",

            "&:hover": {
              color: mainColor,
            },

            "&:hover .arrow": {
              transform: "translateX(4px)",
            },
          }}
        >
          READ MORE

          <Box
            component="span"
            className="arrow"
            sx={{
              fontSize: 17,
              fontWeight: 400,
              transition: "transform 0.25s ease",
            }}
          >
            →
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function ArticleGrid({
  items,
  columns,
  imageRatio,
}) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: `repeat(${columns}, minmax(0, 1fr))`,
        },
        columnGap: { xs: 2, sm: 2.5, md: 3 },
        rowGap: { xs: 5, md: 6 },
      }}
    >
      {items.map((article) => (
        <BlogCard
          key={article.title}
          article={article}
          imageRatio={imageRatio}
        />
      ))}
    </Box>
  );
}

export default function BlogPage() {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: "#fff",
        color: "#111",
        overflow: "hidden",
      }}
    >
      {/* HERO */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: {
            xs: 430,
            sm: 480,
            md: 520,
            lg: 557,
          },
          overflow: "hidden",
          bgcolor: "#D8C8BC",
        }}
      >
        <Box
          component="img"
          src={heroImage}
          alt="Introducing the Summer Fridays Body Collection"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
            objectPosition: "center center",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 2,
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 650,
              color: "#fff",
            }}
          >
            <Typography
              sx={{
                fontFamily: bodyFont,
                fontSize: { xs: 14, md: 17 },
                fontWeight: 600,
                letterSpacing: "0.035em",
                lineHeight: 1.4,
                mb: 1.2,
                color: "#fff",
              }}
            >
              INTRODUCING
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontFamily: bodyFont,
                fontSize: {
                  xs: 34,
                  sm: 40,
                  md: 47,
                  lg: 52,
                },
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#fff",
                mb: 1.2,
                textShadow: "0 1px 5px rgba(0,0,0,0.08)",
              }}
            >
              The Body Collection
            </Typography>

            <Typography
              sx={{
                fontFamily: bodyFont,
                fontSize: { xs: 14, md: 17 },
                fontWeight: 600,
                letterSpacing: "0.005em",
                lineHeight: 1.5,
                color: "#fff",
                mb: 3,
              }}
            >
              Buttery Skin. Indulgent Scents.
            </Typography>

            <Box
              component="a"
              href="https://summerfridays.com/blogs/blog/introducing-the-body-collection"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                width: 160,
                height: 34,
                bgcolor: "#5B7D9F",
                color: "#fff",
                fontFamily: bodyFont,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textDecoration: "none",
                borderRadius: "2px",
                transition: "background-color 0.25s ease",

                "&:hover": {
                  bgcolor: "#476886",
                },
              }}
            >
              READ <Box component="span" sx={{ fontSize: 15 }}>→</Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* BLOG CONTENT */}
      <Container
        maxWidth="xl"
        sx={{
          pt: { xs: 6, md: 8 },
          pb: { xs: 8, md: 12 },
        }}
      >
        {/* FIRST ROW: 2 FEATURED ARTICLES */}
        <ArticleGrid
          items={articles.featured}
          columns={2}
          imageRatio="4 / 3"
        />

        {/* SECOND ROW: 4 ARTICLES */}
        <Box sx={{ mt: { xs: 9, md: 13 } }}>
          <ArticleGrid
            items={articles.editorial}
            columns={4}
            imageRatio="1 / 1"
          />
        </Box>

        {/* THIRD ROW: 2 ARTICLES */}
        <Box sx={{ mt: { xs: 9, md: 13 } }}>
          <ArticleGrid
            items={articles.latest}
            columns={2}
            imageRatio="3 / 2"
          />
        </Box>

        {/* LOAD MORE */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            pt: { xs: 8, md: 12 },
          }}
        >
          <Box
            component="a"
            href="https://summerfridays.com/blogs/blog?page=2"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 175,
              minHeight: 46,
              px: 4,
              border: "1px solid #111",
              color: "#111",
              fontFamily: bodyFont,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.13em",
              textDecoration: "none",
              transition: "all 0.25s ease",

              "&:hover": {
                bgcolor: "#111",
                color: "#fff",
              },
            }}
          >
            LOAD MORE
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
