import Header from "@/components/Header";
import { site } from "@/data/site";
import { QuoteSection } from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import EstimateLink from "@/components/EstimateLink";
import { ArrowRight, Phone, PaintRoller, CheckCircle2, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "How much does ceiling or popcorn ceiling repair cost in Princeton?",
    answer:
      "Small ceiling patches, nail pops, and minor tape-seam repairs fit inside our $345 flat-rate visit (up to 2 hours of work). Larger water-damage cutouts, sagging drywall sections, and multi-coat popcorn texture blends get one written price for the whole job before we start, with materials included on the quote.",
  },
  {
    question: "Can you match popcorn ceiling texture after a leak or cutout?",
    answer:
      "Yes. After the leak is fixed and the damaged board is replaced and taped flush, we spray or apply matching acoustic popcorn texture and feather the edge into the surrounding ceiling. On older or heavily painted popcorn ceilings, priming and repainting the full ceiling after patching usually gives the cleanest blend, and we tell you that up front.",
  },
  {
    question: "Do you scrape or remove whole pre-1980 popcorn ceilings?",
    answer:
      "No—we stay on the repair side of the line and never scrape untested pre-1980 acoustic ceilings. Popcorn texture installed before roughly 1980 can contain asbestos, which requires lab testing and licensed abatement before full removal. For newer ceilings or targeted leak repairs, send photos and your home's build year so we can confirm safe scope before booking.",
  },
  {
    question: "My ceiling has a brown water stain—can you paint right over it?",
    answer:
      "Only after the leak above it is confirmed fixed and the board is still firm and dry. If the drywall or plaster is soft, sagging, or crumbling, painting over it traps moisture and leads to mold or collapse. We cut out the soft section, confirm the joist bay is dry, fasten new board, tape, texture-match, and seal with stain-blocking primer.",
  },
  {
    question: "Do you repair plaster ceilings in older Princeton houses?",
    answer:
      "Yes. Older homes around Nassau Street, Pennington, and Lawrenceville often have plaster-on-lath ceilings that crack along joists or sag where plaster keys broke. We stabilize loose plaster, tape and skim with setting compound, and blend the finish rather than screwing thick drywall over good plaster.",
  },
  {
    question: "Do I need a permit for ceiling drywall repair in New Jersey?",
    answer:
      "Not for typical repairs in a one- or two-family home. Under New Jersey's Uniform Construction Code (N.J.A.C. 5:23-2.7), drywall and plaster repair covering less than 25% of the surface area counts as ordinary maintenance with no permit. Opening ceilings for new framing, plumbing, or wiring requires permits and the appropriate licensed trade.",
  },
];

const repairTypes = [
  {
    title: "Water-damaged ceiling cutouts",
    body: "Once your plumber or roofer stops the leak and the cavity dries, we cut out soft or stained drywall to the nearest joists, install new moisture-free sheetrock, tape, feather three coats of compound, and seal with stain-blocking primer.",
  },
  {
    title: "Popcorn & textured ceiling patching",
    body: "Plumber access holes, recessed-light relocations, and leak patches in acoustic popcorn, knockdown, or orange-peel ceilings get patched flush and texture-matched so the repair blends into the rest of the room.",
  },
  {
    title: "Sagging drywall & tape-seam failures",
    body: "Ceilings that droop along a seam or pop drywall nails are pulled tight with new framing screws, re-taped with fiberglass mesh and setting compound, and feathered wide across the joint.",
  },
  {
    title: "Older plaster ceiling cracks",
    body: "In prewar Princeton, Pennington, and Hopewell Valley houses, ceiling cracks need plaster-appropriate stabilization and setting compound rather than quick tub spackle that reopens next winter.",
  },
];

const CeilingRepair = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Ceiling & Popcorn Ceiling Repair Princeton NJ | Flat-Rate"
        description="Water-damaged ceilings, sagging drywall, plaster cracks & popcorn ceiling patching in Princeton & Mercer County NJ. $345 minimum. NJ HIC #13VH13918800."
        canonical="/ceiling-repair"
      />
      <Header />

      <main>
        <section className="bg-foreground text-background heavy-border-b py-20 md:py-28">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow text-background/70">
              <PaintRoller className="inline h-3 w-3 mr-2" />
              Ceilings &amp; Texture Matching
            </div>
            <h1 className="brutalist-headline text-4xl md:text-7xl text-background mb-6 leading-[0.95]">
              Ceiling &amp; Popcorn Ceiling Repair.
              <br />
              <span className="text-background/70">Princeton &amp; Mercer County, NJ.</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-background/85 max-w-2xl mb-10 border-l-4 border-background pl-5">
              <Link to="/" className="underline decoration-2 underline-offset-4 text-inherit">
                Princeton Handyman
              </Link>{" "}
              repairs water-damaged ceilings, sagging sheetrock, plaster cracks, and popcorn ceiling
              patches across Princeton, West Windsor, Hopewell Township, Lawrence Township, and
              Plainsboro. Flat-rate pricing—$345 minimum for small patches, one written price for
              larger ceiling sections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={site.smsHref} className="brutalist-cta">
                <MessageSquare className="h-5 w-5" />
                Text a Photo of the Ceiling
              </a>
              <a href={site.phoneHref} className="brutalist-cta-secondary-on-dark">
                <Phone className="h-5 w-5" />
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">Scope</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-10">
              Ceiling Repairs We Handle.
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                "Water-damaged ceiling board cut out and replaced once the leak is fixed",
                "Popcorn (acoustic) ceiling patching and texture blending after repairs",
                "Sagging drywall ceilings refastened to joists or re-sheeted",
                "Bubbled drywall tape seams, nail pops, and ceiling cracks",
                "Plumber and electrician ceiling access holes closed and finished",
                "Plaster ceiling crack stabilization in older Mercer County homes",
                "Stain-blocking primer applied over dry water rings before paint",
                "Drop-cloth dust protection and thorough cleanup on every job",
              ].map((item) => (
                <div key={item} className="bento-card bg-background p-5 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                  <span className="font-body text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted heavy-border-b">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">How We Fix It</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-8">
              Four Common Mercer County Ceiling Calls.
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {repairTypes.map((item) => (
                <div key={item.title} className="bento-card bg-background p-6">
                  <h3 className="brutalist-headline text-lg text-foreground mb-3">{item.title}</h3>
                  <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">Safety &amp; Scope Limits</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-6">
              Pre-1980 Popcorn Ceiling Removal, Lead Rules, and Permits.
            </h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              <strong>Pre-1980 popcorn ceilings:</strong> Acoustic texture applied before roughly
              1980 can contain asbestos. We do not scrape or sand untested pre-1980 popcorn
              ceilings—full popcorn removal on an older home starts with lab testing and, if
              positive, a licensed abatement contractor. Tell us the year your home was built when
              you send photos so we confirm safe repair scope first.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              <strong>Pre-1978 lead paint (EPA 40 CFR 745):</strong> In homes built before 1978,
              disturbing more than 6 square feet of painted interior surface in a room requires
              lead-safe work practices by an EPA-certified firm. Small patches stay well below that;
              larger cutouts on pre-1978 ceilings are flagged up front before anything is cut.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              <strong>Repairs, not gut renovations:</strong> Under New Jersey&apos;s Uniform
              Construction Code (N.J.A.C. 5:23-2.7), drywall and plaster repair under 25% of the
              surface area in a one- or two-family home is ordinary maintenance with no permit. If
              you also need wall repairs or ceiling repainting afterward, see{" "}
              <Link to="/drywall-repair" className="underline decoration-2 underline-offset-4 text-foreground">
                drywall repair
              </Link>{" "}
              and{" "}
              <Link to="/painting-touch-ups" className="underline decoration-2 underline-offset-4 text-foreground">
                painting touch-ups
              </Link>
              , or check our{" "}
              <Link to="/handyman" className="underline decoration-2 underline-offset-4 text-foreground">
                $345 flat-rate visit
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-20 bg-muted heavy-border-b">
          <div className="w-full max-w-5xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">Flat Pricing</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-6">
              How Ceiling Repair Is Priced.
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bento-card bg-background p-7">
                <p className="brutalist-section-eyebrow mb-1">Small ceiling fixes</p>
                <p className="font-headline font-bold text-[38px] leading-none text-primary mb-2">$345</p>
                <p className="font-body text-base font-semibold text-foreground mb-3">
                  Minimum visit, covers up to 2 hours of work
                </p>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  Nail pops, small seam bubbles, minor stain priming, or patching a single small
                  access hole where one stop gets the job done.
                </p>
              </div>
              <div className="bento-card bg-background p-7">
                <p className="brutalist-section-eyebrow mb-1">Larger ceiling &amp; popcorn jobs</p>
                <p className="font-headline font-bold text-[38px] leading-none text-primary mb-2">One price</p>
                <p className="font-body text-base font-semibold text-foreground mb-3">
                  Written for the whole job before we start
                </p>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  Water-damaged ceiling cutouts, multi-coat taping with drying stops, texture
                  blending, and priming. Jobs over $500 include a signed NJ contract (NJ HIC
                  #13VH13918800) with a 3-business-day right to cancel.
                </p>
                <EstimateLink className="mt-4" />
              </div>
            </div>
            <p className="font-body text-base text-muted-foreground max-w-3xl">
              We serve Princeton plus{" "}
              <Link to="/service-areas/west-windsor" className="underline decoration-2 underline-offset-4 text-foreground">
                West Windsor
              </Link>
              ,{" "}
              <Link to="/service-areas/hopewell-township" className="underline decoration-2 underline-offset-4 text-foreground">
                Hopewell Township
              </Link>
              ,{" "}
              <Link to="/service-areas/lawrence-township" className="underline decoration-2 underline-offset-4 text-foreground">
                Lawrence Township
              </Link>
              ,{" "}
              <Link to="/service-areas/plainsboro" className="underline decoration-2 underline-offset-4 text-foreground">
                Plainsboro
              </Link>
              , and{" "}
              <Link to="/service-areas/montgomery" className="underline decoration-2 underline-offset-4 text-foreground">
                Montgomery
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-20 bg-background heavy-border-b">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
            <div className="brutalist-section-eyebrow">FAQ</div>
            <h2 className="brutalist-headline text-3xl md:text-5xl text-foreground mb-10">
              Ceiling &amp; Popcorn Repair Questions.
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="bento-card bg-background p-6 md:p-8">
                  <h3 className="brutalist-headline text-lg md:text-xl text-foreground mb-3">
                    {faq.question}
                  </h3>
                  <p className="font-body text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteSection />

        <section className="py-20 bg-foreground text-background">
          <div className="w-full max-w-4xl mx-auto px-6 md:px-10 text-center">
            <h2 className="brutalist-headline text-3xl md:text-5xl text-background mb-4">
              Text a Photo of Your Ceiling.
            </h2>
            <p className="font-body text-lg text-background/80 mb-10">
              Send one shot from across the room and one up close—we will reply the same business
              day with a straight flat price.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#quote" className="brutalist-cta">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a href={site.phoneHref} className="brutalist-cta-secondary-on-dark">
                <Phone className="h-4 w-4" />
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CeilingRepair;
