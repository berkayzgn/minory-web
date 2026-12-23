import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import type { Locale } from "../../data/chords/catalog";
import { AppBand } from "../AppBand";
import { Footer } from "../Footer";
import { Navbar } from "../Navbar";

export function PageLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  const { pathname } = useLocation();

  // [data-rv] blokları: ekranın altında kalanlar gizlenir, görününce belirir
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("rv-in");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-rv]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">{locale === "tr" ? "İçeriğe atla" : "Skip to content"}</a>
      <AppBand locale={locale} />
      <Navbar locale={locale} />
      {children}
      <Footer locale={locale} />
    </>
  );
}
