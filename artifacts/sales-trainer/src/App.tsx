import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import { Phone, Mail, Linkedin, MapPin, Menu, X, ArrowRight, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const navLinks = [
  { name: "O Tobie", href: "#o-tobie" },
  { name: "Współpraca", href: "#wspolpraca" },
  { name: "Dlaczego ja?", href: "#dlaczego-ja" },
  { name: "O mnie", href: "#o-mnie" },
  { name: "Kontakt", href: "#kontakt" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-md py-4" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-lg tracking-widest text-white hover:text-primary transition-colors">
          MICHAŁ MACHLAJEWSKI
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="w-8 h-[1px] bg-primary/50 mr-2"></div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-sans text-white/70 hover:text-primary transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48601157315"
            className="ml-4 text-xs font-sans text-primary hover:text-white transition-colors tracking-widest"
          >
            +48 601 157 315
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg md:hidden flex flex-col px-6 py-8 shadow-2xl border-t border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="py-4 text-xs font-sans text-white/80 hover:text-primary border-b border-white/5 uppercase tracking-[0.2em]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48601157315"
            className="mt-8 text-sm font-sans text-primary uppercase tracking-widest text-center"
          >
            +48 601 157 315
          </a>
        </div>
      )}
    </header>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.2, 0.65, 0.3, 0.9] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-[55%_45%] gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="mb-8">
                <span className="text-muted-foreground font-sans uppercase tracking-[0.2em] text-xs">
                  Trener Sprzedaży · od 2017
                </span>
                <div className="w-[60px] h-[1px] bg-primary mt-4"></div>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-[clamp(2rem,4vw,3.5rem)] font-serif text-primary leading-[1.3] mb-8 font-normal">
                Tworzę skutecznych handlowców.
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-base text-white/80 mb-6 max-w-md leading-relaxed font-sans font-light">
                Pomagam rozwijać handlowców i zespoły sprzedażowe poprzez szkolenia, warsztaty oraz mentoring w oparciu o praktykę lidera sprzedaży.
              </motion.p>
              
              <motion.p variants={fadeInUp} className="text-sm text-muted-foreground mb-12 max-w-md leading-relaxed font-sans font-light">
                Od 2017 roku rozwijam ludzi, buduję zespoły i wspieram handlowców w osiąganiu ponadprzeciętnych wyników.
              </motion.p>
              
              <motion.div variants={fadeInUp}>
                <Button asChild size="lg" className="h-14 px-8 bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none font-sans font-normal uppercase tracking-widest transition-all duration-500">
                  <a href="tel:+48601157315" className="flex items-center gap-4">
                    Umów rozmowę <ArrowRight size={16} className="font-light" /> +48 601 157 315
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="hidden lg:flex relative h-full justify-center items-center"
            >
              <div className="absolute right-0 text-[8rem] font-serif text-primary opacity-10 uppercase tracking-widest leading-none" style={{ writingMode: 'vertical-rl' }}>
                Sprzedaż
              </div>
              
              <div className="relative p-12 mr-16">
                {/* L-shaped corner decoration */}
                <div className="absolute top-0 left-0 w-16 h-[1px] bg-primary"></div>
                <div className="absolute top-0 left-0 w-[1px] h-16 bg-primary"></div>
                
                <div className="space-y-6">
                  <div>
                    <h2 className="text-5xl font-serif text-primary mb-2">25 mln zł+</h2>
                    <div className="w-8 h-[1px] bg-primary/30 mb-2"></div>
                    <p className="text-xs text-muted-foreground font-sans tracking-wider uppercase">roczne obroty zarządzanego portfolio</p>
                  </div>
                  <div className="pt-8">
                    <h2 className="text-5xl font-serif text-primary mb-2">od 2017</h2>
                    <p className="text-xs text-muted-foreground font-sans tracking-wider uppercase">lat doświadczenia</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O Tobie */}
      <section id="o-tobie" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12 relative">
          <div className="absolute top-0 right-6 md:right-12 text-[5rem] font-serif text-primary opacity-10 leading-none select-none">
            01
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="w-12 h-[1px] bg-primary mb-4"></div>
              <span className="text-muted-foreground font-sans uppercase tracking-[0.2em] text-xs">
                O Tobie
              </span>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-[2rem] font-serif font-normal text-white mb-6 leading-tight">
                Masz zespół handlowców. Dobrych ludzi.
              </h2>
              
              <p className="text-base text-muted-foreground font-sans font-light mb-12 max-w-2xl">
                Zaangażowanych i ambitnych. Wykonują telefony i odbywają spotkania. Klienci ich lubią.
              </p>
              
              <p className="text-primary font-sans font-semibold mb-8 uppercase tracking-widest text-sm">
                A mimo to:
              </p>
              
              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6 mb-16">
                {[
                  "procesy sprzedażowe ciągną się miesiącami",
                  "klienci proszą o ofertę i znikają",
                  "albo kupują tam gdzie taniej",
                  "Konwersja jest niższa niż powinna",
                  "nowi handlowcy długo się wdrażają",
                  "doświadczeni stoją w miejscu",
                  "manager nie ma czasu rozwijać ludzi"
                ].map((item, i) => (
                  <div key={i} className="pl-6 border-l border-primary/40">
                    <span className="text-white/70 font-sans font-light text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-16 mb-12">
                <p className="text-3xl font-serif text-primary italic">Brzmi znajomo?</p>
              </div>

              <a href="tel:+48601157315" className="inline-flex items-center gap-3 text-primary font-sans uppercase tracking-widest text-sm hover:text-white transition-colors group">
                Porozmawiajmy <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /> +48 601 157 315
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Obszary Współpracy */}
      <section id="wspolpraca" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12 relative">
          <div className="absolute top-0 right-6 md:right-12 text-[5rem] font-serif text-primary opacity-10 leading-none select-none">
            02
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16"
          >
            <div className="w-12 h-[1px] bg-primary mb-4"></div>
            <span className="text-muted-foreground font-sans uppercase tracking-[0.2em] text-xs">
              Obszary Współpracy
            </span>
          </motion.div>

          <div className="flex flex-col">
            {[
              {
                num: "01",
                title: "Szkolenia zespołów",
                desc: "Ze szkoleniem nie może być jak z wizytą w Las Vegas: co było w Vegas, zostaje w Vegas. Szkolenie musi zostawić po sobie ślad w postaci ukształtowanej postawy i umiejętności handlowca. To nie wiedza, tylko postawa i kompetencje są punktem wyjścia do wyniku sprzedażowego. Jestem doświadczonym menedżerem liniowym. Wielokrotnie rozwijałem osoby bez doświadczenia do poziomu handlowców robiących wyniki znacznie przekraczające branżowe maksimum. I dlatego po moich szkoleniach handlowcy mają wiarę w siebie, pracują przewidywalnie i dowożą wyniki o jakich wcześniej nie marzyli.",
                cta: "omówmy Twoje potrzeby"
              },
              {
                num: "02",
                title: "Mentoring",
                desc: "Często handlowcy po szkoleniu potrzebują ugruntowania kompetencji nabytych podczas szkolenia. Czasem potrzebują wskazania kierunku. Czasem konsultacji konkretnej sytuacji. A czasem po prostu „dmuchnięcia w skrzydła\". Dlatego mentoringowa praca 1 na 1, wspólna praca w terenie „on the job\", jest naturalnym i potrzebnym uzupełnieniem szkolenia sprzedażowego, kreującego najlepszych ludzi na rynku.",
                cta: "omówmy Twoje potrzeby"
              },
              {
                num: "03",
                title: "Inspirujące wystąpienia",
                desc: "Najlepsze wystąpienia nie kończą się wraz z ostatnim slajdem. Zostają z ludźmi jeszcze długo po wydarzeniu. Mówię o sprzedaży, rozwoju, odpowiedzialności i przekraczaniu własnych ograniczeń. O rzeczach, które pomagają ludziom uwierzyć, że mogą osiągać więcej, niż dotychczas zakładali. Jeżeli chcesz, aby po firmowym wydarzeniu Twoi ludzie wrócili do pracy z nową energią, większą odwagą i gotowością do działania, zaproś mnie na swoją scenę.",
                cta: "Zaproś mnie na swoje wydarzenie"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1 } }
                }}
                className="py-12 border-b border-white/5 grid md:grid-cols-[100px_1fr_auto] gap-8 md:gap-12 items-start"
              >
                <div className="text-3xl font-serif text-primary/30 leading-none">
                  {service.num}
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-white mb-6 font-normal">{service.title}</h3>
                  <p className="text-muted-foreground font-sans font-light leading-relaxed max-w-3xl mb-8">
                    {service.desc}
                  </p>
                </div>
                <div className="md:pt-2">
                  <a href="tel:+48601157315" className="inline-flex items-center gap-3 text-primary font-sans uppercase tracking-widest text-xs hover:text-white transition-colors group whitespace-nowrap">
                    {service.cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> +48 601 157 315
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <div className="w-full bg-[#0B1524] py-16 flex items-center justify-center border-y border-white/5">
        <h3 className="text-sm font-serif font-normal text-primary tracking-[0.3em] text-center uppercase">
          TWORZĘ SKUTECZNYCH HANDLOWCÓW 🏆
        </h3>
      </div>

      {/* Dlaczego ja? */}
      <section id="dlaczego-ja" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12 relative">
          <div className="absolute top-0 right-6 md:right-12 text-[5rem] font-serif text-primary opacity-10 leading-none select-none">
            03
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="mb-8">
                <div className="w-12 h-[1px] bg-primary mb-4"></div>
                <span className="text-muted-foreground font-sans uppercase tracking-[0.2em] text-xs">
                  Dlaczego ja?
                </span>
              </div>
              
              <div className="text-base text-white/80 space-y-6 font-sans font-light leading-relaxed max-w-lg">
                <p>
                  Jestem wieloletnim praktykiem i szefem sprzedaży. Mam na koncie dziesiątki handlowców ukształtowanych od zera do branżowej czołówki.
                </p>
                <p>
                  Nieustannie podnoszę swoje kompetencje i wdrażam je w realnych sytuacjach biznesowych. Ukończyłem prestiżową Szkołę Trenerów Sprzedaży al fianco®.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="p-16 border border-primary flex flex-col items-center justify-center text-center relative max-w-md ml-auto w-full"
            >
              <Trophy size={32} strokeWidth={1} className="text-primary/50 mb-8 absolute top-8" />
              <h3 className="text-[4rem] font-serif text-primary leading-none mb-4 mt-8">Dziesiątki</h3>
              <p className="text-muted-foreground font-sans uppercase tracking-widest text-sm">skutecznych handlowców</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O Mnie */}
      <section id="o-mnie" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12 relative">
          <div className="absolute top-0 right-6 md:right-12 text-[5rem] font-serif text-primary opacity-10 leading-none select-none">
            04
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-4xl"
          >
            <div className="mb-16">
              <div className="w-12 h-[1px] bg-primary mb-4"></div>
              <span className="text-muted-foreground font-sans uppercase tracking-[0.2em] text-xs">
                O mnie
              </span>
            </div>

            <div className="relative pl-8 md:pl-12 border-l border-primary/30 space-y-16">
              {[
                {
                  label: "Infolinia → salon Orange",
                  text: "Przygodę ze sprzedażą rozpocząłem na infolinii. Później był salon firmowy Orange, sprzedaż B2B..."
                },
                {
                  label: "2017",
                  text: "Od 2017 roku rozwijam handlowców i zespoły sprzedażowe."
                },
                {
                  label: "25 mln zł+",
                  text: "odpowiedzialność za klientów na terenie pięciu województw z rocznymi obrotami przekraczającymi 25 milionów złotych."
                },
                {
                  label: "Dziś",
                  text: "Łączę doświadczenie sprzedażowe, managerskie i trenerskie, pomagając firmom rozwijać kompetencje handlowców oraz budować skuteczne zespoły sprzedażowe."
                }
              ].map((milestone, i) => (
                <div key={i} className="relative">
                  {/* Dot */}
                  <div className="absolute w-2 h-2 bg-primary rounded-full -left-[37px] md:-left-[53px] top-2"></div>
                  
                  <h4 className="text-xl font-serif text-primary mb-4">{milestone.label}</h4>
                  <p className="text-muted-foreground font-sans font-light leading-relaxed max-w-2xl">
                    {milestone.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-24 md:py-32 relative border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative">
          <div className="absolute top-0 right-6 md:right-12 text-[5rem] font-serif text-primary opacity-10 leading-none select-none">
            05
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-[2.5rem] font-serif text-white mb-6 leading-tight max-w-md">
                Porozmawiajmy o Twoim zespole sprzedaży.
              </h2>
              <p className="text-muted-foreground font-sans font-light max-w-md">
                Niezależnie od tego, czy szukasz szkolenia, mentoringu, czy inspirującego wystąpienia – zacznijmy od rozmowy.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="flex flex-col gap-8"
            >
              <motion.a variants={fadeInUp} href="tel:+48601157315" className="flex items-center gap-6 pl-6 border-l border-primary/30 group hover:border-primary transition-colors">
                <Phone size={20} strokeWidth={1.5} className="text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">Telefon</p>
                  <p className="text-lg text-white font-sans">+48 601 157 315</p>
                </div>
              </motion.a>

              <motion.a variants={fadeInUp} href="mailto:michal@machlajewski.pl" className="flex items-center gap-6 pl-6 border-l border-primary/30 group hover:border-primary transition-colors">
                <Mail size={20} strokeWidth={1.5} className="text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">Email</p>
                  <p className="text-lg text-white font-sans break-all">michal@machlajewski.pl</p>
                </div>
              </motion.a>

              <motion.a variants={fadeInUp} href="https://linkedin.com/in/michal-machlajewski" target="_blank" rel="noreferrer" className="flex items-center gap-6 pl-6 border-l border-primary/30 group hover:border-primary transition-colors">
                <Linkedin size={20} strokeWidth={1.5} className="text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">LinkedIn</p>
                  <p className="text-lg text-white font-sans">michal-machlajewski</p>
                </div>
              </motion.a>

              <motion.div variants={fadeInUp} className="flex items-center gap-6 pl-6 border-l border-primary/30">
                <MapPin size={20} strokeWidth={1.5} className="text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">Obszar</p>
                  <p className="text-sm text-white font-sans max-w-[200px]">Szkolenia stacjonarne i online na terenie całej Polski</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1 }}
            className="w-full flex justify-center mt-12"
          >
            <Button asChild size="lg" className="h-16 px-12 bg-primary text-[#0B1524] hover:bg-white rounded-none font-sans font-semibold uppercase tracking-widest transition-colors duration-500 w-full sm:w-auto">
              <a href="tel:+48601157315">Umów bezpłatną rozmowę</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-xs font-sans tracking-widest uppercase">
            © {new Date().getFullYear()} Michał Machlajewski. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
