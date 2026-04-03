import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Hero from "@/src/components/sections/Hero";
import About from "@/src/components/sections/About";
import Products from "@/src/components/sections/Products";
import WhyChooseUs from "@/src/components/sections/WhyChooseUs";
import CaseStudies from "@/src/components/sections/CaseStudies";
import Contact from "@/src/components/sections/Contact";
import { motion } from "motion/react";

export default function LandingPage() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <WhyChooseUs />
        <CaseStudies />
        
        {/* Vision Section */}
        <section className="py-24 px-6 bg-linear-to-b from-brand-graphite to-brand-blue relative overflow-hidden">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-12 md:p-20 border-brand-cyan/20"
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Our Vision</h2>
              <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light italic">
                "To become Africa’s leading enterprise AI workflow platform, building intelligent systems that simplify operations for businesses globally."
              </p>
            </motion.div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
