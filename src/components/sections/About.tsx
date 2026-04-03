import { motion } from "motion/react";
import { Target, Lightbulb, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Building the Future of <span className="text-brand-cyan">Practical AI Solutions</span>
            </h2>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              At Intel Press Global, we create generative AI-backed webapps designed to solve everyday operational challenges, making work easier for everyone.
            </p>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              Our mission is simple: use generative AI to remove friction from everyday tasks. From our flagship travel management app to document intelligence and automated reminders, our solutions help businesses reduce risk, improve productivity, and make better decisions faster.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <Target className="text-brand-cyan w-8 h-8 mb-4" />
                <h4 className="font-bold mb-2">Precision</h4>
                <p className="text-xs text-gray-500">AI built for real business use cases with high accuracy.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <Lightbulb className="text-brand-purple w-8 h-8 mb-4" />
                <h4 className="font-bold mb-2">Innovation</h4>
                <p className="text-xs text-gray-500">Human-centered design combined with cutting-edge tech.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <TrendingUp className="text-brand-cyan w-8 h-8 mb-4" />
                <h4 className="font-bold mb-2">Scalability</h4>
                <p className="text-xs text-gray-500">Future-proof modular infrastructure for global growth.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-linear-to-br from-brand-cyan/20 via-brand-purple/20 to-transparent border border-white/10 flex items-center justify-center p-8">
              <div className="w-full h-full glass-card p-8 flex flex-col justify-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-cyan/20 flex items-center justify-center">
                    <span className="text-brand-cyan font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Automate</h4>
                    <p className="text-sm text-gray-400">Remove repetitive manual tasks.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center">
                    <span className="text-brand-purple font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Intelligence</h4>
                    <p className="text-sm text-gray-400">Data-driven decision support.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-cyan/20 flex items-center justify-center">
                    <span className="text-brand-cyan font-bold">03</span>
                  </div>
                  <div>
                    <h4 className="font-bold">Optimize</h4>
                    <p className="text-sm text-gray-400">Improve productivity across teams.</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-cyan/30 blur-3xl rounded-full -z-10" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-purple/30 blur-3xl rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
