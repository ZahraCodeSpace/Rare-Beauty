"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Rating,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import VolumeOffRoundedIcon from "@mui/icons-material/VolumeOffRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

const FONT = '"Jost", "Futura PT", "Century Gothic", sans-serif';

const COLORS = {
  blue: "#537899",
  dark: "#171717",
  text: "#292929",
  muted: "#6F6B67",
};

const MAX_VISIBLE_THUMBNAILS = 5;

// ==========================================
// PARSE API DATA
// ==========================================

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

// ==========================================
// GET PRODUCT VIDEOS
// ==========================================

function getVideos(product) {
  return parseArray(product?.videos)
    .map((video) => {
      if (typeof video === "string") return video;

      return video?.src || video?.url || "";
    })
    .filter(Boolean);
}

// ==========================================
// GET PRODUCT VARIANTS
// ==========================================

function getVariants(product) {
  const savedVariants = parseArray(product.variants);
  const oldImages = parseObject(product.variantImages);

  if (savedVariants.length > 0) {
    return savedVariants
      .map((variant) => {
        if (typeof variant === "string") {
          return {
            name: variant,
            image: oldImages[variant] || "",
            mainImage: "",
            gallery: [],
            videos: [],
          };
        }

        const name = variant.name || variant.title || "";

        return {
          name,
          image:
            variant.image ||
            variant.imageUrl ||
            oldImages[name] ||
            "",
          mainImage: variant.mainImage || "",
          gallery: parseArray(variant.gallery).filter(
            (src) => typeof src === "string" && src.trim()
          ),
          videos: getVideos(variant),
        };
      })
      .filter((variant) => variant.name);
  }

  return Object.entries(oldImages).map(([name, image]) => ({
    name,
    image,
    mainImage: "",
    gallery: [],
    videos: [],
  }));
}

// ==========================================
// GET SWATCH COLOR
// ==========================================

function getSwatchColor(name = "") {
  const value = name.toLowerCase();

  if (/pink|rose|strawberry|guava|blush/.test(value)) {
    return "#D895A4";
  }

  if (/plum|berry/.test(value)) {
    return "#75445B";
  }

  if (/mocha|brown|latte|toffee|almond/.test(value)) {
    return "#96705A";
  }

  if (/vanilla|cream|sugar/.test(value)) {
    return "#E9D7B5";
  }

  if (/pistachio/.test(value)) {
    return "#A5B395";
  }

  if (/sand|clay|dune|desert/.test(value)) {
    return "#B99A7B";
  }

  return "#BBA99A";
}

// ==========================================
// GET PRODUCT MEDIA
// ==========================================

function getMediaItems(product, variants, selectedVariantName) {
  const productGallery = parseArray(product.gallery);

  const selectedVariant = variants.find(
    (variant) =>
      variant.name.trim().toLowerCase() ===
      String(selectedVariantName || "").trim().toLowerCase()
  );

  let imageUrls = [];

  if (selectedVariant) {
    const variantGallery = parseArray(selectedVariant.gallery).filter(
      (src) => typeof src === "string" && src.trim()
    );

    const variantImages = [
      selectedVariant.mainImage,
      selectedVariant.image,
      ...variantGallery,
    ].filter(
      (src) => typeof src === "string" && src.trim()
    );

    imageUrls =
      variantImages.length > 0
        ? variantImages
        : productGallery.length > 0
          ? productGallery
          : [product.avatar];
  } else {
    imageUrls =
      productGallery.length > 0
        ? productGallery
        : [product.avatar];
  }

  const uniqueImages = [...new Set(imageUrls)].filter(
    (src) => typeof src === "string" && src.trim()
  );

  // حذف عکس دوم فقط برای محصولاتی که رنگ‌بندی دارند
  const finalImages = selectedVariant
    ? uniqueImages.filter((_, index) => index !== 1)
    : uniqueImages;

  const videos = [
    ...getVideos(selectedVariant || {}),
    ...getVideos(product),
  ];

  const uniqueVideos = [...new Set(videos)];

  return [
    ...finalImages.map((src) => ({
      type: "image",
      src,
    })),
    ...uniqueVideos.map((src) => ({
      type: "video",
      src,
    })),
  ];
}
// ==========================================
// GET INCLUDED ITEMS
// ==========================================

function getIncludedItems(value) {
  return parseArray(value)
    .map((item) => {
      if (typeof item === "string") return item;

      if (item && typeof item === "object") {
        return [item.name, item.size].filter(Boolean).join(" — ");
      }

      return "";
    })
    .filter(Boolean);
}

// ==========================================
// GET HOW TO USE STEPS
// ==========================================

function getHowToUseSteps(value) {
  return parseArray(value)
    .map((step) => {
      if (typeof step === "string") {
        return {
          title: "",
          description: step,
        };
      }

      return {
        title: step?.title || step?.name || "",
        description:
          step?.description ||
          step?.text ||
          step?.instructions ||
          "",
      };
    })
    .filter((step) => step.title || step.description);
}

// ==========================================
// GET KEY INGREDIENTS
// ==========================================

function getKeyIngredients(value) {
  return parseArray(value)
    .map((item) => {
      if (typeof item === "string") {
        return {
          title: item,
          description: "",
        };
      }

      return {
        title:
          item?.title ||
          item?.name ||
          item?.heading ||
          "",
        description:
          item?.text ||
          item?.description ||
          item?.content ||
          "",
      };
    })
    .filter((item) => item.title || item.description);
}

// ==========================================
// PRODUCT DETAILS
// ==========================================

export default function ProductDetails({
  product,
  initialShade = "",
}) {
  const videoRef = useRef(null);
  const howToUseVideoRef = useRef(null);
  const galleryRef = useRef(null);

  // ==========================================
  // VARIANTS
  // ==========================================

  const variants = useMemo(
    () => getVariants(product),
    [product]
  );

  const [selectedVariant, setSelectedVariant] = useState(() => {
    const requestedShade = String(
      initialShade || product.shade || ""
    )
      .trim()
      .toLowerCase();

    return (
      variants.find(
        (variant) =>
          variant.name.trim().toLowerCase() === requestedShade
      )?.name ||
      variants[0]?.name ||
      ""
    );
  });

  // ==========================================
  // PRODUCT MEDIA
  // ==========================================

  const mediaItems = useMemo(
    () => getMediaItems(product, variants, selectedVariant),
    [product, variants, selectedVariant]
  );

  const [selectedMedia, setSelectedMedia] = useState(null);

  const [thumbnailStart, setThumbnailStart] = useState(0);

  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  // ==========================================
  // HOW TO USE VIDEO
  // ==========================================

  const [isHowToUseVideoPlaying, setIsHowToUseVideoPlaying] =
    useState(true);

  const [isHowToUseVideoMuted, setIsHowToUseVideoMuted] =
    useState(true);

  // ==========================================
  // OTHER STATES
  // ==========================================

  const [quantity, setQuantity] = useState(1);
  const [bagMessage, setBagMessage] = useState("");
  const [expandedIngredient, setExpandedIngredient] = useState(null);

  // ==========================================
  // ACTIVE MEDIA
  // ==========================================

  const activeMedia =
    selectedMedia &&
    mediaItems.some(
      (item) =>
        item.type === selectedMedia.type &&
        item.src === selectedMedia.src
    )
      ? selectedMedia
      : mediaItems[0] || null;

  const isActiveVideo = activeMedia?.type === "video";

  // ==========================================
  // PRODUCT PRICE
  // ==========================================

  const price = Number(product.price);

  const priceText = Number.isFinite(price)
    ? `$${price.toFixed(2)}`
    : "";

  // ==========================================
  // PRODUCT RATING
  // ==========================================

  const hasRating =
    product.rating !== undefined &&
    product.rating !== null &&
    product.rating !== "" &&
    Number.isFinite(Number(product.rating)) &&
    Number(product.rating) >= 0 &&
    Number(product.rating) <= 5;

  const ratingValue = hasRating
    ? Number(product.rating)
    : null;

  const reviewCount =
    product.reviewCount !== undefined &&
    product.reviewCount !== null &&
    product.reviewCount !== ""
      ? product.reviewCount
      : null;

  // ==========================================
  // PRODUCT INFORMATION
  // ==========================================

  const benefits = parseArray(product.benefits);

  const included = getIncludedItems(product.includedItems);

  const description =
    product.longDescription || product.description || "";

  const points = product.points ?? product.loyaltyPoints;

  const valuePrice = product.valuePrice;

  const badge = product.badge;

  // ==========================================
  // HOW TO USE DATA
  // ==========================================

  const howToUseHeading = product.howToUseHeading || "";

  const howToUseImage = product.howToUseImage || "";

  const howToUseVideo = product.howToUseVideo || "";

  const howToUseSteps = useMemo(
    () => getHowToUseSteps(product.howToUse),
    [product.howToUse]
  );

  // ==========================================
  // KEY INGREDIENTS DATA
  // ==========================================

  const keyIngredientsImage = product.keyIngredientsImage || "";

  const keyIngredients = useMemo(
    () => getKeyIngredients(product.keyIngredients),
    [product.keyIngredients]
  );

  // ==========================================
  // RESET INGREDIENT ACCORDION
  // ==========================================

  useEffect(() => {
    setExpandedIngredient(null);
  }, [product.id]);

  // ==========================================
  // PRODUCT VIDEO PLAYBACK
  // ==========================================

  useEffect(() => {
    const video = videoRef.current;

    if (!isActiveVideo || !video) return;

    video.muted = isVideoMuted;
    video.loop = true;

    video
      .play()
      .then(() => setIsVideoPlaying(true))
      .catch(() => setIsVideoPlaying(false));
  }, [activeMedia?.src, isActiveVideo, isVideoMuted]);

  // ==========================================
  // PAUSE VIDEO WHEN GALLERY IS NOT VISIBLE
  // ==========================================

  useEffect(() => {
    const video = videoRef.current;
    const gallery = galleryRef.current;

    if (!isActiveVideo || !video || !gallery) return;

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video
            .play()
            .then(() => setIsVideoPlaying(true))
            .catch(() => setIsVideoPlaying(false));
        } else {
          video.pause();
          setIsVideoPlaying(false);
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(gallery);

    return () => observer.disconnect();
  }, [activeMedia?.src, isActiveVideo]);

  // ==========================================
  // HOW TO USE VIDEO PLAYBACK
  // ==========================================

  useEffect(() => {
    const video = howToUseVideoRef.current;

    if (!video || !howToUseVideo) return;

    video.muted = isHowToUseVideoMuted;
    video.loop = true;

    video
      .play()
      .then(() => setIsHowToUseVideoPlaying(true))
      .catch(() => setIsHowToUseVideoPlaying(false));
  }, [howToUseVideo, isHowToUseVideoMuted]);

  // ==========================================
  // THUMBNAIL NAVIGATION
  // ==========================================

  const hasThumbnailNavigation =
    mediaItems.length > MAX_VISIBLE_THUMBNAILS;

  const visibleThumbnails = mediaItems.slice(
    thumbnailStart,
    thumbnailStart + MAX_VISIBLE_THUMBNAILS
  );

  const canMoveUp = thumbnailStart > 0;

  const canMoveDown =
    thumbnailStart + MAX_VISIBLE_THUMBNAILS < mediaItems.length;

  const moveThumbnailsUp = () => {
    setThumbnailStart((previous) =>
      Math.max(0, previous - 1)
    );
  };

  const moveThumbnailsDown = () => {
    setThumbnailStart((previous) =>
      Math.min(
        previous + 1,
        mediaItems.length - MAX_VISIBLE_THUMBNAILS
      )
    );
  };

  // ==========================================
  // SELECT MEDIA
  // ==========================================

  const handleMediaClick = (item) => {
    setSelectedMedia(item);
    setBagMessage("");

    const index = mediaItems.findIndex(
      (media) =>
        media.type === item.type &&
        media.src === item.src
    );

    if (index >= 0) {
      if (index < thumbnailStart) {
        setThumbnailStart(index);
      } else if (
        index >= thumbnailStart + MAX_VISIBLE_THUMBNAILS
      ) {
        setThumbnailStart(
          index - MAX_VISIBLE_THUMBNAILS + 1
        );
      }
    }

    if (item.type === "video") {
      setIsVideoPlaying(true);
      setIsVideoMuted(true);
    }
  };

  // ==========================================
  // SELECT VARIANT
  // ==========================================

  const handleVariantClick = (variant) => {
    setSelectedVariant(variant.name);
    setSelectedMedia(null);
    setThumbnailStart(0);
    setIsVideoPlaying(true);
    setBagMessage("");
  };

  // ==========================================
  // PRODUCT VIDEO CONTROLS
  // ==========================================

  const toggleVideoPlayback = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsVideoPlaying(true);
      } catch {
        setIsVideoPlaying(false);
      }
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleVideoSound = () => {
    const video = videoRef.current;

    if (!video) return;

    const nextMuted = !video.muted;

    video.muted = nextMuted;

    setIsVideoMuted(nextMuted);
  };

  // ==========================================
  // HOW TO USE VIDEO CONTROLS
  // ==========================================

  const toggleHowToUseVideoPlayback = async () => {
    const video = howToUseVideoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsHowToUseVideoPlaying(true);
      } catch {
        setIsHowToUseVideoPlaying(false);
      }
    } else {
      video.pause();
      setIsHowToUseVideoPlaying(false);
    }
  };

  const toggleHowToUseVideoSound = () => {
    const video = howToUseVideoRef.current;

    if (!video) return;

    const nextMuted = !video.muted;

    video.muted = nextMuted;

    setIsHowToUseVideoMuted(nextMuted);
  };

  // ==========================================
  // RENDER THUMBNAIL
  // ==========================================

  const renderThumbnail = (item, index) => {
    const active =
      activeMedia?.type === item.type &&
      activeMedia?.src === item.src;

    return (
      <Box
        key={`${item.type}-${item.src}`}
        component="button"
        type="button"
        onClick={() => handleMediaClick(item)}
        aria-label={
          item.type === "video"
            ? "Select product video"
            : `View product image ${index + 1}`
        }
        aria-pressed={active}
        sx={{
          flex: "0 0 auto",
          width: "100%",
          aspectRatio: "1 / 1",
          height: "auto",
          minWidth: 0,
          p: 0,
          position: "relative",
          border: active
            ? "1px solid #292929"
            : "1px solid transparent",
          borderRadius: 0,
          bgcolor: "transparent",
          overflow: "hidden",
          cursor: "pointer",
          opacity: active ? 1 : 0.9,
        }}
      >
        {item.type === "video" ? (
          <>
            <Box
              component="video"
              src={item.src}
              muted
              playsInline
              preload="metadata"
              sx={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(0,0,0,0.12)",
                pointerEvents: "none",
              }}
            >
              <PlayArrowRoundedIcon
                sx={{
                  color: "#fff",
                  fontSize: 28,
                  filter: "drop-shadow(0 1px 3px #555)",
                }}
              />
            </Box>
          </>
        ) : (
          <Box
            component="img"
            src={item.src}
            alt={`${product.name} image ${index + 1}`}
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
      </Box>
    );
  };

  // ==========================================
  // RENDER PRODUCT DETAILS
  // ==========================================

  return (
    <div style={{ width: "100%" }}>
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          overflowX: "clip",
          bgcolor: "#fff",
          color: COLORS.text,
          fontFamily: FONT,
          boxSizing: "border-box",
          "&, & *": {
            boxSizing: "border-box",
          },
          "& .MuiTypography-root": {
            fontFamily: FONT,
          },
          "& .MuiButton-root": {
            fontFamily: FONT,
          },
        }}
      >
        {/* ========================================
            PRODUCT INFORMATION
        ======================================== */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 44fr) minmax(0, 56fr)",
            },
            alignItems: "stretch",
            width: "100%",
            minWidth: 0,
          }}
        >
          {/* LEFT: GALLERY */}

          <Box
            ref={galleryRef}
            sx={{
              minWidth: 0,
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "minmax(0, 1fr) 100px",
              },
              gap: {
                xs: 0,
                md: 1.5,
              },
              alignItems: "stretch",
            }}
          >
            {/* MAIN IMAGE OR VIDEO */}

            <Box
              sx={{
                position: "relative",
                width: "100%",
                minWidth: 0,
                aspectRatio: "1.1 / 1",
                overflow: "hidden",
                border: 0,
                borderRadius: 0,
                bgcolor: "transparent",
                boxShadow: "none",
                p: 0,
                m: 0,
              }}
            >
              {isActiveVideo ? (
                <>
                  <Box
                    component="video"
                    ref={videoRef}
                    key={activeMedia.src}
                    src={activeMedia.src}
                    autoPlay
                    muted={isVideoMuted}
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    sx={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      border: 0,
                      borderRadius: 0,
                      bgcolor: "#000",
                    }}
                  />

                  {/* PLAY / PAUSE */}

                  <IconButton
                    aria-label={
                      isVideoPlaying
                        ? "Pause video"
                        : "Play video"
                    }
                    onClick={toggleVideoPlayback}
                    sx={{
                      position: "absolute",
                      left: 16,
                      bottom: 16,
                      width: 42,
                      height: 42,
                      color: "#222",
                      bgcolor: "rgba(255,255,255,0.94)",
                      border: "1px solid rgba(0,0,0,0.08)",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.16)",
                      "&:hover": {
                        bgcolor: "#fff",
                      },
                    }}
                  >
                    {isVideoPlaying ? (
                      <PauseRoundedIcon sx={{ fontSize: 23 }} />
                    ) : (
                      <PlayArrowRoundedIcon sx={{ fontSize: 25 }} />
                    )}
                  </IconButton>

                  {/* MUTE / UNMUTE */}

                  <IconButton
                    aria-label={
                      isVideoMuted
                        ? "Unmute video"
                        : "Mute video"
                    }
                    onClick={toggleVideoSound}
                    sx={{
                      position: "absolute",
                      right: 16,
                      bottom: 16,
                      width: 42,
                      height: 42,
                      color: "#222",
                      bgcolor: "rgba(255,255,255,0.94)",
                      border: "1px solid rgba(0,0,0,0.08)",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.16)",
                      "&:hover": {
                        bgcolor: "#fff",
                      },
                    }}
                  >
                    {isVideoMuted ? (
                      <VolumeOffRoundedIcon sx={{ fontSize: 22 }} />
                    ) : (
                      <VolumeUpRoundedIcon sx={{ fontSize: 22 }} />
                    )}
                  </IconButton>
                </>
              ) : activeMedia?.src ? (
                <Box
                  component="img"
                  src={activeMedia.src}
                  alt={product.name}
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    border: 0,
                    borderRadius: 0,
                  }}
                />
              ) : null}
            </Box>

            {/* DESKTOP THUMBNAILS */}

            <Box
              sx={{
                display: {
                  xs: "none",
                  md: "flex",
                },
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                height: "100%",
                minHeight: 0,
                minWidth: 0,
                overflow: "hidden",
              }}
            >
              {hasThumbnailNavigation && (
                <IconButton
                  aria-label="Show previous product images"
                  onClick={moveThumbnailsUp}
                  disabled={!canMoveUp}
                  sx={{
                    flex: "0 0 36px",
                    width: 36,
                    height: 36,
                    minWidth: 36,
                    p: 0,
                    color: COLORS.dark,
                    bgcolor: "#fff",
                    border: "1px solid #E5E2DE",
                    borderRadius: "50%",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.14)",
                    opacity: canMoveUp ? 1 : 0.35,
                    transition: "all 160ms ease",
                    "&:hover": {
                      bgcolor: "#F7F6F4",
                      boxShadow: "0 3px 10px rgba(0,0,0,0.18)",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "#fff",
                      color: COLORS.dark,
                      opacity: 0.35,
                    },
                  }}
                >
                  <KeyboardArrowUpRoundedIcon sx={{ fontSize: 28 }} />
                </IconButton>
              )}

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.7,
                  width: "100%",
                  minHeight: 0,
                  overflow: "hidden",
                }}
              >
                {(
                  hasThumbnailNavigation
                    ? visibleThumbnails
                    : mediaItems
                ).map((item, index) =>
                  renderThumbnail(
                    item,
                    hasThumbnailNavigation
                      ? thumbnailStart + index
                      : index
                  )
                )}
              </Box>

              {hasThumbnailNavigation && (
                <IconButton
                  aria-label="Show more product images"
                  onClick={moveThumbnailsDown}
                  disabled={!canMoveDown}
                  sx={{
                    flex: "0 0 36px",
                    width: 36,
                    height: 36,
                    minWidth: 36,
                    p: 0,
                    color: COLORS.dark,
                    bgcolor: "#fff",
                    border: "1px solid #E5E2DE",
                    borderRadius: "50%",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.14)",
                    opacity: canMoveDown ? 1 : 0.35,
                    transition: "all 160ms ease",
                    "&:hover": {
                      bgcolor: "#F7F6F4",
                      boxShadow: "0 3px 10px rgba(0,0,0,0.18)",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "#fff",
                      color: COLORS.dark,
                      opacity: 0.35,
                    },
                  }}
                >
                  <KeyboardArrowDownRoundedIcon sx={{ fontSize: 28 }} />
                </IconButton>
              )}
            </Box>

            {/* MOBILE THUMBNAILS */}

            <Box
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
                flexDirection: "row",
                gap: 1.2,
                width: "100%",
                minWidth: 0,
                maxWidth: "100%",
                overflowX: "auto",
                overflowY: "hidden",
                py: 1.5,
                "&::-webkit-scrollbar": {
                  display: "none",
                },
                scrollbarWidth: "none",
              }}
            >
              {mediaItems.map((item, index) => (
                <Box
                  key={`${item.type}-${item.src}`}
                  sx={{
                    flex: "0 0 90px",
                    width: 90,
                    minWidth: 90,
                  }}
                >
                  {renderThumbnail(item, index)}
                </Box>
              ))}
            </Box>
          </Box>

          {/* RIGHT: PRODUCT INFORMATION */}

          <Box
            sx={{
              width: "100%",
              minWidth: 0,
              maxWidth: 660,
              justifySelf: "center",
              px: {
                xs: 3,
                sm: 4,
                md: "clamp(20px, 2vw, 34px)",
              },
              py: {
                xs: 3,
                md: 3,
              },
            }}
          >
            {/* PRODUCT BADGE */}

            {badge && (
              <Box
                sx={{
                  display: "inline-flex",
                  bgcolor: COLORS.blue,
                  color: "#fff",
                  borderRadius: "20px",
                  px: 1.4,
                  py: 0.4,
                  mb: 1.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.6px",
                    color: "#fff",
                  }}
                >
                  {badge}
                </Typography>
              </Box>
            )}

            {/* PRODUCT NAME */}

            <Typography
              component="h1"
              sx={{
                fontSize: {
                  xs: 30,
                  sm: 33,
                  md: 32,
                  lg: 35,
                },
                fontWeight: 500,
                lineHeight: 1.2,
                color: COLORS.dark,
                mb: 1,
              }}
            >
              {product.name}
            </Typography>

            {/* RATING AND REVIEWS */}

            {(hasRating || reviewCount !== null) && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  mb: 2,
                  flexWrap: "wrap",
                }}
              >
                {hasRating && (
                  <>
                    <Rating
                      value={ratingValue}
                      precision={0.1}
                      max={5}
                      readOnly
                      size="small"
                      sx={{
                        color: "#111",
                        fontSize: 19,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {ratingValue.toFixed(1)}
                    </Typography>
                  </>
                )}

                {reviewCount !== null && (
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: COLORS.dark,
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    {reviewCount} Reviews
                  </Typography>
                )}
              </Box>
            )}

            {/* BENEFITS */}

            {benefits.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.7,
                  mb: 2.2,
                }}
              >
                {benefits.map((benefit, index) => (
                  <Chip
                    key={`${benefit}-${index}`}
                    label={benefit}
                    size="small"
                    sx={{
                      height: 26,
                      borderRadius: "5px",
                      bgcolor: "#F0EFED",
                      color: COLORS.dark,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Box>
            )}

            {/* DESCRIPTION */}

            <Typography
              sx={{
                fontSize: 14,
                lineHeight: 1.85,
                color: COLORS.dark,
                mb: 2,
              }}
            >
              {description}
            </Typography>

            {/* INCLUDED ITEMS */}

            {included.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    mb: 0.5,
                  }}
                >
                  This set includes:
                </Typography>

                <Box
                  component="ul"
                  sx={{
                    pl: 2.5,
                    my: 0,
                  }}
                >
                  {included.map((item, index) => (
                    <Typography
                      component="li"
                      key={`${item}-${index}`}
                      sx={{
                        fontSize: 13,
                        lineHeight: 1.7,
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}

            {/* SIZE */}

            {(product.size || product.volume) && (
              <Typography
                sx={{
                  fontSize: 13,
                  color: COLORS.muted,
                  mb: 2,
                }}
              >
                {product.size || product.volume}
              </Typography>
            )}

            {/* LOYALTY POINTS */}

            {points != null && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.7,
                  mb: 2,
                }}
              >
                <Typography
                  sx={{
                    color: "#F47727",
                    fontSize: 21,
                  }}
                >
                  ✹
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  Earn {points} points with this product.
                </Typography>
              </Box>
            )}

            {/* ========================================
                SELECT SHADE
            ======================================== */}

            {variants.length > 0 && (
              <Box sx={{ mb: 2.5 }}>
                <Box
                  sx={{
                    borderTop: "1px solid #E5E2DE",
                    mb: 2,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "1px",
                    mb: 1,
                  }}
                >
                  SELECT YOUR SHADE
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: COLORS.muted,
                    mb: 1.5,
                  }}
                >
                  {selectedVariant}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1.5,
                  }}
                >
                  {variants.map((variant) => (
                    <Box
                      key={variant.name}
                      sx={{
                        width: 60,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 0.6,
                      }}
                    >
                      <Box
                        component="button"
                        type="button"
                        onClick={() => handleVariantClick(variant)}
                        aria-label={`Select ${variant.name}`}
                        aria-pressed={
                          selectedVariant === variant.name
                        }
                        sx={{
                          width: 40,
                          height: 40,
                          p: "3px",
                          borderRadius: "50%",
                          border:
                            selectedVariant === variant.name
                              ? "1.5px solid #292929"
                              : "1px solid #D6D1CC",
                          bgcolor: "#fff",
                          cursor: "pointer",
                        }}
                      >
                        {variant.image ? (
                          <Box
                            component="img"
                            src={variant.image}
                            alt={variant.name}
                            sx={{
                              width: "100%",
                              height: "100%",
                              borderRadius: "50%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              width: "100%",
                              height: "100%",
                              borderRadius: "50%",
                              bgcolor: getSwatchColor(variant.name),
                            }}
                          />
                        )}
                      </Box>

                      <Typography
                        sx={{
                          fontSize: 10,
                          color: COLORS.muted,
                          textAlign: "center",
                        }}
                      >
                        {variant.name}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* PRICE DIVIDER */}

            <Box
              sx={{
                borderTop: "1px solid #E5E2DE",
                mb: 2,
              }}
            />

            {/* PRICE */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 1.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {priceText}
              </Typography>

              {valuePrice != null && (
                <Typography
                  sx={{
                    fontSize: 12,
                    color: COLORS.muted,
                  }}
                >
                  (${valuePrice} VALUE)
                </Typography>
              )}
            </Box>

            {/* QUANTITY AND ADD TO BAG */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "88px minmax(0, 1fr)",
                gap: 0.7,
                width: "100%",
                mb: 2,
              }}
            >
              {/* QUANTITY */}

              <Box
                sx={{
                  height: 48,
                  border: "1px solid #D6D2CE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 0.2,
                  borderRadius: "4px",
                }}
              >
                <IconButton
                  size="small"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((previous) =>
                      Math.max(1, previous - 1)
                    )
                  }
                >
                  <RemoveRoundedIcon sx={{ fontSize: 16 }} />
                </IconButton>

                <Typography sx={{ fontSize: 13 }}>
                  {quantity}
                </Typography>

                <IconButton
                  size="small"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQuantity((previous) => previous + 1)
                  }
                >
                  <AddRoundedIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>

              {/* ADD TO BAG */}

              <Button
                disableElevation
                onClick={() =>
                  setBagMessage(
                    "Cart connection will be added in the final step."
                  )
                }
                sx={{
                  height: 48,
                  minWidth: 0,
                  px: 1.5,
                  borderRadius: "4px",
                  bgcolor: COLORS.blue,
                  color: "#fff",
                  justifyContent: "space-between",
                  "&:hover": {
                    bgcolor: "#456985",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  ADD TO BAG
                </Typography>

                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    ml: 0.6,
                  }}
                >
                  {priceText}
                  {valuePrice != null
                    ? ` ($${valuePrice} VALUE)`
                    : ""}
                </Typography>
              </Button>
            </Box>

            {/* BAG MESSAGE */}

            {bagMessage && (
              <Typography
                sx={{
                  fontSize: 12,
                  color: COLORS.muted,
                  mb: 1,
                }}
              >
                {bagMessage}
              </Typography>
            )}
          </Box>
        </Box>

        {/* ========================================
            HOW TO USE
        ======================================== */}

        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gridAutoRows: {
              xs: "auto",
              md: "620px",
            },
            gap: {
              xs: 1.5,
              md: 1.5,
            },
            px: {
              xs: 2,
              md: 4,
              lg: 6,
            },
            py: {
              xs: 4,
              md: 5,
            },
            alignItems: "stretch",
            "& > *": {
              height: {
                md: "100%",
              },
            },
          }}
        >
          {/* FIRST BOX: IMAGE FROM API */}

          <Box
            sx={{
              width: "100%",
              height: {
                xs: "auto",
                md: "100%",
              },
              aspectRatio: {
                xs: "1 / 1",
                md: "auto",
              },
              position: "relative",
              overflow: "hidden",
              bgcolor: "#F1EFED",
            }}
          >
            {howToUseImage && (
              <Box
                component="img"
                src={howToUseImage}
                alt={product.name}
                loading="lazy"
                sx={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            )}
          </Box>

          {/* SECOND BOX: VIDEO FROM API */}

          <Box
            sx={{
              width: "100%",
              height: {
                xs: "auto",
                md: "100%",
              },
              aspectRatio: {
                xs: "1 / 1",
                md: "auto",
              },
              position: "relative",
              overflow: "hidden",
              bgcolor: "#F1EFED",
            }}
          >
            {howToUseVideo && (
              <>
                <Box
                  component="video"
                  key={howToUseVideo}
                  ref={howToUseVideoRef}
                  src={howToUseVideo}
                  autoPlay
                  muted={isHowToUseVideoMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() =>
                    setIsHowToUseVideoPlaying(true)
                  }
                  onPause={() =>
                    setIsHowToUseVideoPlaying(false)
                  }
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    bgcolor: "#000",
                  }}
                />

                {/* PLAY / PAUSE */}

                <IconButton
                  aria-label={
                    isHowToUseVideoPlaying
                      ? "Pause video"
                      : "Play video"
                  }
                  onClick={toggleHowToUseVideoPlayback}
                  sx={{
                    position: "absolute",
                    left: 16,
                    bottom: 16,
                    width: 42,
                    height: 42,
                    color: "#222",
                    bgcolor: "rgba(255,255,255,0.94)",
                    border: "1px solid rgba(0,0,0,0.08)",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.16)",
                    "&:hover": {
                      bgcolor: "#fff",
                    },
                  }}
                >
                  {isHowToUseVideoPlaying ? (
                    <PauseRoundedIcon sx={{ fontSize: 23 }} />
                  ) : (
                    <PlayArrowRoundedIcon sx={{ fontSize: 25 }} />
                  )}
                </IconButton>

                {/* MUTE / UNMUTE */}

                <IconButton
                  aria-label={
                    isHowToUseVideoMuted
                      ? "Unmute video"
                      : "Mute video"
                  }
                  onClick={toggleHowToUseVideoSound}
                  sx={{
                    position: "absolute",
                    right: 16,
                    bottom: 16,
                    width: 42,
                    height: 42,
                    color: "#222",
                    bgcolor: "rgba(255,255,255,0.94)",
                    border: "1px solid rgba(0,0,0,0.08)",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.16)",
                    "&:hover": {
                      bgcolor: "#fff",
                    },
                  }}
                >
                  {isHowToUseVideoMuted ? (
                    <VolumeOffRoundedIcon sx={{ fontSize: 22 }} />
                  ) : (
                    <VolumeUpRoundedIcon sx={{ fontSize: 22 }} />
                  )}
                </IconButton>
              </>
            )}
          </Box>

          {/* THIRD BOX: TEXT FROM API */}

          <Box
            sx={{
              width: "100%",
              height: {
                md: "100%",
              },
              minHeight: {
                xs: 300,
                md: 0,
              },
              bgcolor: "#537899",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              px: {
                xs: 3,
                sm: 4,
                md: 4,
                lg: 5,
              },
              py: {
                xs: 4,
                md: 5,
              },
              overflowY: "auto",
            }}
          >
            {howToUseHeading && (
              <Typography
                component="h2"
                sx={{
                  width: "100%",
                  maxWidth: 430,
                  mx: "auto",
                  fontSize: {
                    xs: 25,
                    md: 27,
                  },
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                  lineHeight: 1.3,
                  color: "#fff",
                  mb: 3.5,
                }}
              >
                {howToUseHeading}
              </Typography>
            )}

            {howToUseSteps.map((step, index) => (
              <Box
                key={`${step.title}-${index}`}
                sx={{
                  width: "100%",
                  maxWidth: 430,
                  mx: "auto",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0,
                  mt: index === 0 ? 0 : 4,
                }}
              >
                {step.title && (
                  <Typography
                    component="h3"
                    sx={{
                      fontSize: {
                        xs: 19,
                        md: 21,
                      },
                      fontWeight: 500,
                      fontStyle: "normal",
                      letterSpacing: "0.01em",
                      lineHeight: 1.45,
                      color: "#fff",
                      mb: 2.5,
                    }}
                  >
                    {step.title}
                  </Typography>
                )}

                {step.description && (
                  <Typography
                    sx={{
                      fontSize: {
                        xs: 13,
                        md: 14,
                      },
                      fontWeight: 400,
                      lineHeight: {
                        xs: 1.9,
                        md: 2,
                      },
                      letterSpacing: "0.01em",
                      color: "rgba(255,255,255,0.92)",
                      whiteSpace: "pre-line",
                      maxWidth: 390,
                    }}
                  >
                    {step.description}
                  </Typography>
                )}
              </Box>
            ))}
          </Box>
        </Box>

        {/* ========================================
            KEY INGREDIENTS
        ======================================== */}

        {(keyIngredientsImage || keyIngredients.length > 0) && (
          <Box
            component="section"
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: keyIngredientsImage
                  ? "minmax(0, 1fr) minmax(0, 1fr)"
                  : "minmax(0, 1fr)",
              },
              alignItems: "stretch",
              px: {
                xs: 2,
                md: 4,
                lg: 6,
              },
              py: {
                xs: 4,
                md: 5,
              },
              gap: {
                xs: 2,
                md: 3,
              },
            }}
          >
            {/* LEFT: IMAGE FROM API */}

            {keyIngredientsImage && (
              <Box
                sx={{
                  width: "100%",
                  minWidth: 0,
                  aspectRatio: {
                    xs: "1 / 1",
                    md: "4 / 5",
                  },
                  maxHeight: {
                    md: 760,
                  },
                  overflow: "hidden",
                  bgcolor: "#F1EFED",
                }}
              >
                <Box
                  component="img"
                  src={keyIngredientsImage}
                  alt={`${product.name} key ingredients`}
                  loading="lazy"
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </Box>
            )}

            {/* RIGHT: KEY INGREDIENTS ACCORDION */}

            <Box
              sx={{
                width: "100%",
                minWidth: 0,
                minHeight: {
                  xs: 320,
                  md: 0,
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                bgcolor: "#FFFFFF",
                px: {
                  xs: 3,
                  sm: 4,
                  md: 5,
                  lg: 7,
                },
                py: {
                  xs: 4,
                  md: 6,
                },
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontSize: {
                    xs: 25,
                    sm: 28,
                    md: 32,
                  },
                  fontWeight: 500,
                  lineHeight: 1.3,
                  letterSpacing: "0.02em",
                  color: COLORS.dark,
                  mb: {
                    xs: 3,
                    md: 4,
                  },
                }}
              >
                Key Ingredients
              </Typography>

              {keyIngredients.map((ingredient, index) => {
                const isExpanded = expandedIngredient === index;

                const panelId = `key-ingredient-panel-${index}`;

                return (
                  <Box
                    key={`${ingredient.title}-${index}`}
                    sx={{
                      width: "100%",
                      borderTop:
                        index === 0
                          ? "1px solid #D8D3CE"
                          : "none",
                      borderBottom: "1px solid #D8D3CE",
                    }}
                  >
                    {/* ACCORDION BUTTON */}

                    <Box
                      component="button"
                      type="button"
                      onClick={() =>
                        setExpandedIngredient((previous) =>
                          previous === index ? null : index
                        )
                      }
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      sx={{
                        width: "100%",
                        minHeight: 62,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        p: 0,
                        border: 0,
                        bgcolor: "transparent",
                        color: COLORS.dark,
                        textAlign: "left",
                        cursor: "pointer",
                        "&:focus-visible": {
                          outline: "2px solid #607D9C",
                          outlineOffset: 3,
                        },
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: FONT,
                          fontSize: {
                            xs: 12,
                            md: 13,
                          },
                          fontWeight: 500,
                          lineHeight: 1.6,
                          letterSpacing: "0.045em",
                          color: COLORS.dark,
                        }}
                      >
                        {ingredient.title}
                      </Typography>

                      <Box
                        component="span"
                        sx={{
                          flex: "0 0 28px",
                          width: 28,
                          height: 28,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <motion.span
                          animate={{
                            rotate: isExpanded ? 180 : 0,
                          }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {isExpanded ? (
                            <RemoveRoundedIcon
                              sx={{ fontSize: 21 }}
                            />
                          ) : (
                            <AddRoundedIcon
                              sx={{ fontSize: 21 }}
                            />
                          )}
                        </motion.span>
                      </Box>
                    </Box>

                    {/* ACCORDION CONTENT */}

                    <AnimatePresence initial={false}>
                      {isExpanded && ingredient.description && (
                        <motion.div
                          key={panelId}
                          id={panelId}
                          initial={{
                            height: 0,
                            opacity: 0,
                            y: -8,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            y: -8,
                          }}
                          transition={{
                            height: {
                              duration: 0.55,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: {
                              duration: 0.35,
                              ease: "easeOut",
                            },
                            y: {
                              duration: 0.45,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }}
                          style={{
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            sx={{
                              pb: 2.5,
                              pr: {
                                xs: 2,
                                md: 4,
                              },
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: {
                                  xs: 13,
                                  md: 14,
                                },
                                fontWeight: 400,
                                lineHeight: {
                                  xs: 1.85,
                                  md: 2,
                                },
                                color: "#55504B",
                                whiteSpace: "pre-line",
                              }}
                            >
                              {ingredient.description}
                            </Typography>
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </Box>
    </div>
  );
}