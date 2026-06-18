import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useGetStats, useListServices, useGetThemeSettings } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideImage { id: number; url: string; caption?: string; }

function HeroSlider({ images, siteName, tagline }: { images: SlideImage[]; siteName: string; tagline: string }) {
  const [current, setCurrent] = useState(0);
  const prev = useCallback(() => setCurrent(c => c === 0 ? images.length - 1 : c - 1), [images.length]);
  const next = useCallback(() => setCurrent(c => c === images.length - 1 ? 0 : c + 1), [images.length]);
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next, images.length]);

  return (
    <div className="relative w-full min-h-[90vh] overflow-hidden flex flex-col">
      {images.map((img, i) => (
        <div key={img.id} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: i === current ? 1 : 0 }}>
          <img src={img.url} alt={img.caption ?? siteName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        </div>
      ))}
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-border/60 bg-background/50 backdrop-blur-sm text-foreground hover:border-primary hover:text-primary transition-all z-10" aria-label="Previous"><ChevronLeft size={18} /></button>
          <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-border/60 bg-background/50 backdrop-blur-sm text-foreground hover:border-primary hover:text-primary transition-all z-10" aria-label="Next"><ChevronRight size={18} /></button>
          <div className="absolute bottom-4 right-4 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} aria-label={`Slide ${i + 1}`}
                style={{ width: i === current ? 20 : 6, height: 6, background: i === current ? "hsl(var(--primary))" : "hsl(var(--border))", border: "none", cursor: "pointer", transition: "all .3s" }} />
            ))}
          </div>
        </>
      )}
      {/* Overlay text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-5 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4 block">{siteName}</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight tracking-tight drop-shadow-lg mb-4">
            {tagline}
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-xl mx-auto mb-8 font-light">
            An exclusive sanctuary where high-performance RC motorsport meets artisanal coffee culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book"><Button size="lg" className="rounded-none uppercase tracking-widest px-10 h-12 bg-primary text-primary-foreground hover:bg-primary/90">Reserve Track Time</Button></Link>
            <Link href="/services"><Button variant="outline" size="lg" className="rounded-none uppercase tracking-widest px-10 h-12 border-primary text-primary hover:bg-primary/10">Explore Experiences</Button></Link>
          </div>
        </motion.div>
      </div>
      {images[current]?.caption && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-foreground/70 bg-background/60 backdrop-blur-sm px-4 py-2 border border-border">{images[current].caption}</span>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useGetStats();
  const { data: services, isLoading: servicesLoading } = useListServices();
  const { data: theme } = useGetThemeSettings();

  const sliderImages: SlideImage[] = (() => { try { return JSON.parse(theme?.heroSliderImages ?? "[]"); } catch { return []; } })();
  const siteName = theme?.siteName ?? "LA RC Hub & Cafe";
  const tagline = theme?.tagline ?? "Precision. Passion. Coffee.";

  // Home page dynamic content
  const heroDescription = theme?.heroDescription ?? "An exclusive sanctuary where high-performance RC motorsport meets artisanal coffee culture.";
  const heroBtnPrimary = theme?.heroBtnPrimary ?? "Reserve Track Time";
  const heroBtnSecondary = theme?.heroBtnSecondary ?? "Explore Experiences";
  const statTracksValue = theme?.statTracksValue ?? "3";
  const statTracksLabel = theme?.statTracksLabel ?? "Pro Tracks";
  const statOriginsValue = theme?.statOriginsValue ?? "24";
  const statOriginsLabel = theme?.statOriginsLabel ?? "Single Origins";
  const statMembersValue = theme?.statMembersValue ?? "500";
  const statMembersLabel = theme?.statMembersLabel ?? "Club Members";
  const statYearsValue = theme?.statYearsValue ?? "3";
  const statYearsLabel = theme?.statYearsLabel ?? "Years of Excellence";
  const brandStoryTitle = theme?.brandStoryTitle ?? "The RC Track Café Experience";
  const brandStoryPara1 = theme?.brandStoryPara1 ?? "Founded on a shared obsession for mechanical perfection and exceptional coffee, RC Track Café is Dubai's first venue to bridge the gap between high-end motorsport and artisanal café culture.";
  const brandStoryPara2 = theme?.brandStoryPara2 ?? "Our tracks are meticulously designed for 1:10 and 1:28 scale racing, featuring telemetry timing systems and VIP pit areas. Meanwhile, our baristas pull espresso shots from rare single-origin beans, ensuring that whether you're behind the transmitter or a cup of coffee, you experience nothing but the best.";
  const ctaTitle = theme?.ctaTitle ?? "Ready to Race?";
  const ctaDescription = theme?.ctaDescription ?? "Secure your track time or VIP pit space in advance. Members enjoy priority booking and exclusive track configurations.";
  const ctaBtnText = theme?.ctaBtnText ?? "Book Your Experience";

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="w-full flex flex-col bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-border">
        {/* Logo watermark background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url('/logo.jpeg')",
            backgroundSize: "45%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            opacity: 0.06,
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/8 via-background/95 to-background pointer-events-none" />

        <div className="container px-4 md:px-8 relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Logo ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-primary mb-8"
              style={{ boxShadow: "0 0 48px rgba(239,68,68,0.2)" }}
            >
              <img src="/logo.jpeg" alt="LA RC Hub & Cafe" className="w-full h-full object-cover" />
            </motion.div>

            <span className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-6 block">
              {siteName}
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground mb-8 leading-tight tracking-tight">
              {tagline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              {heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/book">
                <Button size="lg" className="rounded-none uppercase tracking-widest px-10 h-14 bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                  {heroBtnPrimary}
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="rounded-none uppercase tracking-widest px-10 h-14 border-primary text-primary hover:bg-primary/10 w-full sm:w-auto">
                  {heroBtnSecondary}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-card/50">
        <div className="container px-4 md:px-8 py-12">
          {statsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <Skeleton className="h-10 w-24 bg-border/50" />
                  <Skeleton className="h-4 w-32 bg-border/50" />
                </div>
              ))}
            </div>
          ) : stats ? (
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border"
            >
              <motion.div variants={fadeIn} className="flex flex-col items-center justify-center text-center px-4">
                <span className="text-4xl md:text-5xl font-serif text-primary mb-2">{statTracksValue}</span>
                <span className="text-xs tracking-widest uppercase text-muted-foreground">{statTracksLabel}</span>
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col items-center justify-center text-center px-4">
                <span className="text-4xl md:text-5xl font-serif text-primary mb-2">{statOriginsValue}</span>
                <span className="text-xs tracking-widest uppercase text-muted-foreground">{statOriginsLabel}</span>
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col items-center justify-center text-center px-4">
                <span className="text-4xl md:text-5xl font-serif text-primary mb-2">{statMembersValue}+</span>
                <span className="text-xs tracking-widest uppercase text-muted-foreground">{statMembersLabel}</span>
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col items-center justify-center text-center px-4">
                <span className="text-4xl md:text-5xl font-serif text-primary mb-2">{statYearsValue}</span>
                <span className="text-xs tracking-widest uppercase text-muted-foreground">{statYearsLabel}</span>
              </motion.div>
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32">
        <div className="container px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-8 text-foreground">{brandStoryTitle}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-light">
                {brandStoryPara1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                {brandStoryPara2}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 md:py-32 bg-card border-t border-b border-border">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
              className="max-w-2xl"
            >
              <span className="text-primary tracking-widest uppercase text-xs font-medium mb-4 block">Our Offerings</span>
              <h2 className="text-4xl font-serif text-foreground">Curated Experiences</h2>
            </motion.div>
            <Link href="/services">
              <Button variant="link" className="text-primary hover:text-primary/80 uppercase tracking-widest text-xs p-0 h-auto">
                View All Services &rarr;
              </Button>
            </Link>
          </div>

          {servicesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-80 w-full bg-border/50 rounded-none" />
              ))}
            </div>
          ) : services && services.length > 0 ? (
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {services.slice(0, 3).map(service => (
                <motion.div key={service.id} variants={fadeIn}>
                  <Card className="h-full bg-background border-border rounded-none hover:border-primary/50 transition-colors group cursor-pointer overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    <CardContent className="p-8 h-full flex flex-col relative z-10">
                      <div className="mb-auto">
                        <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 block">
                          {service.category}
                        </span>
                        <h3 className="text-2xl font-serif text-foreground mb-4 group-hover:text-primary transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-muted-foreground font-light leading-relaxed line-clamp-3">
                          {service.description}
                        </p>
                      </div>
                      <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
                        <span className="text-foreground font-serif">
                          AED {service.priceFrom} <span className="text-xs text-muted-foreground font-sans uppercase tracking-widest">/ {service.priceUnit}</span>
                        </span>
                        <span className="text-primary">&rarr;</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container px-4 md:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8">{ctaTitle}</h2>
            <p className="text-lg text-muted-foreground font-light mb-10">
              {ctaDescription}
            </p>
            <Link href="/book">
              <Button size="lg" className="rounded-none uppercase tracking-widest px-12 h-14 bg-primary text-primary-foreground hover:bg-primary/90">
                {ctaBtnText}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
