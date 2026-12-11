import { Box, Container, Grid, Typography, Button, Dialog, DialogContent, IconButton } from "@mui/material";
import { ArrowLeft, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { designTokens as tokens } from "@/theme/designTokens";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";
import { useState, useRef } from "react";
import { HopeStoryBridge } from "@/components/HopeStoryBridge";

interface ProgramDetailProps {
  id: string;
  title: string;
  description: string;
  impact: string;
  gallery: string[];
}

export function ProgramDetail({ id, title, description, impact, gallery }: ProgramDetailProps) {
  const { language } = useLanguage();
  const [, navigate] = useLocation();
  const [photo, setPhoto] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const move = (delta: number) => setPhoto(i => i === null ? null : (i + delta + gallery.length) % gallery.length);
  const related: Record<string,string[]> = {"la-garra":["refugio-roofs"],"refugio":["refugio-roofs"],"campamento-juvenil":["camp-soy-hijo","soy-luz"],"viajes-misioneros":["missions-health","westmont-college"],"banda-de-la-paz":["patriotic-parade"]};

  return (
    <Box sx={{ minHeight: "100vh", pt: { xs: 12, md: 14 }, pb: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: { xs: 300, md: 500 },
          overflow: "hidden",
          mb: { xs: 4, md: 6 },
        }}
      >
        <Box
          component="img"
          src={gallery[0]}
          decoding="async"
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(31,31,31,0.6), rgba(31,31,31,0.1))",
            display: "flex",
            alignItems: "flex-end",
            p: { xs: 3, md: 5 },
          }}
        >
          <Box>
            <Button
              startIcon={<ArrowLeft size={18} />}
              onClick={() => navigate("/programas")}
              sx={{
                color: tokens.color.warmWhite,
                mb: 2,
                textTransform: "none",
                fontSize: "0.95rem",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              {language === "es" ? "Volver" : "Back"}
            </Button>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2rem", md: "3.2rem" },
                fontWeight: 900,
                color: tokens.color.warmWhite,
                fontFamily: tokens.font.display,
              }}
            >
              {title}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="lg">
        {/* Description Section */}
        <Grid container spacing={6} sx={{ mb: { xs: 8, md: 10 } }}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.8rem", md: "2.4rem" },
                fontWeight: 900,
                color: tokens.color.graphite,
                mb: 3,
                fontFamily: tokens.font.display,
              }}
            >
              {language === "es" ? "Acerca de este programa" : "About this program"}
            </Typography>
            <Typography
              sx={{
                fontSize: "1.05rem",
                color: tokens.color.graphiteSoft,
                lineHeight: 1.85,
              }}
            >
              {description}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.8rem", md: "2.4rem" },
                fontWeight: 900,
                color: tokens.color.graphite,
                mb: 3,
                fontFamily: tokens.font.display,
              }}
            >
              {language === "es" ? "Impacto Diario" : "Daily Impact"}
            </Typography>
            <Typography
              sx={{
                fontSize: "1.05rem",
                color: tokens.color.graphiteSoft,
                lineHeight: 1.85,
              }}
            >
              {impact}
            </Typography>
          </Grid>
        </Grid>

        {/* Gallery Section */}
        <Box sx={{ mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.4rem" },
              fontWeight: 900,
              color: tokens.color.graphite,
              mb: 4,
              fontFamily: tokens.font.display,
            }}
          >
            {language === "es" ? "Galería de Impacto" : "Impact Gallery"}
          </Typography>
          <Grid container spacing={3}>
            {gallery.map((image, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Box component="button" type="button" onClick={()=>setPhoto(idx)} aria-label={`${language === "es" ? "Ampliar fotografía" : "Enlarge photograph"} ${idx + 1}`} sx={{position:"relative",display:"block",width:"100%",borderRadius:tokens.radius.lg,overflow:"hidden",p:0,border:0,cursor:"pointer","&:focus-visible":{outline:"3px solid #a87900",outlineOffset:4}}}>
                <Box
                  component="img"
                  src={image}
                  loading="lazy"
                  decoding="async"
                  alt={`${title} ${idx + 1}`}
                  sx={{
                    width: "100%",
                    aspectRatio: "4/3",
                    display: "block",
                    objectFit: "cover",
                    borderRadius: tokens.radius.lg,
                    boxShadow: `0 4px 12px rgba(0, 0, 0, 0.08)`,
                    transition: `all 400ms ${tokens.easing.premium}`,
                    cursor: "pointer",
                    "&:hover": {
                      transform: "scale(1.03)",
                      boxShadow: `0 12px 32px rgba(0, 0, 0, 0.15)`,
                    },
                  }}
                />
                <Box sx={{position:"absolute",right:12,bottom:12,p:1,borderRadius:"50%",background:"#242424dd",color:"#fff",display:"flex"}}><Maximize2 size={17}/></Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Dialog open={photo!==null} onClose={()=>setPhoto(null)} maxWidth="lg" fullWidth aria-label={language==="es"?"Galería":"Gallery"} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}if(e.key==="ArrowRight"){e.preventDefault();move(1);}}}>
          <DialogContent sx={{p:0,bgcolor:"#181818",color:"#fff"}}>
            <Box sx={{display:"flex",alignItems:"center",justifyContent:"space-between",px:2}}><Typography aria-live="polite">{photo===null?0:photo+1} / {gallery.length}</Typography><IconButton aria-label={language==="es"?"Cerrar":"Close"} onClick={()=>setPhoto(null)} sx={{color:"white",minWidth:44,minHeight:44}}><X/></IconButton></Box>
            {photo!==null&&<Box onTouchStart={e=>{touchStart.current=e.touches[0]?.clientX??null;}} onTouchEnd={e=>{const start=touchStart.current;touchStart.current=null;const end=e.changedTouches[0]?.clientX;if(start!==null&&end!==undefined&&Math.abs(end-start)>55)move(end<start?1:-1);}} sx={{touchAction:"pan-y"}}><Box component="img" src={gallery[photo]} alt={`${title} ${photo+1}`} sx={{width:"100%",maxHeight:"70dvh",objectFit:"contain",display:"block"}}/></Box>}
            <Box sx={{display:"flex",justifyContent:"space-between",alignItems:"center",px:2,py:1}}><IconButton disabled={gallery.length<2} aria-label={language==="es"?"Anterior":"Previous"} onClick={()=>move(-1)} sx={{color:"white",minWidth:44,minHeight:44}}><ChevronLeft/></IconButton><Typography>{title}</Typography><IconButton disabled={gallery.length<2} aria-label={language==="es"?"Siguiente":"Next"} onClick={()=>move(1)} sx={{color:"white",minWidth:44,minHeight:44}}><ChevronRight/></IconButton></Box>
          </DialogContent>
        </Dialog>
        {/* CTA Section */}
        <Box
          sx={{
            backgroundColor: tokens.color.warmSand,
            borderRadius: tokens.radius.xl,
            p: { xs: 4, md: 6 },
            textAlign: "center",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.4rem" },
              fontWeight: 900,
              color: tokens.color.graphite,
              mb: 2,
              fontFamily: tokens.font.display,
            }}
          >
            {language === "es" ? "¿Quieres apoyar este programa?" : "Want to support this program?"}
          </Typography>
          <Typography
            sx={{
              fontSize: "1rem",
              color: tokens.color.graphiteSoft,
              mb: 4,
              maxWidth: "500px",
              mx: "auto",
            }}
          >
            {language === "es"
              ? "Tu contribución hace una diferencia real en la vida de nuestros estudiantes."
              : "Your contribution makes a real difference in the lives of our students."}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={()=>navigate("/donar")}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: "0.95rem",
              fontWeight: 700,
              borderRadius: tokens.radius.pill,
            }}
          >
            {language === "es" ? "Donar Ahora" : "Donate Now"}
          </Button>
        </Box>
      </Container>
      {related[id]&&<HopeStoryBridge slugs={related[id]} variant="program"/>}
    </Box>
  );
}
