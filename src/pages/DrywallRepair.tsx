import Header from "@/components/Header";
import { site } from "@/data/site";
import { QuoteSection } from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import GoogleReview from "@/components/GoogleReview";
import { ArrowRight, Phone, PaintRoller, CheckCircle2, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "What does drywall repair cost in Princeton?",
    answer:
      "Doorknob holes, hairline cracks, and anchor damage nearly always land inside the $345 Visit, which buys up to 2 hours of general repairs, and two or three patches usually share that one visit. A longer list gets one written price for all of it, set before we start. Ceilings and water damage get a single written number once we have seen what is behind the paper.",
  },
  {
    question: "Am I going to see the patch afterward?",
    answer:
      "Not if we have done it right. The repair is set into the wall, taped, built up in three coats, sanded flat, and textured to match its neighbors so the whole surface reads as one. Color is the last step, and if an old faded flat paint will not spot-match we say so and suggest painting corner to corner.",
  },
  {
    question: "The ceiling has a brown stain from a leak. Can you handle that?",
    answer:
      "Yes, in the right order. The leak has to be stopped first, then the soft board comes down, the framing is allowed to dry, and new board goes up. Sealing over damp drywall is how a stain turns into a mold call, so we do not skip the drying step.",
  },
  {
    question: "Do you take on entire ceilings?",
    answer:
      "We do. Sagging sheets, popcorn that came down with a leak, and full board replacement finished with primer so the ceiling is ready for its coat.",
  },
  {
    question: "How soon can someone come out?",
    answer:
      "We give you a date when we book. Send a photo of the damage by text and you will hear back the same business day on whether it is a Visit-sized patch or a larger job that needs a written price.",
  },
];

const DrywallRepair = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Drywall & Plaster Repair in Princeton NJ | Patches & Cracks"
        description="Holes, settling cracks, water damage, and older plaster taped and blended in Princeton, West Windsor, Hopewell & Lawrence NJ. $345 min. NJ HIC #13VH13918800."
        canonical="/drywall-repair"
      />
      <Header />

      <main>
        <section className="bg-foreground text-background heavy-border-b py-20 md:py-28">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow text-background/70">
              <PaintRoller className="inline h-3 w-3 mr-2" />
              Walls & Ceilings
            </div>
            <h1 className="brutalist-headline text-4xl md:text-7xl text-background mb-6 leading-[0.95]">
              Drywall Repair.
              <br />
              <span className="text-background/70">Taped, Coated, Gone.</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-background/85 max-w-2xl mb-10 border-l-4 border-background pl-5">
              <Link to="/" className="underline decoration-2 underline-offset-4 text-inherit">Princeton Handyman</Link> fixes
              doorknob holes, settling cracks, leak-stained ceilings, and old plaster in Princeton,
              West Windsor, Plainsboro, Lawrence Township, and Montgomery. Built up in coats and
              blended into the wall, never just a smear of spackle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={site.smsHref} className="brutalist-cta">
                <MessageSquare className="h-5 w-5" />
                Text a Photo of the Wall
              </a>
              <a href="tel:6093038627" className="brutalist-cta-secondary-on-dark">
                <Phone className="h-5 w-5" />
                Call (609) 303-8627
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">Scope</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-10">
              What Lands on the Drywall List.
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                "Doorknob holes and knocked-out corners patched flush",
                "Cracks at window and door corners taped so they stay shut",
                "Leak-damaged board cut out and replaced once the source is fixed",
                "Sagging ceilings re-fastened or re-sheeted",
                "Popcorn, knockdown, and orange peel textures matched",
                "Move-out lists: anchors, screw pops, picture holes",
                "Plaster in older houses repaired as plaster, not drywall",
                "Skim coats over rough walls, primed and ready for paint",
              ].map((f) => (
                <div key={f} className="bento-card bg-background p-5 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                  <span className="font-body text-base">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted heavy-border-b">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">Reviewed Work</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-10">
              In the Customer's Words.
            </h2>
            <GoogleReview
              quote="Reasonable price. Good quality work."
              name="Michael G."
              detail="Garage door repair and drywall, via East Brunswick Handyman"
            />
          </div>
        </section>

        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">By Town</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-6">
              Drywall Repair Close to Home.
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-8 max-w-2xl">
              Town pages for two of the places we patch most, and the same flat price anywhere else in Mercer County.
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              <Link to="/ceiling-repair" className="bento-card bg-background p-6 group">
                <h3 className="brutalist-headline text-lg text-foreground mb-2 flex items-center justify-between">
                  Ceiling &amp; Popcorn Ceiling Repair
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="font-body text-sm text-muted-foreground">
                  Water-stained ceilings, sagging sheetrock, plaster cracks, and popcorn texture patching.
                </p>
              </Link>
              <Link to="/drywall-repair/robbinsville" className="bento-card bg-background p-6 group">
                <h3 className="brutalist-headline text-lg text-foreground mb-2 flex items-center justify-between">
                  Drywall Repair in Robbinsville
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="font-body text-sm text-muted-foreground">
                  Nail pops, corner cracks, and doorknob holes across Robbinsville Township.
                </p>
              </Link>
            </div>
            <p className="font-body text-base text-muted-foreground leading-relaxed mt-8 max-w-3xl">
              Dealing with a stained ceiling, sagging drywall seam, or popcorn texture repair after
              a leak? See our dedicated{" "}
              <Link to="/ceiling-repair" className="underline decoration-2 underline-offset-4 text-foreground">
                ceiling and popcorn ceiling repair page
              </Link>{" "}
              for scope, pre-1980 safety rules, and flat pricing.
            </p>
          </div>
        </section>

        <section className="py-20 bg-muted heavy-border-b">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">FAQ</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-10">
              Things People Ask About Drywall.
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="bento-card bg-background p-6 md:p-8">
                  <h3 className="brutalist-headline text-lg md:text-xl text-foreground mb-3">{faq.question}</h3>
                  <p className="font-body text-base text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteSection />

        <section className="py-20 bg-foreground text-background">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10 text-center">
            <h2 className="brutalist-headline text-3xl md:text-5xl text-background mb-4">
              Send Us the Hole.
            </h2>
            <p className="font-body text-lg text-background/80 mb-10">
              One photo and you will know today whether it is a single Visit or a bigger repair with a written price.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#quote" className="brutalist-cta">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a href="tel:6093038627" className="brutalist-cta-secondary-on-dark">
                <Phone className="h-4 w-4" />
                Call (609) 303-8627
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DrywallRepair;
