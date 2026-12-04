import { Box, Container, Typography } from "@mui/material";
import { FavoriteRounded } from "@mui/icons-material";
import { DonationGateway } from "@/components/DonationGateway";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";
import donateHero from "@/assets/photos/hero-hope.webp";

const copy = {
  es: {
    eyebrow: "Apoya a New Hope", title: "Una contribución mensual puede abrir nuevas oportunidades.", subtitle: "Tu apoyo fortalece la educación, formación y acompañamiento que New Hope Opportunities brinda a niños y jóvenes de Rivera Hernández.",
  },
  en: {
    eyebrow: "Support New Hope", title: "A monthly contribution can open new opportunities.", subtitle: "Your support strengthens the education, formation, and care New Hope Opportunities provides to children and young people in Rivera Hernández.",
  },
} as const;

export function Donar() {
  const { language } = useLanguage();
  const content = copy[language];
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: tokens.color.ivory }}>
      <Box
        component="header"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: tokens.color.warmWhite,
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(12, 12, 12, 0.97) 0%,
              rgba(16, 16, 16, 0.94) 30%,
              rgba(20, 20, 20, 0.78) 54%,
              rgba(20, 20, 20, 0.44) 78%,
              rgba(20, 20, 20, 0.18) 100%
            ),
            linear-gradient(
              180deg,
              rgba(20, 20, 20, 0.20) 0%,
              rgba(20, 20, 20, 0.48) 100%
            ),
            url(${donateHero})
          `,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: { xs: "58% center", md: "center 44%" },
          minHeight: { xs: 430, md: 470 },
          display: "flex",
          alignItems: "center",
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(135deg, rgba(242,185,0,0.06) 0%, transparent 42%, rgba(242,185,0,0.10) 100%)",
          },
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 1,
            py: { xs: 7, md: 10 },
          }}
        >
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 2, color: tokens.color.hopeGoldSoft }}><FavoriteRounded sx={{ fontSize: 18 }} /><Typography sx={{ fontSize: "0.78rem", fontWeight: 900, letterSpacing: "0.12em", textTransform: "uppercase" }}>{content.eyebrow}</Typography></Box>
          <Typography
            component="h1"
            sx={{
              maxWidth: { xs: 760, md: 820 },
              fontFamily: tokens.font.display,
              fontSize: { xs: "2.55rem", md: "4.25rem" },
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.055em",
              mb: 2.5,
              color: "#ffffff",
              textShadow: "0 6px 28px rgba(0,0,0,0.78)",
            }}
          >
            {content.title}
          </Typography>
          <Typography
            sx={{
              maxWidth: 720,
              color: "rgba(255,255,255,0.98)",
              fontSize: { xs: "1rem", md: "1.12rem" },
              lineHeight: 1.8,
              fontWeight: 600,
              textShadow: "0 3px 18px rgba(0,0,0,0.72)",
            }}
          >
            {content.subtitle}
          </Typography>
        </Container>
      </Box>
      <Box component="main" sx={{ flex: 1 }}>
        <DonationGateway />
      </Box>
      <Footer language={language} />
    </Box>
  );
}
