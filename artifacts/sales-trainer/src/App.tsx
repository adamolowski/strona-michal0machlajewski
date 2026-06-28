import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import { Phone, Mail, Linkedin, MapPin, Menu, X, ArrowRight, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import portret1 from "@assets/Portret_1_1782656383088.jpg";
import portret3 from "@assets/Portret_3_1782656383088.jpg";
import akcja1 from "@assets/akcja_1_1782656383088.jpg";
import logo from "@assets/logo_mm_transparent.png";

const queryClient = new QueryClient();

const navLinks = [
  { name: "O Tobie", href: "#o-tobie" },
  { name: "Obszary Współpracy", href: "#wspolpraca" },
  { name: "Dlaczego ja?", href: "#dlaczego-ja" },
  { name: "O mnie", href: "#o-mnie" },
  { name: "Kontakt", href: "#kontakt" },
];

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="h-[2px] w-[40px] bg-primary flex-shrink-0"></div>
      <span className="text-primary font-sans uppercase tracking-widest text-xs font-semibold">{text}</span>
    </div>
  );
}

function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`bg-card/60 border border-white/10 flex items-center justify-center ${className ?? ""}`}>
      <span className="text-white/20 font-sans text-xs uppercase tracking-widest text-center px-4">{label}</span>
    </div>
  );
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-md py-4 shadow-lg shadow-black/20" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-xl text-primary hover:text-white transition-colors flex items-baseline" data-testid="nav-logo">
          Michał Machłajewski<span className="text-primary font-bold">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-sans text-white/70 hover:text-primary transition-colors uppercase tracking-wider"
              data-testid={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48607490040"
            className="ml-4 bg-primary text-background px-6 py-2 rounded-sm text-sm font-sans font-medium hover:bg-primary/90 transition-colors"
            data-testid="nav-phone-cta"
          >
            +48 607 490 040
          </a>
        </nav>

        <button
          className="lg:hidden text-white hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg lg:hidden flex flex-col px-6 py-8 shadow-2xl border-t border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="py-4 text-sm font-sans text-white/80 hover:text-primary border-b border-white/5 uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48607490040"
            className="mt-8 bg-primary text-background px-6 py-3 rounded-sm text-sm font-sans font-medium text-center hover:bg-primary/90 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
            data-testid="mobile-nav-phone-cta"
          >
            +48 607 490 040
          </a>
        </div>
      )}
    </header>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

function Home() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-[58%_42%] gap-12 items-center">

            {/* Left */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div
                variants={fadeInUp}
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-xs text-primary font-sans uppercase tracking-wider"
              >
                <span className="text-[8px]">●</span> Tworzę skutecznych handlowców
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-[clamp(2rem,4vw,3rem)] font-serif text-primary leading-tight mb-8 whitespace-nowrap"
              >
                Michał Machłajewski<span className="text-primary">.</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base text-white/75 mb-10 max-w-lg leading-relaxed font-sans font-light"
              >
                Pomagam rozwijać handlowców i zespoły sprzedażowe poprzez szkolenia, warsztaty oraz mentoring w oparciu o praktykę lidera sprzedaży.
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="text-sm text-white/50 mb-10 max-w-lg leading-relaxed font-sans font-light"
              >
                Od 2017 roku rozwijam ludzi, buduję zespoły i wspieram handlowców w osiąganiu ponadprzeciętnych wyników.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <a
                  href="tel:+48607490040"
                  className="inline-flex justify-center items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-background transition-colors px-8 py-3 rounded-sm font-sans text-sm uppercase tracking-wider"
                  data-testid="hero-phone-cta"
                >
                  <Phone size={16} /> Umów rozmowę +48 607 490 040
                </a>
              </motion.div>
            </motion.div>

            {/* Right — photo placeholder (Portret 1) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="hidden lg:flex relative justify-center items-center"
            >
              <div className="relative w-full max-w-[420px] aspect-[3/4] rounded-lg overflow-hidden border border-primary/20">
                <img src={portret1} alt="Michał Machłajewski" className="absolute inset-0 w-full h-full object-cover object-top" />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border border-primary/20 rounded-lg p-3 shadow-2xl">
                  <div className="font-serif font-bold text-xl text-primary">25 mln zł+</div>
                  <div className="font-sans text-[10px] text-muted-foreground uppercase tracking-widest">roczne obroty portfolio</div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── O TOBIE ── */}
      <section id="o-tobie" className="py-24 md:py-32 relative overflow-hidden bg-card/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <SectionLabel text="O Tobie" />

              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-serif text-white mb-8 leading-snug"
              >
                Jesteś przedsiębiorcą, członkiem zarządu, szefem sprzedaży lub menedżerem HR.
              </motion.h2>

              <motion.div variants={fadeInUp} className="space-y-4 text-base text-white/75 font-sans font-light leading-relaxed mb-8">
                <p>Masz zespół handlowców. Dobrych ludzi. Zaangażowanych i ambitnych.</p>
                <p>Wykonują telefony i odbywają spotkania. Klienci oczywiście ich lubią.</p>
              </motion.div>

              <motion.p variants={fadeInUp} className="text-primary font-sans font-semibold mb-5 uppercase tracking-widest text-sm">
                A mimo to:
              </motion.p>

              <motion.ul variants={fadeInUp} className="space-y-3 mb-10">
                {[
                  "procesy sprzedażowe ciągną się miesiącami,",
                  "klienci proszą o ofertę i znikają,",
                  "albo kupują tam gdzie taniej.",
                  "Konwersja jest niższa niż powinna,",
                  "nowi handlowcy długo się wdrażają,",
                  "doświadczeni stoją w miejscu,",
                  "manager nie ma czasu rozwijać ludzi.",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-primary mt-0.5 flex-shrink-0">→</span>
                    <span className="text-white/80 font-sans font-light text-sm">{item}</span>
                  </li>
                ))}
              </motion.ul>

              <motion.p variants={fadeInUp} className="text-2xl font-serif text-primary italic mb-8">
                Brzmi znajomo?
              </motion.p>

              <motion.div variants={fadeInUp}>
                <a
                  href="tel:+48607490040"
                  className="inline-flex items-center gap-2 bg-primary text-background px-8 py-3 rounded-sm font-sans text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  data-testid="otobie-cta"
                >
                  <Phone size={16} /> Porozmawiajmy +48 607 490 040
                </a>
              </motion.div>
            </motion.div>

            {/* Right — Portret 3 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9 }}
              className="hidden lg:block"
            >
              <img src={portret3} alt="Michał Machłajewski" className="w-full aspect-[3/4] rounded-lg object-cover object-center" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── OBSZARY WSPÓŁPRACY ── */}
      <section id="wspolpraca" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel text="Obszary Współpracy" />

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-serif text-white mb-14"
          >
            Obszary Współpracy
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                num: "01",
                title: "Szkolenia zespołów",
                desc: "Ze szkoleniem nie może być jak z wizytą w Las Vegas: co było w Vegas, zostaje w Vegas. Szkolenie musi zostawić po sobie ślad w postaci ukształtowanej postawy i umiejętności handlowca. To nie wiedza, tylko postawa i kompetencje są punktem wyjścia do wyniku sprzedażowego. Jestem doświadczonym menedżerem liniowym. Wielokrotnie rozwijałem osoby bez doświadczenia do poziomu handlowców robiących wyniki znacznie przekraczające branżowe maksimum. I dlatego po moich szkoleniach handlowcy mają wiarę w siebie, pracują przewidywalnie i dowożą wyniki o jakich wcześniej nie marzyli.",
                cta: "Omówmy Twoje potrzeby",
              },
              {
                num: "02",
                title: "Mentoring",
                desc: "Często handlowcy po szkoleniu potrzebują ugruntowania kompetencji nabytych podczas szkolenia. Czasem potrzebują wskazania kierunku. Czasem konsultacji konkretnej sytuacji. A czasem po prostu \u201edmuchnięcia w skrzydła\u201d. Dlatego mentoringowa praca 1 na 1, wspólna praca w terenie \u201eon the job\u201d, jest naturalnym i potrzebnym uzupełnieniem szkolenia sprzedażowego, kreującego najlepszych ludzi na rynku.",
                cta: "Omówmy Twoje potrzeby",
              },
              {
                num: "03",
                title: "Inspirujące wystąpienia",
                desc: "Najlepsze wystąpienia nie kończą się wraz z ostatnim slajdem. Zostają z ludźmi jeszcze długo po wydarzeniu. Mówię o sprzedaży, rozwoju, odpowiedzialności i przekraczaniu własnych ograniczeń. O rzeczach, które pomagają ludziom uwierzyć, że mogą osiągać więcej, niż dotychczas zakładali. Jeżeli chcesz, aby po firmowym wydarzeniu Twoi ludzie wrócili do pracy z nową energią, większą odwagą i gotowością do działania, zaproś mnie na swoją scenę.",
                cta: "Zaproś mnie na swoje wydarzenie",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } },
                }}
                className="bg-card/40 border border-white/5 hover:border-primary/25 transition-colors p-8 md:p-10 grid md:grid-cols-[80px_1fr_auto] gap-6 items-start"
              >
                <div className="font-serif text-3xl text-primary/25 font-bold leading-none pt-1">{service.num}</div>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif text-white mb-4">{service.title}</h3>
                  <p className="text-white/65 font-sans font-light text-sm leading-relaxed">{service.desc}</p>
                </div>
                <div className="md:pt-1">
                  <a
                    href="tel:+48607490040"
                    className="inline-flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-sm font-sans text-xs uppercase tracking-wider hover:bg-primary/90 transition-colors whitespace-nowrap"
                    data-testid={`service-cta-${i}`}
                  >
                    <Phone size={14} /> {service.cta}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DLACZEGO JA? ── */}
      <section id="dlaczego-ja" className="py-24 md:py-32 relative bg-card/20 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-[42%_58%] gap-16 items-center">

            {/* Left — logo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9 }}
              className="flex items-center justify-center"
            >
              <img src={logo} alt="Michał Machłajewski – Effekt Szefa Sprzedaży" className="w-full max-w-sm" style={{ filter: "drop-shadow(0 0 12px rgba(201,169,110,0.25)) brightness(1.15) contrast(1.1)" }} />
            </motion.div>

            {/* Right */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="lg:pl-8"
            >
              <SectionLabel text="Dlaczego ja?" />

              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif text-white mb-8 leading-snug">
                Dlaczego ja?
              </motion.h2>

              <motion.p variants={fadeInUp} className="text-base text-white/80 font-sans font-light leading-relaxed mb-6">
                Jestem wieloletnim praktykiem i szefem sprzedaży. Mam na koncie dziesiątki handlowców ukształtowanych od zera do branżowej czołówki. Nieustannie podnoszę swoje kompetencje i wdrażam je w realnych sytuacjach biznesowych. Ukończyłem prestiżową Szkołę Trenerów Sprzedaży al fianco®.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="mt-10 py-8 px-10 border border-primary/25 bg-primary/5 text-center"
              >
                <p className="text-xl md:text-2xl font-serif text-primary uppercase tracking-wider">
                  STWORZYŁEM DZIESIĄTKI SKUTECZNYCH HANDLOWCÓW.
                </p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── O MNIE ── */}
      <section id="o-mnie" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* Left — text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <SectionLabel text="O mnie" />

              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif text-white mb-8 leading-snug">
                O mnie
              </motion.h2>

              <div className="space-y-6 text-base text-white/75 font-sans font-light leading-relaxed">
                <motion.p variants={fadeInUp}>
                  Przygodę ze sprzedażą rozpocząłem na infolinii. Później był salon firmowy Orange, sprzedaż B2B i w końcu odpowiedzialność za klientów na terenie pięciu województw z rocznymi obrotami przekraczającymi 25 milionów złotych.
                </motion.p>

                <motion.div variants={fadeInUp} className="py-5 pl-8 border-l-2 border-primary/50 my-2">
                  <p className="font-serif italic text-lg text-primary/90">
                    Od 2017 roku rozwijam handlowców i zespoły sprzedażowe.
                  </p>
                </motion.div>

                <motion.p variants={fadeInUp}>
                  Największą motywacją dla mnie jest obserwowanie, jak handlowcy wychodzący spod mojej ręki osiągają coraz lepsze wyniki i przekraczają swoje dotychczasowe granice w sprzedaży.
                </motion.p>

                <motion.p variants={fadeInUp}>
                  Dziś łączę doświadczenie sprzedażowe, managerskie i trenerskie, pomagając firmom rozwijać kompetencje handlowców oraz budować skuteczne zespoły sprzedażowe.
                </motion.p>
              </div>

              <motion.div
                variants={fadeInUp}
                className="mt-12 py-6 border-y border-primary/20 text-center"
              >
                <p className="font-serif text-primary uppercase tracking-widest text-lg">
                  🏆 TWORZĘ SKUTECZNYCH HANDLOWCÓW.
                </p>
              </motion.div>
            </motion.div>

            {/* Right — Akcja photo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9 }}
              className="hidden lg:flex flex-col gap-4"
            >
              <img src={akcja1} alt="Michał Machłajewski podczas szkolenia" className="w-full aspect-[4/5] rounded-lg object-cover object-top" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── KONTAKT ── */}
      <section id="kontakt" className="py-24 md:py-32 relative bg-card/20 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel text="Kontakt" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-primary mb-5 max-w-2xl leading-snug">
              Porozmawiajmy o Twoim zespole sprzedaży.
            </h2>
            <p className="text-white/65 font-sans font-light max-w-xl text-base leading-relaxed">
              Niezależnie od tego, czy szukasz szkolenia, mentoringu, czy inspirującego wystąpienia – zacznijmy od rozmowy.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">

            {/* Left — contact details */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              {[
                { icon: Phone, label: "Telefon", value: "+48 607 490 040", href: "tel:+48607490040", testid: "contact-phone" },
                { icon: Mail, label: "Email", value: "michal@machlajewski.pl", href: "mailto:michal@machlajewski.pl", testid: "contact-email" },
                { icon: Linkedin, label: "LinkedIn", value: "michal-machlajewski", href: "https://linkedin.com/in/michal-machlajewski", external: true, testid: "contact-linkedin" },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  variants={fadeInUp}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex items-center gap-5 group"
                  data-testid={item.testid}
                >
                  <div className="w-11 h-11 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-0.5">{item.label}</p>
                    <p className="text-base text-white font-sans group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <motion.div variants={fadeInUp} className="flex items-center gap-5">
                <div className="w-11 h-11 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5 flex-shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-0.5">Obszar działania</p>
                  <p className="text-base text-white font-sans">Szkolenia stacjonarne i online na terenie całej Polski</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — simplified CTA box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="border border-primary/25 bg-card/20 p-10 md:p-14 h-full flex flex-col justify-center items-start gap-6">
                <h3 className="text-2xl md:text-3xl font-serif text-primary uppercase tracking-wider">
                  ZRÓBMY PIERWSZY KROK
                </h3>
                <p className="text-white/65 font-sans font-light text-base">Zadzwoń do mnie.</p>
                <a
                  href="tel:+48607490040"
                  className="inline-flex items-center gap-3 bg-primary text-background px-8 py-4 rounded-sm font-sans font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
                  data-testid="contact-cta-button"
                >
                  <Phone size={18} /> +48 607 490 040
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-sans font-light">
            © 2025 Michał Machłajewski. Wszelkie prawa zastrzeżone.
          </p>

          <nav className="flex items-center gap-6 flex-wrap justify-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-sans text-white/40 hover:text-primary transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 border border-white/15 rounded-full flex items-center justify-center text-white/40 hover:border-primary hover:text-primary transition-colors"
            data-testid="back-to-top"
            aria-label="Wróć na górę"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={Home} />
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
