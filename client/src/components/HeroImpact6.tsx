import { Box, Button, Container, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";

// Import images
import kid1 from "@/assets/photos/kids/DSC02058.JPG";
import kid2 from "@/assets/photos/kids/DSC02309.JPG";
import kid3 from "@/assets/photos/kids/DSC02332.JPG";
import kid4 from "@/assets/photos/kids/DSC04857.JPG";
import kid5 from "@/assets/photos/kids/DSC04856.JPG";
import kid6 from "@/assets/photos/kids/DSC04845.JPG";

interface HeroImpact6Props {
  onSponsorClick?: () => void;
}

const KIDS_IMAGES = [kid1, kid2, kid3, kid4, kid5, kid6];

export function HeroImpact6({ onSponsorClick }: HeroImpact6Props) {
  const { language } = useLanguage();

  const content = {
    es: {
      title: "Transformando vidas en la comunidad de Rivera Hernández a través del amor y la educación centrados en Cristo",
      subtitle:
        "New Hope Opportunities acompaña a niños, jóvenes y familias con educación cristiana, formación integral y oportunidades reales para construir un futuro mejor desde Rivera Hernández.",
      donateBtn: "Donar ahora",
    },
    en: {
      title: "Transforming lives in the Rivera Hernandez community through Christ-centered love and education",
      subtitle:
        "New Hope Opportunities accompanies children, youth and families with Christian education, comprehensive training and real opportunities to build a better future from Rivera Hernández.",
      donateBtn: "Donate now",
    },
  }[language];

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        background: `linear-gradient(135deg, ${tokens.color.ivory} 0%, ${tokens.color.warmWhite} 48%, ${tokens.color.hopeGoldPale} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Grid Background */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(52, 52, 52, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 52, 52, 0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.55), transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 8, md: 11 },
        }}
      >
        {/* Two Column Layout */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1fr)" },
            gap: { xs: 4, md: 6 },
            alignItems: "center",
          }}
        >
          {/* LEFT COLUMN: Text Block */}
          <Box sx={{ maxWidth: 610, minWidth: 0 }}>
            {/* Title */}
            <Typography
              component="h1"
              variant="h1"
              sx={{
                maxWidth: 560,
                fontSize: { xs: "clamp(2rem, 7vw, 3rem)", md: "clamp(2.7rem, 4vw, 3.6rem)" },
                lineHeight: 1.04,
                letterSpacing: "-0.045em",
                overflowWrap: "break-word",
                mb: { xs: 3, md: 3.5 },
              }}
            >
              {content.title}
            </Typography>

            {/* Subtitle */}
            <Typography
              component="p"
              variant="subtitle1"
              sx={{
                maxWidth: 560,
                color: tokens.color.graphiteSoft,
                mb: { xs: 4, md: 5 },
              }}
            >
              {content.subtitle}
            </Typography>

            {/* Donation CTA */}
            <Button
              href="/donar"
              onClick={onSponsorClick ? (event) => {
                if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onSponsorClick();
              } : undefined}
              variant="contained"
              color="primary"
              endIcon={<ArrowRight size={18} />}
              sx={{ minHeight: 54, px: 3.2, fontSize: "0.98rem" }}
            >
              {content.donateBtn}
            </Button>
          </Box>

          {/* RIGHT COLUMN: 3x2 Grid of Kids Images */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: { xs: 1.5, md: 2 },
              alignContent: "start",
            }}
          >
            {KIDS_IMAGES.map((image, index) => (
              <Box
                key={index}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: tokens.radius.lg,
                  aspectRatio: "3 / 4",
                  background: tokens.color.hopeGoldPale,
                  boxShadow: "0 4px 12px rgba(52, 52, 52, 0.08)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 24px rgba(52, 52, 52, 0.12)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={image}
                  alt={`${language === "es" ? "Estudiante" : "Student"} ${index + 1} - New Hope Opportunities`}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    filter: "saturate(1.05) contrast(1.08) brightness(0.98)",
                  }}
                />
                {/* Subtle overlay gradient */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, rgba(242, 185, 0, 0.06) 0%, rgba(52, 52, 52, 0.02) 100%)`,
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
