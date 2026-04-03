import { motion } from "motion/react";
import { Shield, Zap, Layout, Layers, Users, Rocket } from "lucide-react";

const points = [
  {
    title: "AI built for real business use cases",
    icon: Rocket,
    color: "text-brand-cyan"
  },
  {
    title: "Secure and enterprise-ready systems",
    icon: Shield,
    color: "text-brand-purple"
  },
  {
    title: "Productivity-first design",
    icon: Zap,
    color: "text-brand-cyan"
  },
  {
    title: "Scalable architecture",
    icon: Layers,
    color: "text-brand-purple"
  },
  {
    title: "Human-centered UX",
    icon: Users,
    color: "text-brand-cyan"
  },
  {
    title: "Future-proof modular infrastructure",
    icon: Layout,
    color: "text-brand-purple"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Why Businesses Choose <span className="text-brand-cyan">Intel Press Global</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-6 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <point.icon className={`w-6 h-6 ${point.color}`} />
              </div>
              <h4 className="font-bold text-lg">{point.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
