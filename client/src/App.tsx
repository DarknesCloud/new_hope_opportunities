import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { MuiThemeProviderWrapper } from "./contexts/MuiThemeProvider";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Navbar } from "./components/Navbar";
import { ChristmasSnow } from "./components/ChristmasSnow";
import { ChristmasSideDecor } from "./components/ChristmasSideDecor";
import { ChristmasLetter } from "./components/ChristmasLetter";
import { ChristmasMotionControl } from "./components/ChristmasMotionControl";
import { ScrollToTop } from "./components/ScrollToTop";
import { ChatbotWidget } from "./components/ChatbotWidget";
import { SiteInteractionBridge } from "./components/SiteInteractionBridge";
import { DeveloperCredit } from "./components/DeveloperCredit";
import Home from "./pages/Home";
import { HopeInActionPage, HopeStoryPage } from "./pages/HopeInAction";
import { Nosotros } from "./pages/Nosotros";
import { Transparencia } from "./pages/Transparencia";
import { Contacto } from "./pages/Contacto";
import { Programas } from "./pages/Programas";
import { Donar } from "./pages/Donar";
import About from "./pages/About";
import HopeBuilders from "./pages/HopeBuilders";
import { QRContacto } from "./pages/QRContacto";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";

import { ProgramLaGarra } from "./pages/ProgramLaGarra";
import { ProgramBandaPaz } from "./pages/ProgramBandaPaz";
import { ProgramCHICOS } from "./pages/ProgramCHICOS";
import { ProgramRefugio } from "./pages/ProgramRefugio";
import { ProgramCampamento } from "./pages/ProgramCampamento";
import { ProgramViajesMisioneros } from "./pages/ProgramViajesMisioneros";

function Router() {
  return (
    <Switch>
      <Route path={"/qr/contacto"} component={QRContacto} />
      <Route path={"/"} component={Home} />
      <Route path={"/hope-in-action/:slug"} component={HopeStoryPage} />
      <Route path={"/hope-in-action"} component={HopeInActionPage} />
      <Route path={"/acerca-de"} component={About} />
      <Route path={"/hope-builders"} component={HopeBuilders} />
      <Route path={"/nosotros"} component={Nosotros} />
      <Route path={"/programas"} component={Programas} />
      <Route path={"/programas/la-garra"} component={ProgramLaGarra} />
      <Route path={"/programas/banda-de-la-paz"} component={ProgramBandaPaz} />
      <Route path={"/programas/chicos"} component={ProgramCHICOS} />
      <Route path={"/programas/refugio"} component={ProgramRefugio} />
      <Route path={"/programas/campamento-juvenil"} component={ProgramCampamento} />
      <Route path={"/programas/viajes-misioneros"} component={ProgramViajesMisioneros} />
      <Route path={"/donar"} component={Donar} />
      <Route path={"/transparencia"} component={Transparencia} />
      <Route path={"/contacto"} component={Contacto} />
      <Route path={"/privacidad"} component={PrivacyPolicy} />
      <Route path={"/terminos"} component={TermsOfUse} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const isQrContact = location === "/qr/contacto";
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <MuiThemeProviderWrapper>
          <LanguageProvider defaultLanguage="es">
            <TooltipProvider>
              <ScrollToTop />
              {!isQrContact && <SiteInteractionBridge />}
              <Toaster />
              {!isQrContact && <Navbar />}
              <div>
                <Router />
              </div>
              {!isQrContact && <DeveloperCredit />}
              {!isQrContact && <ChristmasSnow route={location} />}
              {!isQrContact && <ChristmasSideDecor />}
              {!isQrContact && <ChristmasLetter />}
              {!isQrContact && <ChristmasMotionControl />}
              {!isQrContact && <ChatbotWidget />}
            </TooltipProvider>
          </LanguageProvider>
        </MuiThemeProviderWrapper>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
