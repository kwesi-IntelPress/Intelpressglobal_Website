import { useState, FormEvent } from "react";
import { Cpu, Github, Twitter, Linkedin, Send, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    
    // Mock API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setMessage("Thank you for subscribing to our newsletter!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <footer className="bg-brand-graphite border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-brand-cyan to-brand-purple flex items-center justify-center">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Intel Press <span className="text-brand-cyan">Global</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-8">
              Building the next generation of AI systems that combine automation, intelligence, and human-centered design to improve how work gets done globally.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/kwesi-IntelPress" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-cyan transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Travel Management AI</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Workflow Automation</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Document Intelligence</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Custom AI Development</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-cyan transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-bold mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-6">
              Subscribe to our newsletter for the latest updates on enterprise AI and workflow automation.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-cyan focus:outline-none transition-colors text-sm"
                  disabled={status === "loading" || status === "success"}
                />
                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className={cn(
                    "absolute right-2 top-1.5 p-1.5 rounded-lg transition-all",
                    status === "success" ? "bg-green-500 text-white" : "bg-brand-cyan text-white hover:scale-105"
                  )}
                >
                  {status === "loading" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : status === "success" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
              {message && (
                <p className={cn(
                  "text-xs font-medium",
                  status === "success" ? "text-green-400" : "text-red-400"
                )}>
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>© 2026 Intel Press Global. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
