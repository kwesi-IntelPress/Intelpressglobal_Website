import { motion } from "motion/react";
import { Plane, Workflow, Code, CheckCircle2 } from "lucide-react";

const products = [
  {
    title: "Travel Management AI Platform",
    description: "A generative AI-powered system that helps organizations manage personnel travel with intelligence and precision.",
    icon: Plane,
    color: "text-brand-cyan",
    features: [
      "Smart itinerary generation",
      "Flight and travel reminders",
      "Passport and visa expiry alerts",
      "Secure travel and ID document uploads",
      "Renewal deadline monitoring",
      "HR and operations dashboard",
      "Automated notifications",
      "Compliance support",
      "Multi-team access"
    ]
  },
  {
    title: "Workflow Intelligence Systems",
    description: "AI tools that automate repetitive business processes, internal approvals, reminders, and task routing.",
    icon: Workflow,
    color: "text-brand-purple",
    features: [
      "Process automation",
      "Internal approvals",
      "Smart reminders",
      "Task routing",
      "Operational efficiency"
    ]
  },
  {
    title: "Custom Enterprise AI Development",
    description: "Tailored generative AI applications built for sector-specific challenges.",
    icon: Code,
    color: "text-brand-cyan",
    features: [
      "Sector-specific solutions",
      "Tailored AI applications",
      "Enterprise-grade security",
      "Scalable architecture"
    ]
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 px-6 bg-brand-graphite relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            AI Products Designed for <span className="text-brand-cyan">Real-World Productivity</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Practical generative AI systems that solve everyday and complex operational problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 hover:border-brand-cyan/50 transition-colors group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <product.icon className={`w-8 h-8 ${product.color}`} />
                </div>
                {product.title === "Travel Management AI Platform" && (
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                    Under Development
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold mb-4">{product.title}</h3>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                {product.description}
              </p>
              
              <ul className="space-y-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
