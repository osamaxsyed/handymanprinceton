import { CheckCircle, ArrowRight, Phone, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { RATING } from "@/data/coreServices";
import { site } from "@/data/site";

const About = () => {
  const credentials = [
    "Registered NJ Home Improvement Contractor, #13VH13918800",
    "General liability insurance in force",
    "Bonded in the State of New Jersey",
    `${RATING.value} on Google across ${RATING.count} public reviews (earned through our East Brunswick Handyman brand)`,
    "One-year labor warranty on every job",
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background heavy-border-b py-20 md:py-28">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
          <div className="brutalist-section-eyebrow text-background/70">Company &amp; Licensing</div>
          <h1 className="brutalist-headline text-4xl md:text-7xl text-background mb-6 leading-[0.95]">
            About Osama Syed &amp; Central Jersey Home Services LLC
          </h1>
          <p className="font-body text-lg md:text-xl text-background/85 max-w-2xl border-l-4 border-background pl-5 mb-8">
            Registered, bonded, and insured NJ home improvement contractor ({site.license}). Looking to check flat-rate pricing or book a repair visit? Start on our{" "}
            <Link to="/" className="underline decoration-2 underline-offset-4 text-background">
              Princeton handyman home page
            </Link>
            .
          </p>
          <Link to="/" className="brutalist-cta w-fit">
            View Services &amp; Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Founder bio + Credentials */}
      <section className="py-20 md:py-28 bg-background">
        <div className="w-full max-w-4xl mx-auto px-6 md:px-10 space-y-14">
          <div>
            <div className="brutalist-section-eyebrow">Founder</div>
            <h2 className="brutalist-headline text-2xl md:text-4xl text-foreground mb-4">
              Background &amp; Accountability
            </h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
              {site.legalName} was founded by Osama Syed, who has spent more than fifteen years doing hands-on repair and carpentry work across central New Jersey. The rules have not changed in that time: agree the price first, arrive when promised, do the job the right way, and leave the room cleaner than it was.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              The company holds a New Jersey home improvement contractor registration ({site.license}), carries a bond, and is insured. The people who work on your house are background-checked, vetted, insured local craftsmen, and the owner stands behind each of them.
            </p>
          </div>

          <div>
            <div className="brutalist-section-eyebrow">One Contractor, Local Coverage</div>
            <h2 className="brutalist-headline text-2xl md:text-4xl text-foreground mb-4">
              Same License, Same Crew Across Central NJ
            </h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              {site.legalName} operates local service brands across Middlesex and Mercer counties under one license, one insurance policy, and the same crew. The Google reviews shown on this site were earned under our East Brunswick Handyman profile, and we state that wherever they appear.
            </p>
          </div>

          <div>
            <div className="brutalist-section-eyebrow">Scope &amp; Standards</div>
            <h2 className="brutalist-headline text-2xl md:text-4xl text-foreground mb-4">
              Small Jobs, Not Permit Remodels.
            </h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
              We focus on everyday home repairs and ordinary maintenance priced before work starts. Most lists finish in a single visit; larger jobs run one to three days, with half down to hold the date and the balance on completion.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
              Gut bathroom and kitchen renovations, additions, and work requiring a construction permit are outside our lane, and we say so on the first call.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              Browse our full service list and booking form on the{" "}
              <Link to="/" className="underline decoration-2 underline-offset-4 text-foreground">
                main page
              </Link>
              , or view our{" "}
              <Link to="/service-areas" className="underline decoration-2 underline-offset-4 text-foreground">
                Mercer County service areas
              </Link>
              .
            </p>
          </div>

          <div>
            <div className="brutalist-section-eyebrow">Credentials</div>
            <h2 className="brutalist-headline text-2xl md:text-4xl text-foreground mb-6">
              Registered, Insured, Answerable
            </h2>
            <ul className="space-y-3">
              {credentials.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                  <span className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-foreground text-background heavy-border p-8 md:p-10 text-center">
            <h3 className="brutalist-headline text-2xl md:text-3xl text-background mb-3">
              Ready to Book a Visit?
            </h3>
            <p className="font-body text-base text-background/80 mb-6 max-w-md mx-auto">
              Start on our main page for a written quote, or text photos for a same-business-day price.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/" className="brutalist-cta">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={site.smsHref} className="brutalist-cta-secondary-on-dark">
                <MessageSquare className="h-4 w-4" />
                Text Us a Photo
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 font-headline font-black uppercase tracking-wider text-sm px-8 py-4 bg-transparent text-background border-2 border-background hover:bg-background hover:text-foreground active:translate-y-0.5 transition-all rounded-none"
              >
                <Phone className="h-4 w-4" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
