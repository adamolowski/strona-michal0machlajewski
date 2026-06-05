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

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="h-[2px] w-[40px] bg-primary"></div>
      <span className="text-primary font-sans uppercase tracking-widest text-xs font-semibold">{text}</span>
    </div>
  );
}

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
        isScrolled ? "bg-background/90 backdrop-blur-md py-4 shadow-lg shadow-black/20" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-xl text-primary hover:text-white transition-colors flex items-baseline" data-testid="nav-logo">
          Michał Machlajewski<span className="text-primary font-bold">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-sans text-white/70 hover:text-white transition-colors uppercase tracking-wider"
              data-testid={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:+48601157315"
            className="ml-4 bg-primary text-background px-6 py-2 rounded-sm text-sm font-sans font-medium hover:bg-primary/90 transition-colors"
            data-testid="nav-phone-cta"
          >
            +48 601 157 315
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden text-white hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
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
            href="tel:+48601157315"
            className="mt-8 bg-primary text-background px-6 py-3 rounded-sm text-sm font-sans font-medium text-center hover:bg-primary/90 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
            data-testid="mobile-nav-phone-cta"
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] } }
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

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-[60%_40%] gap-12 items-center">
            
            {/* Left Column */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary font-sans uppercase tracking-wider">
                <span className="text-[8px]">●</span> Trener Sprzedaży · od 2017
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-[clamp(3rem,6vw,5rem)] font-serif text-primary leading-none mb-6">
                Michał Machlajewski<span className="text-primary">.</span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-[1.5rem] font-serif italic text-primary/80 mb-6">
                Tworzę skutecznych handlowców.
              </motion.p>
              
              <motion.p variants={fadeInUp} className="text-base text-white/70 mb-10 max-w-lg leading-relaxed font-sans font-light">
                Pomagam rozwijać handlowców i zespoły sprzedażowe poprzez szkolenia, warsztaty oraz mentoring w oparciu o praktykę lidera sprzedaży.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+48601157315" 
                  className="inline-flex justify-center items-center gap-2 border border-primary text-primary hover:bg-primary/20 transition-colors px-6 py-3 rounded-sm font-sans text-sm uppercase tracking-wider"
                  data-testid="hero-phone-cta"
                >
                  <Phone size={16} /> Zadzwoń: +48 601 157 315
                </a>
                <a 
                  href="#o-tobie" 
                  className="inline-flex justify-center items-center gap-2 bg-card border border-white/10 text-white hover:bg-white/5 transition-colors px-6 py-3 rounded-sm font-sans text-sm uppercase tracking-wider"
                  data-testid="hero-scroll-cta"
                >
                  Poznaj moje podejście <ArrowRight size={16} />
                </a>
              </motion.div>
            </motion.div>

            {/* Right Column (Placeholder) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="hidden lg:flex relative justify-center items-center"
            >
              <div className="relative w-full max-w-[450px] aspect-square rounded-full border border-primary/30 p-4">
                <div className="w-full h-full rounded-full bg-background relative overflow-hidden flex items-center justify-center" style={{ background: 'radial-gradient(circle at center, rgba(212,175,55,0.08) 0%, transparent 70%)' }}>
                  <span className="font-serif text-[5rem] text-primary/40 tracking-widest">MM</span>
                </div>
                
                {/* Stats overlay badge */}
                <div className="absolute bottom-4 left-0 bg-background border border-primary/20 rounded-lg p-4 shadow-2xl z-20">
                  <div className="font-serif font-bold text-2xl text-primary mb-1">25 mln zł+</div>
                  <div className="font-sans text-[10px] text-muted-foreground uppercase tracking-widest max-w-[150px]">
                    roczne obroty portfolio
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* O TOBIE */}
      <section id="o-tobie" className="py-24 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 relative">
            
            {/* Left */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 text-[10rem] font-serif text-primary opacity-5 leading-none select-none z-0">
                01
              </div>
              <div className="relative z-10">
                <SectionLabel text="O Tobie" />
                
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2rem] font-serif text-white mb-6 leading-tight">
                  Masz zespół handlowców. Dobrych ludzi.
                </motion.h2>
                
                <motion.p variants={fadeInUp} className="text-base text-muted-foreground font-sans font-light mb-8">
                  Zaangażowanych i ambitnych. Wykonują telefony i odbywają spotkania. Klienci ich lubią.
                </motion.p>
                
                <motion.p variants={fadeInUp} className="text-primary font-sans font-semibold mb-6 uppercase tracking-widest text-sm">
                  A mimo to:
                </motion.p>
                
                <motion.div variants={fadeInUp} className="space-y-3 mb-10">
                  {[
                    "procesy sprzedażowe ciągną się miesiącami",
                    "klienci proszą o ofertę i znikają",
                    "albo kupują tam gdzie taniej",
                    "Konwersja jest niższa niż powinna",
                    "nowi handlowcy długo się wdrażają",
                    "doświadczeni stoją w miejscu",
                    "manager nie ma czasu rozwijać ludzi"
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-primary mt-0.5">→</span>
                      <span className="text-white/80 font-sans font-light text-sm">{item}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="flex flex-col justify-center items-start lg:pl-12 border-t lg:border-t-0 lg:border-l border-white/10 pt-12 lg:pt-0"
            >
              <h3 className="text-[2.5rem] font-serif text-primary/60 italic mb-8">
                "Brzmi znajomo?"
              </h3>
              <a href="tel:+48601157315" className="inline-flex items-center gap-3 text-primary font-sans uppercase tracking-widest text-sm hover:text-white transition-colors group" data-testid="otobie-cta">
                Porozmawiajmy <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /> +48 601 157 315
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* OBSZARY WSPÓŁPRACY */}
      <section id="wspolpraca" className="py-24 md:py-32 relative bg-background border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel text="Obszary Współpracy" />

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Szkolenia zespołów",
                desc: "Ze szkoleniem nie może być jak z wizytą w Las Vegas: co było w Vegas, zostaje w Vegas. Szkolenie musi zostawić po sobie ślad w postaci ukształtowanej postawy i umiejętności handlowca. To nie wiedza, tylko postawa i kompetencje są punktem wyjścia do wyniku sprzedażowego. Jestem doświadczonym menedżerem liniowym. Wielokrotnie rozwijałem osoby bez doświadczenia do poziomu handlowców robiących wyniki znacznie przekraczające branżowe maksimum. I dlatego po moich szkoleniach handlowcy mają wiarę w siebie, pracują przewidywalnie i dowożą wyniki o jakich wcześniej nie marzyli.",
                cta: "Omówmy Twoje potrzeby"
              },
              {
                num: "02",
                title: "Mentoring",
                desc: "Często handlowcy po szkoleniu potrzebują ugruntowania kompetencji nabytych podczas szkolenia. Czasem potrzebują wskazania kierunku. Czasem konsultacji konkretnej sytuacji. A czasem po prostu „dmuchnięcia w skrzydła\". Dlatego mentoringowa praca 1 na 1, wspólna praca w terenie „on the job\", jest naturalnym i potrzebnym uzupełnieniem szkolenia sprzedażowego, kreującego najlepszych ludzi na rynku.",
                cta: "Omówmy Twoje potrzeby"
              },
              {
                num: "03",
                title: "Inspirujące wystąpienia",
                desc: "Najlepsze wystąpienia nie kończą się wraz z ostatnim slajdem. Zostają z ludźmi jeszcze długo po wydarzeniu. Mówię o sprzedaży, rozwoju, odpowiedzialności i przekraczaniu własnych ograniczeń. O rzeczach, które pomagają ludziom uwierzyć, że mogą osiągać więcej, niż dotychczas zakładali. Jeżeli chcesz, aby po firmowym wydarzeniu Twoi ludzie wrócili do pracy z nową energią, większą odwagą i gotowością do działania, zaproś mnie na swoją scenę.",
                cta: "Zaproś mnie"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } }
                }}
                className="bg-card/50 border border-white/5 p-8 hover:border-primary/30 transition-colors flex flex-col h-full relative group"
              >
                <div className="absolute top-8 right-8 text-2xl font-serif text-primary/20 transition-colors group-hover:text-primary/40">
                  {service.num}
                </div>
                <h3 className="text-[1.3rem] font-serif text-white mb-4 pr-12">{service.title}</h3>
                <p className="text-muted-foreground/80 font-sans font-light text-[0.9rem] leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>
                <div className="pt-6 border-t border-white/5 mt-auto">
                  <a href="tel:+48601157315" className="inline-flex items-center gap-2 text-primary font-sans uppercase tracking-widest text-xs hover:text-white transition-colors" data-testid={`service-cta-${i}`}>
                    {service.cta} <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER */}
      <div className="w-full bg-primary/5 py-6 border-y border-primary/10 flex items-center justify-center">
        <h3 className="text-[1.2rem] font-serif text-primary tracking-widest text-center uppercase">
          TWORZĘ SKUTECZNYCH HANDLOWCÓW <span className="inline-block ml-2 text-xl">🏆</span>
        </h3>
      </div>

      {/* DLACZEGO JA? */}
      <section id="dlaczego-ja" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-[40%_60%] gap-16 items-center">
            
            {/* Left Visual */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="w-full aspect-square md:aspect-[4/5] border border-primary/20 p-8 flex flex-col items-center justify-center text-center relative"
            >
              <Trophy size={40} className="text-primary/40 mb-8" />
              <h3 className="text-[4rem] font-serif text-primary leading-none mb-4">Dziesiątki</h3>
              <p className="text-muted-foreground font-sans uppercase tracking-widest text-sm max-w-[200px]">ukształtowanych handlowców</p>
            </motion.div>

            {/* Right Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="lg:pl-8"
            >
              <SectionLabel text="Dlaczego ja?" />
              
              <motion.h2 variants={fadeInUp} className="text-[2rem] font-serif text-white mb-8">
                Wieloletni praktyk. Nie teoretyk.
              </motion.h2>
              
              <motion.p variants={fadeInUp} className="text-base text-white/80 font-sans font-light leading-relaxed mb-6">
                Jestem wieloletnim praktykiem i szefem sprzedaży. Mam na koncie dziesiątki handlowców ukształtowanych od zera do branżowej czołówki.
              </motion.p>
              
              <motion.p variants={fadeInUp} className="text-base text-white/80 font-sans font-light leading-relaxed">
                Nieustannie podnoszę swoje kompetencje i wdrażam je w realnych sytuacjach biznesowych. Ukończyłem prestiżową Szkołę Trenerów Sprzedaży al fianco®.
              </motion.p>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* O MNIE */}
      <section id="o-mnie" className="py-24 md:py-32 relative bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-[45%_55%] gap-16 lg:gap-24">
            
            {/* Left Timeline */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="relative pl-6 border-l border-primary/30 space-y-12 py-4"
            >
              {[
                {
                  label: "Infolinia → Orange → B2B",
                  text: "Przygodę ze sprzedażą rozpocząłem na infolinii. Później był salon firmowy Orange, sprzedaż B2B..."
                },
                {
                  label: "5 województw · 25 mln zł+/rok",
                  text: "Odpowiedzialność za klientów na terenie pięciu województw z rocznymi obrotami przekraczającymi 25 milionów złotych."
                },
                {
                  label: "Od 2017 · Trener sprzedaży",
                  text: "Wieloletnia praca z handlowcami ukształtowała moje podejście do rozwoju kompetencji."
                },
                {
                  label: "Dziś · Szkolenia + mentoring + wystąpienia",
                  text: "Łączę doświadczenie sprzedażowe, managerskie i trenerskie, pomagając firmom rozwijać kompetencje handlowców."
                }
              ].map((milestone, i) => (
                <motion.div variants={fadeInUp} key={i} className="relative">
                  <div className="absolute w-2.5 h-2.5 bg-primary rounded-full -left-[29px] top-1.5 ring-4 ring-background"></div>
                  <h4 className="text-sm font-serif font-bold text-primary tracking-widest uppercase mb-2">{milestone.label}</h4>
                  <p className="text-muted-foreground font-sans font-light text-sm leading-relaxed">
                    {milestone.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Right Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <SectionLabel text="O mnie" />
              
              <motion.h2 variants={fadeInUp} className="text-[2rem] font-serif text-white mb-8">
                Sprzedaż od podszewki.
              </motion.h2>
              
              <div className="space-y-6 text-base text-white/80 font-sans font-light leading-relaxed">
                <motion.p variants={fadeInUp}>
                  Swoją przygodę ze sprzedażą zaczynałem na „słuchawkach\" infolinii, poprzez pracę w salonie firmowym sieci Orange, aby trafić do sprzedaży w kanale B2B i zostać w niej na zawsze.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Odpowiedzialność za rynek 5 województw w Polsce, przy budżetach przekraczających rocznie 25 milionów złotych uświadomiła mi jedną, najważniejszą rzecz: sprzedaż jest po to by dowozić wyniki.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="py-6 pl-8 border-l-2 border-primary/50 my-8">
                  <p className="font-serif italic text-xl text-primary/90">
                    "Od 2017 roku rozwijam handlowców i zespoły sprzedażowe."
                  </p>
                </motion.div>
                
                <motion.p variants={fadeInUp}>
                  Pracując w strukturach menedżerskich od wielu lat łączę rzemiosło menedżera, ze skutecznym przekazywaniem wiedzy i umiejętności swoim handlowcom. Cenię sobie otwartość na rozwój i relacyjność. Brzydzę się wymówkami i lenistwem.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Zapraszam do współpracy wszystkich tych, którzy chcą sprzedawać, a nie tylko „próbować sprzedać\".
                </motion.p>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <SectionLabel text="Kontakt" />
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-[2.5rem] font-serif text-primary mb-6 max-w-2xl leading-tight">
              Porozmawiajmy o Twoim zespole sprzedaży.
            </h2>
            <p className="text-white/70 font-sans font-light max-w-xl text-lg">
              Niezależnie od tego, czy szukasz szkolenia, mentoringu, czy inspirującego wystąpienia – zacznijmy od rozmowy.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Left */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              {[
                { icon: Phone, label: "Telefon", value: "+48 601 157 315", href: "tel:+48601157315", testid: "contact-phone" },
                { icon: Mail, label: "Email", value: "michal@machlajewski.pl", href: "mailto:michal@machlajewski.pl", testid: "contact-email" },
                { icon: Linkedin, label: "LinkedIn", value: "Michał Machlajewski", href: "https://linkedin.com/in/michal-machlajewski", external: true, testid: "contact-linkedin" }
              ].map((item, i) => (
                <motion.a 
                  key={i}
                  variants={fadeInUp} 
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex items-center gap-6 group"
                  data-testid={item.testid}
                >
                  <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5 group-hover:bg-primary/20 transition-colors">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">{item.label}</p>
                    <p className="text-lg text-white font-sans group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <motion.div variants={fadeInUp} className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-sans tracking-widest uppercase mb-1">Obszar działania</p>
                  <p className="text-base text-white font-sans">Cała Polska (szkolenia stacjonarne i online)</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right CTA Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="border border-primary/20 bg-card/20 p-8 md:p-12 h-full flex flex-col justify-center">
                <h3 className="text-2xl font-serif text-white mb-4">Zróbmy pierwszy krok.</h3>
                <p className="text-muted-foreground font-sans font-light mb-8">
                  Zadzwoń do mnie bezpośrednio, aby omówić wyzwania Twojego zespołu. To nic nie kosztuje, a może być początkiem świetnej zmiany.
                </p>
                <a 
                  href="tel:+48601157315"
                  className="w-full bg-primary text-background text-center py-4 rounded-sm font-sans font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
                  data-testid="contact-cta-button"
                >
                  Umów bezpłatną rozmowę
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 text-center">
        <p className="text-sm text-muted-foreground font-sans font-light">
          © 2025 Michał Machlajewski. Wszelkie prawa zastrzeżone.
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.VITE_APP_BASE || ""}>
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