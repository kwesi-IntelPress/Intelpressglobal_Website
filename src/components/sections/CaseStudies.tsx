import { motion } from "motion/react";
import { ArrowUpRight, BarChart3, Clock, ShieldCheck } from "lucide-react";

const metrics = [
  { label: "Manual travel coordination reduction", value: "70%", icon: Clock },
  { label: "Missed document renewal deadlines", value: "90% fewer", icon: ShieldCheck },
  { label: "Faster workflow response time", value: "3x", icon: BarChart3 },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Solutions Already <span className="text-brand-cyan">Making Work Easier</span>
            </h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              Our flagship Travel Management AI Platform demonstrates how generative AI improves corporate mobility, reduces compliance risks, and helps HR teams manage staff travel efficiently.
            </p>

            <div className="space-y-8 mb-12">
              <h4 className="font-bold text-xl mb-6">Upcoming solutions include:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "document intelligence engines",
                  "workflow reminders",
                  "enterprise AI copilots",
                  "reporting assistants",
                  "task orchestration systems"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 rounded-full bg-brand-cyan" />
                    <span className="text-sm capitalize">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6"
          >
            {metrics.map((metric, index) => (
              <div key={metric.label} className="p-8 glass-card flex items-center justify-between group hover:border-brand-cyan/50 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-cyan/10 flex items-center justify-center">
                    <metric.icon className="w-8 h-8 text-brand-cyan" />
                  </div>
                  <div>
                    <h4 className="text-3xl font-display font-bold text-white mb-1">{metric.value}</h4>
                    <p className="text-sm text-gray-400">{metric.label}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-6 h-6 text-gray-600 group-hover:text-brand-cyan transition-colors" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
