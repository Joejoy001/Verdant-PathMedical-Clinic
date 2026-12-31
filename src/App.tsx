import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import {
  About,
  Different,
  Insurance,
  Services,
  Team,
} from "./components/Sections";
import { Contact, Faq, Footer } from "./components/Contact";
import { Dashboard } from "./components/Dashboard";
import { AccessibilityStatement, PrivacyPolicy } from "./components/Legal";
import { CLINIC } from "./data";

type Route = "/" | "/privacy-policy" | "/accessibility-statement" | "/dashboard";

function routeFromPath(pathname: string): Route {
  if (pathname === "/privacy-policy") return "/privacy-policy";
  if (pathname === "/accessibility-statement") return "/accessibility-statement";
  if (pathname === "/dashboard") return "/dashboard";
  return "/";
}

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    routeFromPath(window.location.pathname)
  );
  const [showCall, setShowCall] = useState(false);

  useEffect(() => {
    const onPop = () => {
      setRoute(routeFromPath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (route !== "/") return;
    const id = window.setTimeout(() => setShowCall(true), 45000);
    return () => window.clearTimeout(id);
  }, [route]);

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, "", path);
    setRoute(routeFromPath(path));
    window.scrollTo({ top: 0 });
  }, []);

  const scrollToContact = useCallback(() => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  }, []);

  if (route === "/privacy-policy") {
    return <PrivacyPolicy onBack={() => navigate("/")} />;
  }
  if (route === "/accessibility-statement") {
    return <AccessibilityStatement onBack={() => navigate("/")} />;
  }
  if (route === "/dashboard") {
    return <Dashboard onBack={() => navigate("/")} />;
  }

  return (
    <main className="bg-background">
      <Header onBook={scrollToContact} />
      <Hero onBook={scrollToContact} />
      <About />
      <Services />
      <Different />
      <Insurance />
      <Team />
      <Contact />
      <Faq />
      <Footer onNavigate={navigate} />

      {showCall && (
        <a
          href={CLINIC.phoneHref}
          className="fixed bottom-4 right-4 z-40 rounded-full bg-primary px-5 py-3 text-primary-foreground shadow-xl sm:hidden"
          aria-label="Call clinic"
        >
          Call us
        </a>
      )}
    </main>
  );
}
