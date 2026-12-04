import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import {
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { ChangeEvent, FormEvent, useState } from "react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import contactGraduation from "@/assets/photos/contacto.jpg";
import { designTokens as tokens } from "@/theme/designTokens";

interface ContactFormData {
  fullName: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

type ContactCopy = {
  title: string;
  formTitle: string;
  formBody: string;
  fields: {
    fullName: string;
    email: string;
    organization: string;
    subject: string;
    message: string;
  };
  submit: string;
  submitted: string;
  contactTitle: string;
  officeLabel: string;
  responseLabel: string;
  emailLabel: string;
  missionTitle: string;
  missionIntro: string;
};

const contactCopy: Record<"es" | "en", ContactCopy> = {
  es: {
    title: "Confianza construida sobre acciones, no sobre promesas.",
    formTitle: "¡Nos encantaría saber de ti!",
    formBody:
      "Comparte tu interés y nuestro equipo podrá orientarte sobre programas, donaciones, reportes y visitas institucionales.",
    fields: {
      fullName: "Nombre completo",
      email: "Correo electrónico",
      organization: "Organización o empresa",
      subject: "Motivo de contacto",
      message: "Mensaje",
    },
    submit: "Enviar mensaje",
    submitted: "Mensaje enviado correctamente",
    contactTitle: "Información de contacto",
    officeLabel: "Ubicación",
    responseLabel: "Teléfono",
    emailLabel: "Correo",
    missionTitle: "¿Tienes preguntas sobre los viajes misioneros de corto plazo?",
    missionIntro: "Comunícate con nuestro Director de Equipos Misioneros",
  },
  en: {
    title: "Trust built on actions, not promises.",
    formTitle: "We would love to hear from you!",
    formBody:
      "Share your interest and our team can guide you on programs, donations, reports, and institutional visits.",
    fields: {
      fullName: "Full name",
      email: "Email address",
      organization: "Organization or company",
      subject: "Reason for contact",
      message: "Message",
    },
    submit: "Send message",
    submitted: "Message sent successfully",
    contactTitle: "Contact information",
    officeLabel: "Location",
    responseLabel: "Phone",
    emailLabel: "Email",
    missionTitle: "Have questions about short term mission trips?",
    missionIntro: "Reach out to our Mission Teams Director",
  },
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.warmWhite,
    fontFamily: tokens.font.body,
    transition: `all 220ms ${tokens.easing.premium}`,
    "& fieldset": { borderColor: tokens.color.lineStrong },
    "&:hover fieldset": { borderColor: "rgba(242,185,0,0.55)" },
    "&.Mui-focused": {
      boxShadow: "0 0 0 4px rgba(242,185,0,0.10)",
    },
    "&.Mui-focused fieldset": {
      borderColor: tokens.color.hopeGold,
      borderWidth: 1.5,
    },
  },
  "& .MuiInputLabel-root": {
    fontFamily: tokens.font.body,
    color: tokens.color.graphiteMuted,
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: tokens.color.graphite,
  },
  "& .MuiOutlinedInput-input, & .MuiOutlinedInput-inputMultiline": {
    fontFamily: tokens.font.body,
    color: tokens.color.graphite,
  },
};

export function Contacto() {
  const { language } = useLanguage();
  const copy = contactCopy[language];
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    organization: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [website, setWebsite] = useState("");
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData(current => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setSendError(false);
    setSubmitted(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          data: { ...formData, page: window.location.href },
          meta: { startedAt, honeypot: website },
        }),
      });
      if (!response.ok) throw new Error("Email delivery failed");
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        organization: "",
        subject: "",
        message: "",
      });
      setStartedAt(Date.now());
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: tokens.color.ivory }}>
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          backgroundImage: `linear-gradient(90deg, rgba(28,28,27,0.96) 0%, rgba(28,28,27,0.86) 48%, rgba(28,28,27,0.66) 100%), url(${contactGraduation})`,
          backgroundSize: "cover",
          backgroundPosition: { xs: "center center", md: "center 42%" },
          color: tokens.color.warmWhite,
          py: { xs: 8, md: 11 },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 18% 20%, rgba(242,185,0,0.16), transparent 32%), radial-gradient(circle at 86% 8%, rgba(255,255,255,0.08), transparent 28%)",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ maxWidth: 900 }}>
            <Typography
              component="h1"
              variant="h1"
              sx={{
                fontSize: { xs: "2.35rem", md: "4.1rem" },
                lineHeight: 1.03,
                maxWidth: 980,
                mb: 0,
                color: tokens.color.warmWhite,
              }}
            >
              {copy.title}
            </Typography>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1.08fr) minmax(0, 0.92fr)" },
              gap: { xs: 4, md: 5 },
              alignItems: "start",
            }}
          >
            <Box
              className="hope-card-premium"
              component="form"
              data-contact-managed="true"
              onSubmit={handleSubmit}
              sx={{ p: { xs: 3, md: 4.5 } }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: tokens.color.graphite,
                  fontSize: { xs: "1.85rem", md: "2.45rem" },
                  mb: 1.5,
                }}
              >
                {copy.formTitle}
              </Typography>
              <Typography
                sx={{
                  color: tokens.color.graphiteSoft,
                  fontFamily: tokens.font.body,
                  lineHeight: 1.78,
                  mb: 3.2,
                  maxWidth: 680,
                }}
              >
                {copy.formBody}
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  required
                  name="fullName"
                  label={copy.fields.fullName}
                  value={formData.fullName}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  required
                  name="email"
                  type="email"
                  label={copy.fields.email}
                  value={formData.email}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  name="organization"
                  label={copy.fields.organization}
                  value={formData.organization}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  required
                  name="subject"
                  label={copy.fields.subject}
                  value={formData.subject}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  required
                  multiline
                  minRows={5}
                  name="message"
                  label={copy.fields.message}
                  value={formData.message}
                  onChange={handleChange}
                  sx={{ ...fieldSx, gridColumn: { xs: "auto", md: "1 / -1" } }}
                />
              </Box>

              <Button
                type="submit"
                disabled={sending}
                variant="contained"
                endIcon={
                  submitted ? <CheckCircle2 size={18} /> : <Send size={18} />
                }
                sx={{
                  mt: 3,
                  minHeight: 52,
                  px: 3.5,
                  backgroundColor: tokens.color.graphite,
                  color: tokens.color.warmWhite,
                  "&:hover": {
                    backgroundColor: tokens.color.graphiteDark,
                    transform: "translateY(-2px)",
                    boxShadow: tokens.shadow.elevated,
                  },
                }}
              >
                {sending ? (language === "es" ? "Enviando..." : "Sending...") : submitted ? copy.submitted : copy.submit}
              </Button>
              {sendError && <Typography role="alert" sx={{ mt: 2, color: "#ae3630" }}>{language === "es" ? "No pudimos enviar tu mensaje. Inténtalo nuevamente o escríbenos por correo." : "We couldn't send your message. Please try again or email us directly."}</Typography>}
              <Box sx={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }} aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></Box>
            </Box>

            <Box sx={{ display: "grid", gap: 2 }}>
              <Box
                className="hope-card-base"
                sx={{
                  p: { xs: 3, md: 3.5 },
                  backgroundColor: tokens.color.graphite,
                  color: tokens.color.warmWhite,
                }}
              >
                <Typography
                  variant="h3"
                  sx={{
                    color: tokens.color.warmWhite,
                    fontSize: "1.65rem",
                    mb: 1.4,
                  }}
                >
                  {copy.contactTitle}
                </Typography>
                <Box sx={{ display: "grid", gap: 1.5 }}>
                  <Box
                    sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}
                  >
                    <MapPin
                      size={18}
                      color={tokens.color.hopeGold}
                      style={{ marginTop: 3 }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: tokens.font.body,
                          fontSize: "0.78rem",
                          fontWeight: 900,
                          color: "rgba(255,255,255,0.45)",
                          textTransform: "uppercase",
                          letterSpacing: "0.10em",
                        }}
                      >
                        {copy.officeLabel}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: tokens.font.body,
                          color: "rgba(255,255,255,0.78)",
                          lineHeight: 1.6,
                        }}
                      >
                        Rivera Hernández, San Pedro Sula, Honduras
                      </Typography>
                    </Box>
                  </Box>
                  <Box
                    sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}
                  >
                    <Phone
                      size={18}
                      color={tokens.color.hopeGold}
                      style={{ marginTop: 3 }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: tokens.font.body,
                          fontSize: "0.78rem",
                          fontWeight: 900,
                          color: "rgba(255,255,255,0.45)",
                          textTransform: "uppercase",
                          letterSpacing: "0.10em",
                        }}
                      >
                        {copy.responseLabel}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: tokens.font.body,
                          color: "rgba(255,255,255,0.78)",
                          lineHeight: 1.6,
                        }}
                      >
                        (530) 566-4003
                      </Typography>
                    </Box>
                  </Box>
                  <Box
                    sx={{ display: "flex", gap: 1.4, alignItems: "flex-start" }}
                  >
                    <Mail
                      size={18}
                      color={tokens.color.hopeGold}
                      style={{ marginTop: 3 }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: tokens.font.body,
                          fontSize: "0.78rem",
                          fontWeight: 900,
                          color: "rgba(255,255,255,0.45)",
                          textTransform: "uppercase",
                          letterSpacing: "0.10em",
                        }}
                      >
                        {copy.emailLabel}
                      </Typography>
                      <Link
                        href="mailto:marnec@nhohonduras.org"
                        sx={{
                          color: tokens.color.hopeGoldSoft,
                          textDecoration: "none",
                          fontFamily: tokens.font.body,
                        }}
                      >
                        marnec@nhohonduras.org
                      </Link>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid rgba(255,255,255,0.18)" }}>
                  <Typography component="h3" sx={{ fontFamily: tokens.font.display, fontSize: { xs: "1.2rem", md: "1.35rem" }, fontWeight: 800, color: tokens.color.warmWhite, lineHeight: 1.3, mb: 1 }}>
                    {copy.missionTitle}
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.65, mb: 2 }}>
                    {copy.missionIntro}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: "1.05rem", color: tokens.color.warmWhite, mb: 1.5 }}>
                    Caleb Foster
                  </Typography>
                  <Box sx={{ display: "grid", gap: 1.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.4 }}>
                      <Phone size={18} color={tokens.color.hopeGold} style={{ flexShrink: 0 }} />
                      <Link href="tel:+13039903287" sx={{ color: tokens.color.hopeGoldSoft, fontWeight: 650, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                        303-990-3287
                      </Link>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.4, minWidth: 0 }}>
                      <Mail size={18} color={tokens.color.hopeGold} style={{ flexShrink: 0 }} />
                      <Link href="mailto:calebf@nhohonduras.org" sx={{ color: tokens.color.hopeGoldSoft, fontWeight: 650, textDecoration: "none", overflowWrap: "anywhere", minWidth: 0, "&:hover": { textDecoration: "underline" } }}>
                        calebf@nhohonduras.org
                      </Link>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer language={language} />
    </Box>
  );
}
