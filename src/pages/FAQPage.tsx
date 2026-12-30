import Header from "@/components/Header";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const FAQPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Pricing, Warranty & Scheduling FAQ | Central NJ Home Repairs"
        description="Answers on our $345 flat-rate visit, 50% deposit, NJ permit rules, one-year labor warranty, and Mercer County scheduling before you book."
        canonical="/faq"
      />
      <Header />
      <main>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default FAQPage;
