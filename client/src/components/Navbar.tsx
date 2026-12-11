import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Toolbar,
  useMediaQuery,
} from "@mui/material";
import { Close as CloseIcon, Menu as MenuIcon } from "@mui/icons-material";
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Language, useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";
import { ChristmasGarland, useChristmasGarland } from "./ChristmasGarland";

const navLinks = [
  { label: { es: "Inicio", en: "Home" }, href: "/" },
  { label: { es: "Acerca de", en: "About" }, href: "/acerca-de" },
  { label: { es: "Quienes Somos", en: "Who We Are" }, href: "/nosotros" },
  {
    label: { es: "Misioneros", en: "Impact & Missions" },
    href: "/programas",
  },
  {
    label: { es: "Alcance Comunitario", en: "Community Outreach" },
    href: "/hope-builders",
  },
  {
    label: { es: "Transparencia", en: "Transparency" },
    href: "/transparencia",
  },
  { label: { es: "Hope en Acción", en: "Hope in Action" }, href: "/hope-in-action" },
  { label: { es: "Contacto", en: "Contact" }, href: "/contacto" },
];

const navTransition = `all 220ms ${tokens.easing.premium}`;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const desktop = useMediaQuery("(min-width:900px)");
  useEffect(() => { if (desktop) setMobileOpen(false); }, [desktop]);
  const { sections, height, reserve, mobile } = useChristmasGarland();
  const [location] = useLocation();
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const drawerContent = (
    <Box
      sx={{
        width: 320,
        minHeight: "100%",
        backgroundColor: tokens.color.ivory,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2.5,
          borderBottom: `1px solid ${tokens.color.line}`,
        }}
      >
        <Box
          component={Link}
          href="/"
          onClick={() => setMobileOpen(false)}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <Box
            component="img"
            src="/new-hope-logo.png"
            alt="New Hope Opportunities Honduras"
            sx={{ width: 136, height: "auto", display: "block" }}
          />
        </Box>
        <IconButton
          onClick={() => setMobileOpen(false)}
          size="small"
          sx={{ color: tokens.color.graphite }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <List sx={{ px: 2, py: 2 }}>
        {navLinks.map(link => {
          const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href + "/"));
          return (
            <ListItem key={link.href} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: tokens.radius.pill,
                  px: 2,
                  py: 1.35,
                  color: isActive
                    ? tokens.color.graphite
                    : tokens.color.graphiteSoft,
                  backgroundColor: isActive
                    ? "rgba(242, 185, 0, 0.12)"
                    : "transparent",
                  transition: navTransition,
                  "&:hover": {
                    backgroundColor: "rgba(242, 185, 0, 0.11)",
                    color: tokens.color.graphite,
                    transform: "translateX(3px)",
                  },
                }}
              >
                <ListItemText
                  primary={link.label[language]}
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontFamily: tokens.font.body,
                      fontSize: "0.98rem",
                      fontWeight: isActive ? 700 : 560,
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box
        sx={{
          px: 3,
          pt: 2.5,
          pb: 3,
          borderTop: `1px solid ${tokens.color.line}`,
        }}
      >
        <Select
          value={language}
          onChange={event =>
            handleLanguageChange(event.target.value as Language)
          }
          size="small"
          fullWidth
          sx={{ mb: 2, backgroundColor: tokens.color.warmWhite }}
        >
          <MenuItem value="es">Español</MenuItem>
          <MenuItem value="en">English</MenuItem>
        </Select>

        <Button
          fullWidth
          component={Link}
          href="/donar"
          variant="contained"
          color="primary"
          onClick={() => setMobileOpen(false)}
          sx={{ minHeight: 48 }}
        >
          {language === "es" ? "Donar ahora" : "Donate now"}
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: mobile ? "#fffdf7" : "rgba(255, 253, 247, 0.86)",
          backdropFilter: mobile ? "none" : "blur(18px)",
          WebkitBackdropFilter: mobile ? "none" : "blur(18px)",
          paddingTop: `${reserve}px`,
          overflow: "visible",
        }}
      >
        <ChristmasGarland sections={sections} height={height} />
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 76, md: 124, lg: 88 },
              display: { xs: "flex", md: "grid", lg: "flex" },
              gridTemplateColumns: { md: "1fr auto" },
              gridTemplateRows: { md: "76px 48px" },
              gridTemplateAreas: { md: ' "logo actions" "nav nav" ' },
              alignItems: "center",
              justifyContent: "space-between",
              gap: { xs: 2, md: 0, lg: 1, xl: 2 },
            }}
          >
            <Box
              component={Link}
              href="/"
              aria-label="New Hope Opportunities Honduras home"
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                flexShrink: 0,
                gridArea: "logo",
                justifySelf: "start",
                "&:hover": {
                  opacity: 0.9,
                },
              }}
            >
              <Box
                component="img"
                src="/new-hope-logo.png"
                alt="New Hope Opportunities Honduras"
                sx={{
                  width: { xs: 145, md: 170, lg: 145, xl: 180 },
                  height: "auto",
                  display: "block",
                }}
              />
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
                gridArea: "nav",
                alignSelf: "center",
                mx: { md: 0, lg: 0 },
                gap: { md: 0.25, lg: 0, xl: 0.15 },
                minWidth: 0,
              }}
            >
              {navLinks.map(link => {
                const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href + "/"));

                return (
                  <Button
                    key={link.href}
                    component={Link}
                    href={link.href}
                    variant="text"
                    sx={{
                      px: { md: 0.8, lg: 0.4, xl: 0.8 },
                      py: 1,
                      minHeight: 42,
                      minWidth: "fit-content",
                      borderRadius: tokens.radius.pill,
                      whiteSpace: "nowrap",
                      textTransform: "none",
                      color: isActive
                        ? tokens.color.graphite
                        : tokens.color.graphiteSoft,
                      backgroundColor: isActive
                        ? "rgba(242,185,0,.12)"
                        : "transparent",
                      fontSize: {
                        md: "0.84rem",
                        lg: "0.76rem",
                        xl: "0.82rem",
                      },
                      fontWeight: isActive ? 700 : 560,
                      transition: navTransition,
                      "&:hover": {
                        backgroundColor: "rgba(242,185,0,.10)",
                        color: tokens.color.graphite,
                      },
                    }}
                  >
                    {link.label[language]}
                  </Button>
                );
              })}
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: { md: 1, lg: 0.5, xl: 1 },
                gridArea: "actions",
                justifySelf: "end",
                flexShrink: 0,
              }}
            >
              <Select
                value={language}
                onChange={event =>
                  handleLanguageChange(event.target.value as Language)
                }
                size="small"
                sx={{
                  width: { md: 70, lg: 62, xl: 70 },
                  height: 40,
                  borderRadius: tokens.radius.pill,
                  backgroundColor: "rgba(255,255,255,.7)",
                  "& .MuiSelect-select": {
                    py: 1,
                    fontSize: "0.82rem",
                  },
                }}
              >
                <MenuItem value="es">ES</MenuItem>
                <MenuItem value="en">EN</MenuItem>
              </Select>

              <Button
                component={Link}
                href="/donar"
                variant="contained"
                color="primary"
                sx={{
                  minHeight: 42,
                  px: { md: 2.3, lg: 1.4, xl: 2.3 },
                  borderRadius: tokens.radius.pill,
                  textTransform: "none",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {language === "es" ? "Donar" : "Donate"}
              </Button>
            </Box>

            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label={language === "es" ? "Abrir menú de navegación" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              sx={{
                display: { xs: "inline-flex", md: "none" },
                color: tokens.color.graphite,
                border: `1px solid ${tokens.color.line}`,
                backgroundColor: "rgba(255,255,255,.7)",
                "&:hover": {
                  backgroundColor: "rgba(242,185,0,.10)",
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Match the fixed header height across MUI breakpoints. */}
      <Box aria-hidden="true" sx={{ height: { xs: 76 + reserve, md: 124 + reserve, lg: 88 + reserve } }} />

      <Drawer
        anchor="right"
        open={mobileOpen && !desktop}
        onClose={() => setMobileOpen(false)}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
