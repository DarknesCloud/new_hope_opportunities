import { HopeStoryBridge } from "@/components/HopeStoryBridge";
import { Box } from "@mui/material";
import { Footer } from "@/components/Footer";
import { HopeBuilderHero } from "@/components/HopeBuilderHero";
import { HopeBuilderIntroduction } from "@/components/HopeBuilderIntroduction";
import { WhatItMeansHopeBuilder } from "@/components/WhatItMeansHopeBuilder";
import { ImpactExamples } from "@/components/ImpactExamples";
import { HopeBuilderRegistration } from "@/components/HopeBuilderRegistration";
import { HopeBuilderClosing } from "@/components/HopeBuilderClosing";
import { useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";

export default function HopeBuilders() {
  const { language } = useLanguage();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: tokens.color.ivory,
      }}
    >
      <HopeBuilderHero />
      <HopeBuilderIntroduction />
      <WhatItMeansHopeBuilder />
      <ImpactExamples />
      <HopeBuilderRegistration />
      <HopeBuilderClosing />
      <Box sx={{ flex: 1 }} />
      <HopeStoryBridge variant="community" slugs={["desks-donation","childrens-day","first-aid"]} />
      <Footer language={language} />
    </Box>
  );
}
