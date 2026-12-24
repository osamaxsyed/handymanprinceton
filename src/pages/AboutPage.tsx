import Header from "@/components/Header";
import About from "@/components/About";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About Osama Syed | Central Jersey Home Services LLC"
        description="Company background and licensing for Osama Syed and Central Jersey Home Services LLC. Registered, bonded, and insured NJ contractor, NJ HIC #13VH13918800."
        canonical="/about"
      />
      <Header />
      <main>
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
