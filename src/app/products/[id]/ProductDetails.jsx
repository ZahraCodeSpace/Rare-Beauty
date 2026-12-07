"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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
  blue: "#607D9C",
  dark: "#171717",
  text: "#292929",
  muted: "#6F6B67",
};

const MAX_VISIBLE_THUMBNAILS = 5;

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

function getVideos(product) {
  return parseArray(product?.videos)
    .map((video) => {
      if (typeof video === "string") return video;
      return video?.src || video?.url || "";
    })
    .filter(Boolean);
}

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

function getSwatchColor(name = "") {
  const value = name.toLowerCase();

  if (/pink|rose|strawberry|guava|blush/.test(value)) return "#D895A4";
  if (/plum|berry/.test(value)) return "#75445B";
  if (/mocha|brown|latte|toffee|almond/.test(value)) return "#96705A";
  if (/vanilla|cream|sugar/.test(value)) return "#E9D7B5";
  if (/pistachio/.test(value)) return "#A5B395";
  if (/sand|clay|dune|desert/.test(value)) return "#B99A7B";

  return "#BBA99A";
}

/*
  دریافت گالری مخصوص رنگ انتخاب‌شده

  اگر محصول رنگ‌بندی داشته باشد:
  فقط عکس‌های همان رنگ نمایش داده می‌شوند.

  اگر محصول رنگ‌بندی نداشته باشد:
  گالری عمومی محصول نمایش داده می‌شود.
*/
function getMediaItems(product, variants, selectedVariantName) {
  const productGallery = parseArray(product.gallery);

  const selectedVariant = variants.find(
    (variant) =>
      variant.name.trim().toLowerCase() ===
      String(selectedVariantName || "").trim().toLowerCase()
  );

  let imageUrls = [];

  if (selectedVariant) {
    const variantGallery = parseArray(
      selectedVariant.gallery
    ).filter(
      (src) => typeof src === "string" && src.trim()
    );

    if (variantGallery.length > 0) {
      // گالری مخصوص رنگ انتخاب‌شده
      imageUrls = variantGallery;
    } else {
      // اگر برای رنگ گالری جداگانه ثبت نشده باشد
      // از عکس اصلی رنگ و سپس گالری عمومی استفاده می‌کنیم.
      imageUrls = [
        selectedVariant.mainImage,
        selectedVariant.image,
        ...productGallery,
      ];
    }
  } else {
    // محصولات بدون رنگ‌بندی
    imageUrls =
      productGallery.length > 0
        ? productGallery
        : [product.avatar];
  }

  // ویدئوهای مخصوص رنگ + ویدئوهای مشترک محصول
  const videos = [
    ...getVideos(selectedVariant || {}),
    ...getVideos(product),
  ];

  // حذف عکس‌های تکراری
  const uniqueImages = [...new Set(imageUrls)].filter(
    (src) => typeof src === "string" && src.trim()
  );

  const uniqueVideos = [...new Set(videos)];

  return [
    ...uniqueImages.map((src) => ({
      type: "image",
      src,
    })),

    ...uniqueVideos.map((src) => ({
      type: "video",
      src,
    })),
  ];
}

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

function getHighQualityImageUrl(src) {
  if (!src) return src;

  if (
    src.includes("res.cloudinary.com") &&
    src.includes("/image/upload/")
  ) {
    return src.replace(
      "/image/upload/",
      "/image/upload/f_auto,q_100,w_2000,c_limit/"
    );
  }

  try {
    const url = new URL(src);

    if (url.hostname.includes("summerfridays.com")) {
      url.searchParams.set("width", "2000");
      return url.toString();
    }
  } catch {
    return src;
  }

  return src;
}

export default function ProductDetails({ product }) {
  const videoRef = useRef(null);
  const galleryRef = useRef(null);

  const variants = useMemo(
    () => getVariants(product),
    [product]
  );

  const [selectedVariant, setSelectedVariant] = useState(() => {
    const initialShade = String(product.shade || "")
      .trim()
      .toLowerCase();

    return (
      variants.find(
        (variant) =>
          variant.name.trim().toLowerCase() === initialShade
      )?.name ||
      variants[0]?.name ||
      ""
    );
  });

  // گالری با توجه به رنگ انتخاب‌شده ساخته می‌شود.
  const mediaItems = useMemo(
    () => getMediaItems(product, variants, selectedVariant),
    [product, variants, selectedVariant]
  );

  const [selectedMedia, setSelectedMedia] = useState(null);

  const [thumbnailStart, setThumbnailStart] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [bagMessage, setBagMessage] = useState("");

  // اگر عکس انتخاب‌شده متعلق به گالری رنگ قبلی باشد،
  // عکس اول گالری رنگ جدید نمایش داده می‌شود.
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

  const price = Number(product.price);

  const priceText = Number.isFinite(price)
    ? `$${price.toFixed(2)}`
    : "";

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

  const benefits = parseArray(product.benefits);
  const included = getIncludedItems(product.includedItems);

  const description =
    product.longDescription ||
    product.description ||
    "";

  const points =
    product.points ??
    product.loyaltyPoints;

  const valuePrice = product.valuePrice;
  const badge = product.badge;

  // Video playback: autoplay, muted, and looping.
  useEffect(() => {
    const video = videoRef.current;

    if (!isActiveVideo || !video) return;

    video.muted = isVideoMuted;
    video.loop = true;

    video.play()
      .then(() => setIsVideoPlaying(true))
      .catch(() => setIsVideoPlaying(false));
  }, [activeMedia?.src, isActiveVideo, isVideoMuted]);

  // Pause the video when the gallery is outside the viewport.
  useEffect(() => {
    const video = videoRef.current;
    const gallery = galleryRef.current;

    if (!isActiveVideo || !video || !gallery) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play()
            .then(() => setIsVideoPlaying(true))
            .catch(() => setIsVideoPlaying(false));
        } else {
          video.pause();
          setIsVideoPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(gallery);

    return () => observer.disconnect();
  }, [activeMedia?.src, isActiveVideo]);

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
    setThumbnailStart((previous) => Math.max(0, previous - 1));
  };

  const moveThumbnailsDown = () => {
    setThumbnailStart((previous) =>
      Math.min(
        previous + 1,
        mediaItems.length - MAX_VISIBLE_THUMBNAILS
      )
    );
  };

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

  // تغییر رنگ و نمایش گالری مخصوص همان رنگ
  const handleVariantClick = (variant) => {
    setSelectedVariant(variant.name);

    // عکس انتخاب‌شده از رنگ قبلی پاک می‌شود.
    // بنابراین عکس اول گالری رنگ جدید نمایش داده خواهد شد.
    setSelectedMedia(null);

    // اسکرول تصاویر کوچک به ابتدای گالری برمی‌گردد.
    setThumbnailStart(0);

    setBagMessage("");
  };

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

  return (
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
      {/* PRODUCT MAIN LAYOUT */}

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
            gap: { xs: 0, md: 1.5 },
            alignItems: "stretch",
          }}
        >
          {/* MAIN IMAGE / VIDEO */}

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

                {/* Play / pause overlay */}

                <IconButton
                  aria-label={isVideoPlaying ? "Pause video" : "Play video"}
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

                {/* Sound toggle */}

                <IconButton
                  aria-label={isVideoMuted ? "Unmute video" : "Mute video"}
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
                onLoad={(event) => {
                  const img = event.currentTarget;

                  console.log({
                    image: img.currentSrc,
                    originalWidth: img.naturalWidth,
                    originalHeight: img.naturalHeight,
                    displayedWidth: img.clientWidth,
                    displayedHeight: img.clientHeight,
                  });
                }}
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

          {/* DESKTOP THUMBNAILS WITH CIRCULAR ARROWS */}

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
              {(hasThumbnailNavigation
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
          {/* BADGE */}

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

          {/* NAME */}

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

          {/* RATING */}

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

              <Box component="ul" sx={{ pl: 2.5, my: 0 }}>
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

          {/* POINTS */}

          {points != null && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.7,
                mb: 2,
              }}
            >
              <Typography sx={{ color: "#F47727", fontSize: 21 }}>
                ✹
              </Typography>

              <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                Earn {points} points with this product.
              </Typography>
            </Box>
          )}

          {/* VARIANTS */}

          {variants.length > 0 && (
            <Box sx={{ mb: 2.5 }}>
              <Box sx={{ borderTop: "1px solid #E5E2DE", mb: 2 }} />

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
                      aria-pressed={selectedVariant === variant.name}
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

          <Box sx={{ borderTop: "1px solid #E5E2DE", mb: 2 }} />

          {/* PRICE */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 1.5,
            }}
          >
            <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
              {priceText}
            </Typography>

            {valuePrice != null && (
              <Typography sx={{ fontSize: 12, color: COLORS.muted }}>
                (${valuePrice} VALUE)
              </Typography>
            )}
          </Box>

          {/* QUANTITY + ADD TO BAG */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "88px minmax(0, 1fr)",
              gap: 0.7,
              width: "100%",
              mb: 2,
            }}
          >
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
                  setQuantity((previous) => Math.max(1, previous - 1))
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
                  bgcolor: "#506D8B",
                },
              }}
            >
              <Typography sx={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>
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
                {valuePrice != null ? ` ($${valuePrice} VALUE)` : ""}
              </Typography>
            </Button>
          </Box>

          {bagMessage && (
            <Typography sx={{ fontSize: 12, color: COLORS.muted, mb: 1 }}>
              {bagMessage}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}