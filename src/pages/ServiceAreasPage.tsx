import { Link } from "react-router-dom";
import { QuoteSection } from "@/components/QuoteForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import locations from "@/data/locations.json";
import { coreServices } from "@/data/coreServices";

const ServiceAreasPage = () => {
  const sortedLocations = [...locations].sort((a, b) => b.priority - a.priority);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Mercer County Towns We Serve | Route 1 & Central NJ Coverage"
        description="Coverage map for Mercer County and nearby towns: West Windsor, Plainsboro, Lawrence, Hopewell Township, Pennington, Montgomery & more. $345 minimum."
        canonical="/service-areas"
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-foreground text-background heavy-border-b py-20 md:py-28">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow text-background/70">Coverage Area</div>
            <h1 className="brutalist-headline text-4xl md:text-7xl text-background mb-6 leading-[0.95]">
              Towns We Serve.
              <br />
              <span className="text-background/70">Mercer County &amp; the Route 1 Corridor.</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-background/85 max-w-2xl mb-10 border-l-4 border-background pl-5">
              Eleven towns across Mercer County and the neighboring edges of Middlesex and Somerset. Booking repairs in Princeton? Start on our{" "}
              <Link to="/" className="underline decoration-2 underline-offset-4 text-background">
                Princeton handyman page
              </Link>
              . NJ HIC #13VH13918800.
            </p>
            <a
              href="tel:6093038627"
              className="inline-flex items-center justify-center gap-2 font-headline font-black uppercase tracking-wider text-sm px-8 py-4 bg-background text-foreground border-b-4 border-background/40 hover:bg-background/90 active:translate-y-0.5 active:border-b-0 transition-all rounded-none"
            >
              <Phone className="h-4 w-4" />
              (609) 303-8627
            </a>
          </div>
        </section>

        {/* Cities grid */}
        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-10">
            <div className="mb-12 pb-6 heavy-border-b">
              <div className="brutalist-section-eyebrow">Pick Your Town</div>
              <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground">{sortedLocations.length} Towns, One Flat Price</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {sortedLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/service-areas/${loc.slug}`}
                  className="bento-card p-6 group block hover:bg-foreground hover:text-background transition-colors"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-5 w-5" />
                    <h3 className="brutalist-headline text-xl">{loc.name}</h3>
                  </div>
                  <p className="font-body text-sm text-muted-foreground group-hover:text-background/80 mb-4 leading-relaxed line-clamp-3">
                    {loc.description}
                  </p>
                  <p className="font-headline font-bold uppercase tracking-wider text-[10px] text-muted-foreground group-hover:text-background/70 mb-3">
                    ZIP: {loc.zipCodes.join(", ")}
                  </p>
                  <span className="font-headline font-bold uppercase tracking-wider text-xs inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Open Town Page <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Service Pages */}
        <section className="py-20 bg-muted heavy-border-b">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="mb-12 pb-6 heavy-border-b">
              <div className="brutalist-section-eyebrow">Available Across Mercer County</div>
              <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground">Dedicated Service Pages</h2>
              <p className="font-body text-base md:text-lg text-muted-foreground mt-3 max-w-2xl">
                Every town above gets the same flat-rate pricing. Visit our dedicated pages for{" "}
                <Link to="/drywall-repair" className="underline decoration-2 underline-offset-4 text-foreground">
                  drywall repair
                </Link>
                ,{" "}
                <Link to="/ceiling-repair" className="underline decoration-2 underline-offset-4 text-foreground">
                  ceiling and popcorn repair
                </Link>
                ,{" "}
                <Link to="/deck-fence-repair" className="underline decoration-2 underline-offset-4 text-foreground">
                  deck and fence repair
                </Link>
                , doors, carpentry, and{" "}
                <Link to="/handyman" className="underline decoration-2 underline-offset-4 text-foreground">
                  $345 flat-rate punch-list visits
                </Link>
                .
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              <Link
                to="/handyman"
                className="bento-card bg-background p-5 flex items-center justify-between hover:bg-foreground hover:text-background transition-colors"
              >
                <span className="brutalist-headline text-base md:text-lg">$345 Flat-Rate Visit</span>
                <ArrowRight className="h-4 w-4 flex-shrink-0" />
              </Link>
              <Link
                to="/ceiling-repair"
                className="bento-card bg-background p-5 flex items-center justify-between hover:bg-foreground hover:text-background transition-colors"
              >
                <span className="brutalist-headline text-base md:text-lg">Ceiling &amp; Popcorn Repair</span>
                <ArrowRight className="h-4 w-4 flex-shrink-0" />
              </Link>
              {coreServices.map((s) => (
                <Link
                  key={s.slug}
                  to={s.href}
                  className="bento-card bg-background p-5 flex items-center justify-between hover:bg-foreground hover:text-background transition-colors"
                >
                  <span className="brutalist-headline text-base md:text-lg">{s.name}</span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <QuoteSection />

        {/* CTA */}
        <section className="py-20 bg-foreground text-background">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10 text-center">
            <h2 className="brutalist-headline text-3xl md:text-5xl text-background mb-4">Your Town Not on the List?</h2>
            <p className="font-body text-lg text-background/80 mb-10">
              If your town is close to Princeton but not listed, call and ask.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#quote" className="brutalist-cta bg-background text-foreground border-background/30">
                Request a Visit <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:6093038627"
                className="inline-flex items-center justify-center gap-2 font-headline font-black uppercase tracking-wider text-sm px-8 py-4 bg-transparent text-background border-2 border-background hover:bg-background hover:text-foreground transition-all rounded-none"
              >
                <Phone className="h-4 w-4" />
                (609) 303-8627
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceAreasPage;
