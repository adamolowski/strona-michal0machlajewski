import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import { Phone, Mail, Linkedin, MapPin, Menu, X, ArrowRight, CheckCircle2 } from "lucide-react";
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
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-xl font-bold tracking-widest text-primary">
          MICHAŁ MACHLAJEWSKI
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-primary transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <Button asChild className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 rounded-none">
            <a href="tel:+48601157315">Zadzwoń</a>
          </Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-white/10 md:hidden flex flex-col px-6 py-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="py-4 text-sm font-medium text-white/80 hover:text-primary border-b border-white/5 uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-none w-full">
            <a href="tel:+48601157315">Zadzwoń: +48 601 157 315</a>
          </Button>
        </div>
      )}
    </header>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] mix-blend-screen"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-4 inline-block">
              <span className="px-4 py-2 border border-primary/30 text-primary uppercase tracking-[0.2em] text-xs font-semibold bg-primary/5 backdrop-blur-sm">
                Ekspert Sprzedaży B2B & Trener
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary leading-[1.1] mb-8 font-serif uppercase">
              TWORZĘ SKUTECZNYCH HANDLOWCÓW.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white mb-6 max-w-3xl leading-relaxed font-light">
              Pomagam rozwijać handlowców i zespoły sprzedażowe poprzez szkolenia, warsztaty oraz mentoring w oparciu o praktykę lidera sprzedaży.
            </motion.p>
            
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed font-light">
              Od 2017 roku rozwijam ludzi, buduję zespoły i wspieram handlowców w osiąganiu ponadprzeciętnych wyników.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="h-16 px-10 bg-primary hover:bg-primary/90 text-primary-foreground text-lg rounded-none font-semibold uppercase tracking-wider group transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(201,169,110,0.4)]">
                <a href="tel:+48601157315">
                  UMÓW ROZMOWĘ +48 601 157 315
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* O Tobie */}
      <section id="o-tobie" className="py-24 md:py-32 bg-card/30 relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-serif leading-tight">
                Jesteś przedsiębiorcą, członkiem zarządu, szefem sprzedaży lub menedżerem HR.
              </h2>
              
              <div className="text-lg md:text-xl text-muted-foreground space-y-6 font-light">
                <p>Masz zespół handlowców. Dobrych ludzi. Zaangażowanych i ambitnych.</p>
                <p>Wykonują telefony i odbywają spotkania. Klienci oczywiście ich lubią.</p>
                <p className="text-white font-medium mt-12 mb-6">A mimo to:</p>
                
                <ul className="space-y-4 mb-12">
                  {[
                    "procesy sprzedażowe ciągną się miesiącami,",
                    "klienci proszą o ofertę i znikają,",
                    "albo kupują tam gdzie taniej.",
                    "Konwersja jest niższa niż powinna,",
                    "nowi handlowcy długo się wdrażają,",
                    "doświadczeni stoją w miejscu,",
                    "manager nie ma czasu rozwijać ludzi."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-2xl md:text-3xl font-serif font-bold text-primary mb-12 uppercase tracking-wider">
                  Brzmi znajomo?
                </p>

                <Button asChild size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none font-semibold uppercase tracking-wider">
                  <a href="tel:+48601157315">Porozmawiajmy +48 601 157 315</a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Współpraca */}
      <section id="wspolpraca" className="py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-wider font-serif">
              Obszary Współpracy
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Szkolenia zespołów",
                desc: "Ze szkoleniem nie może być jak z wizytą w Las Vegas: co było w Vegas, zostaje w Vegas. Szkolenie musi zostawić po sobie ślad w postaci ukształtowanej postawy i umiejętności handlowca. To nie wiedza, tylko postawa i kompetencje są punktem wyjścia do wyniku sprzedażowego. Jestem doświadczonym menedżerem liniowym. Wielokrotnie rozwijałem osoby bez doświadczenia do poziomu handlowców robiących wyniki znacznie przekraczające branżowe maksimum. I dlatego po moich szkoleniach handlowcy mają wiarę w siebie, pracują przewidywalnie i dowożą wyniki o jakich wcześniej nie marzyli.",
                cta: "Omówmy Twoje potrzeby"
              },
              {
                title: "Mentoring",
                desc: "Często handlowcy po szkoleniu potrzebują ugruntowania kompetencji nabytych podczas szkolenia. Czasem potrzebują wskazania kierunku. Czasem konsultacji konkretnej sytuacji. A czasem po prostu „dmuchnięcia w skrzydła\". Dlatego mentoringowa praca 1 na 1, wspólna praca w terenie „on the job\", jest naturalnym i potrzebnym uzupełnieniem szkolenia sprzedażowego, kreującego najlepszych ludzi na rynku.",
                cta: "Omówmy Twoje potrzeby"
              },
              {
                title: "Inspirujące wystąpienia",
                desc: "Najlepsze wystąpienia nie kończą się wraz z ostatnim slajdem. Zostają z ludźmi jeszcze długo po wydarzeniu. Mówię o sprzedaży, rozwoju, odpowiedzialności i przekraczaniu własnych ograniczeń. O rzeczach, które pomagają ludziom uwierzyć, że mogą osiągać więcej, niż dotychczas zakładali. Jeżeli chcesz, aby po firmowym wydarzeniu Twoi ludzie wrócili do pracy z nową energią, większą odwagą i gotowością do działania, zaproś mnie na swoją scenę.",
                cta: "Zaproś mnie na swoje wydarzenie"
              }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.2 } }
                }}
                className="bg-card border border-white/5 p-8 md:p-10 flex flex-col justify-between group hover:border-primary/50 transition-colors duration-500"
              >
                <div>
                  <h3 className="text-2xl font-bold font-serif text-primary mb-6">{card.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light mb-10 text-sm md:text-base">
                    {card.desc}
                  </p>
                </div>
                <a href="tel:+48601157315" className="inline-flex items-center text-primary font-semibold uppercase tracking-wider text-sm hover:text-white transition-colors group-hover:gap-3 gap-2 duration-300">
                  {card.cta} +48 601 157 315 <ArrowRight size={16} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="w-full bg-primary/10 border-y border-primary/20 py-12 overflow-hidden flex items-center justify-center">
        <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-primary tracking-widest text-center">
          TWORZĘ SKUTECZNYCH HANDLOWCÓW <span className="inline-block ml-2 text-3xl md:text-5xl">🏆</span>
        </h3>
      </div>

      {/* Dlaczego ja? */}
      <section id="dlaczego-ja" className="py-24 md:py-32 bg-card/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 uppercase tracking-wider font-serif">
                Dlaczego ja?
              </h2>
              <div className="text-lg md:text-xl text-muted-foreground space-y-6 font-light leading-relaxed">
                <p>
                  Jestem wieloletnim praktykiem i szefem sprzedaży. Mam na koncie dziesiątki handlowców ukształtowanych od zera do branżowej czołówki.
                </p>
                <p>
                  Nieustannie podnoszę swoje kompetencje i wdrażam je w realnych sytuacjach biznesowych. Ukończyłem prestiżową Szkołę Trenerów Sprzedaży al fianco®.
                </p>
              </div>

              <div className="mt-16 p-8 md:p-12 border border-primary/30 bg-primary/5 text-center shadow-lg">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary uppercase leading-tight tracking-wide">
                  STWORZYŁEM DZIESIĄTKI SKUTECZNYCH HANDLOWCÓW 🏆
                </h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O Mnie */}
      <section id="o-mnie" className="py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 uppercase tracking-wider font-serif">
                O mnie
              </h2>
              <div className="text-lg text-muted-foreground space-y-6 font-light leading-relaxed">
                <p>
                  Przygodę ze sprzedażą rozpocząłem na infolinii. Później był salon firmowy Orange, sprzedaż B2B i w końcu odpowiedzialność za klientów na terenie pięciu województw z rocznymi obrotami przekraczającymi 25 milionów złotych.
                </p>
                <p className="text-white font-medium text-xl border-l-2 border-primary pl-6 py-2 my-8 font-serif italic">
                  Od 2017 roku rozwijam handlowców i zespoły sprzedażowe.
                </p>
                <p>
                  Największą motywacją dla mnie jest obserwowanie, jak handlowcy wychodzący spod mojej ręki osiągają coraz lepsze wyniki i przekraczają swoje dotychczasowe granice w sprzedaży.
                </p>
                <p>
                  Dziś łączę doświadczenie sprzedażowe, managerskie i trenerskie, pomagając firmom rozwijać kompetencje handlowców oraz budować skuteczne zespoły sprzedażowe.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-card border border-white/10 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background"></div>
                <div className="text-center px-8 relative z-10">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary/30 uppercase leading-none mb-4">Michał<br/>Machlajewski</h3>
                  <div className="w-16 h-[1px] bg-primary/50 mx-auto my-6"></div>
                  <p className="text-white/50 tracking-[0.3em] uppercase text-sm font-semibold">Trener Sprzedaży</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-[80%] bg-primary p-6 shadow-2xl">
                <p className="font-serif font-bold text-primary-foreground text-lg md:text-xl uppercase text-center tracking-wider">
                  🏆 Tworzę skutecznych handlowców.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-24 md:py-32 bg-card/50 relative overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-8 uppercase font-serif">
              Porozmawiajmy o Twoim zespole sprzedaży.
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white mb-16 font-light max-w-2xl mx-auto">
              Niezależnie od tego, czy szukasz szkolenia, mentoringu, czy inspirującego wystąpienia – zacznijmy od rozmowy.
            </motion.p>

            <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 gap-8 mb-16 text-left max-w-3xl mx-auto">
              <a href="tel:+48601157315" className="flex items-center gap-6 p-6 bg-background/50 border border-white/5 hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1 font-semibold">Telefon</p>
                  <p className="text-xl text-white font-medium">+48 601 157 315</p>
                </div>
              </a>

              <a href="mailto:michal@machlajewski.pl" className="flex items-center gap-6 p-6 bg-background/50 border border-white/5 hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1 font-semibold">Email</p>
                  <p className="text-lg text-white font-medium break-all">michal@machlajewski.pl</p>
                </div>
              </a>

              <a href="https://linkedin.com/in/michal-machlajewski" target="_blank" rel="noreferrer" className="flex items-center gap-6 p-6 bg-background/50 border border-white/5 hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1 font-semibold">LinkedIn</p>
                  <p className="text-lg text-white font-medium truncate max-w-[200px]">michal-machlajewski</p>
                </div>
              </a>

              <div className="flex items-center gap-6 p-6 bg-background/50 border border-white/5 group">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1 font-semibold">Obszar</p>
                  <p className="text-sm md:text-base text-white font-medium">Szkolenia stacjonarne i online na terenie całej Polski</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="max-w-2xl mx-auto bg-primary/5 p-8 md:p-12 border border-primary/20 rounded-none">
              <p className="text-lg text-white mb-8 font-light">
                Umów bezpłatną rozmowę i sprawdźmy, jak mogę pomóc Twoim handlowcom osiągać lepsze wyniki.
              </p>
              <Button asChild size="lg" className="w-full sm:w-auto h-16 px-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg rounded-none font-bold uppercase tracking-widest shadow-xl transition-transform hover:-translate-y-1">
                <a href="tel:+48601157315">Umów bezpłatną rozmowę</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-10 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm font-light">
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
