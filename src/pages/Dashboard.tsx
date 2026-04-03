import { useState } from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Plane, 
  FileText, 
  Bell, 
  Settings, 
  Users, 
  BarChart3, 
  LogOut, 
  Search,
  Plus,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";

const sidebarLinks = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Travel Workflow", icon: Plane },
  { name: "Document Tracker", icon: FileText },
  { name: "Reminders", icon: Bell },
  { name: "Analytics", icon: BarChart3 },
  { name: "Team", icon: Users },
  { name: "Settings", icon: Settings },
];

const stats = [
  { label: "Active Workflows", value: "12", change: "+2", icon: LayoutDashboard, color: "text-brand-cyan" },
  { label: "Pending Approvals", value: "5", change: "-1", icon: Clock, color: "text-brand-purple" },
  { label: "Document Alerts", value: "3", change: "0", icon: AlertCircle, color: "text-red-400" },
  { label: "Completed Tasks", value: "128", change: "+24", icon: CheckCircle2, color: "text-green-400" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-brand-graphite text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 hidden lg:flex flex-col p-6">
        <Link to="/" className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-brand-cyan to-brand-purple flex items-center justify-center">
            <LayoutDashboard className="text-white w-5 h-5" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Intel Press <span className="text-brand-cyan">Global</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-2">
          {sidebarLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveTab(link.name)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                activeTab === link.name 
                  ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <link.icon className="w-5 h-5" />
              {link.name}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/5 transition-all">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/10 w-96">
            <Search className="w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search workflows, documents, or team members..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-cyan rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">Kwesi Intel</p>
                <p className="text-xs text-gray-500">Admin Account</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-brand-cyan to-brand-purple border-2 border-white/10" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl font-display font-bold mb-2">Enterprise Dashboard</h1>
              <p className="text-gray-400">Welcome back, Kwesi. Here's what's happening today.</p>
            </div>
            <button className="px-6 py-3 rounded-xl bg-brand-cyan text-white font-bold flex items-center gap-2 hover:scale-105 transition-all">
              <Plus className="w-5 h-5" />
              New Workflow
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <span className={cn("text-xs font-bold px-2 py-1 rounded-full bg-white/5", 
                    stat.change.startsWith('+') ? "text-green-400" : "text-red-400"
                  )}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Active Travel Workflows</h3>
                  <button className="text-sm text-brand-cyan hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {[
                    { user: "Sarah Jenkins", destination: "London, UK", status: "In Progress", date: "Apr 12 - Apr 18" },
                    { user: "Michael Chen", destination: "Singapore", status: "Pending Approval", date: "May 02 - May 10" },
                    { user: "Elena Rodriguez", destination: "Madrid, Spain", status: "Completed", date: "Mar 20 - Mar 25" },
                  ].map((workflow) => (
                    <div key={workflow.user} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">
                          {workflow.user.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{workflow.user}</p>
                          <p className="text-xs text-gray-500">{workflow.destination}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium mb-1">{workflow.date}</p>
                        <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                          workflow.status === "Completed" ? "bg-green-400/10 text-green-400" :
                          workflow.status === "Pending Approval" ? "bg-yellow-400/10 text-yellow-400" :
                          "bg-brand-cyan/10 text-brand-cyan"
                        )}>
                          {workflow.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-bold text-lg mb-6">Workflow Intelligence Analytics</h3>
                <div className="h-64 flex items-end justify-between gap-2 px-4">
                  {[40, 70, 45, 90, 65, 80, 55, 75, 60, 85, 50, 95].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: i * 0.05, duration: 1 }}
                        className={cn("w-full rounded-t-lg bg-linear-to-t", 
                          i % 2 === 0 ? "from-brand-cyan to-brand-cyan/20" : "from-brand-purple to-brand-purple/20"
                        )} 
                      />
                      <span className="text-[10px] text-gray-500">M{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Cards */}
            <div className="space-y-6">
              <div className="glass-card p-6 bg-linear-to-br from-brand-cyan/10 to-brand-purple/10">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-brand-cyan" />
                  Upcoming Reminders
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border-l-4 border-red-400">
                    <p className="text-xs text-red-400 font-bold mb-1">EXPIRES IN 2 DAYS</p>
                    <p className="text-sm font-bold">Passport Renewal - Sarah J.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border-l-4 border-brand-cyan">
                    <p className="text-xs text-brand-cyan font-bold mb-1">TOMORROW</p>
                    <p className="text-sm font-bold">Visa Application - Michael C.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border-l-4 border-brand-purple">
                    <p className="text-xs text-brand-purple font-bold mb-1">NEXT WEEK</p>
                    <p className="text-sm font-bold">Travel Policy Review</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-sm font-bold hover:bg-white/5 transition-all">
                  View Reminders Center
                </button>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-bold mb-4">AI Document Intelligence</h3>
                <div className="p-8 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center group hover:border-brand-cyan/50 transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Plus className="w-6 h-6 text-brand-cyan" />
                  </div>
                  <p className="text-sm font-bold mb-1">Secure File Upload</p>
                  <p className="text-xs text-gray-500">Upload IDs, Passports, or Contracts for AI processing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
