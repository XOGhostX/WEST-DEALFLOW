
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Building2,
  Users,
  FileText,
  Settings,
  Plus,
  TrendingUp,
  DollarSign,
  Home,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Calculator,
} from "lucide-react";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Deal Analyzer", icon: Calculator },
    { name: "Properties", icon: Building2 },
    { name: "Cash Buyers", icon: Users },
    { name: "Deal Pipeline", icon: TrendingUp },
    { name: "Reports", icon: FileText },
    { name: "Settings", icon: Settings },
  ];

  const stats = [
    { title: "Total Deals", value: "0", icon: Building2, change: "Start adding deals" },
    { title: "Total ARV", value: "$0", icon: Home, change: "Across all properties" },
    { title: "Potential Profit", value: "$0", icon: DollarSign, change: "Estimated assignments" },
    { title: "Cash Buyers", value: "0", icon: Users, change: "Your investor network" },
  ];

  return (
    <main className="min-h-screen bg-[#090909] text-white flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed lg:static z-50 top-0 left-0 h-screen w-64 bg-[#111111] border-r border-white/10 p-6 flex flex-col transition-transform ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}>
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-2xl font-black tracking-wider">
              WEST<span className="text-amber-400">.</span>
            </h1>
            <p className="text-[10px] tracking-[3px] text-gray-500">
              DEALFLOW
            </p>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>

        <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  active
                    ? "bg-amber-400 text-black font-bold"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto border border-white/10 rounded-xl p-4">
          <p className="text-sm font-semibold">WEST DEALFLOW</p>
          <p className="text-xs text-gray-500 mt-1">
            Nationwide Real Estate Platform
          </p>
          <p className="text-xs text-amber-400 mt-3">
            Version 1.0.0
          </p>
        </div>
      </aside>

      <section className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu />
            </button>
            <div>
              <p className="text-gray-500 text-xs">WEST DEALFLOW / WORKSPACE</p>
              <h2 className="text-2xl md:text-3xl font-bold mt-1">
                {activePage}
              </h2>
            </div>
          </div>

          <button
            onClick={() => setActivePage("Deal Analyzer")}
            className="bg-amber-400 hover:bg-amber-300 text-black font-bold px-4 py-3 rounded-xl flex items-center gap-2 text-sm"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">New Deal</span>
          </button>
        </header>

        {activePage === "Dashboard" ? (
          <>
            <div className="mb-8">
              <h3 className="text-xl font-bold">Welcome to WEST DEALFLOW.</h3>
              <p className="text-gray-500 text-sm mt-2">
                Your nationwide real estate investment command center.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="bg-[#151515] border border-white/10 rounded-2xl p-5"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-gray-400 text-sm">{stat.title}</p>
                      <Icon className="text-amber-400" size={20} />
                    </div>
                    <h3 className="text-3xl font-bold mt-5">{stat.value}</h3>
                    <p className="text-xs text-gray-500 mt-2">
                      {stat.change}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2 bg-[#151515] border border-white/10 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-bold text-lg">Deal Pipeline</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Track your investment opportunities.
                    </p>
                  </div>
                  <TrendingUp className="text-amber-400" />
                </div>

                <div className="py-14 text-center border border-dashed border-white/10 rounded-xl">
                  <Building2 className="mx-auto text-gray-600 mb-3" size={35} />
                  <p className="font-semibold">No deals yet</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Your properties will appear here.
                  </p>
                  <button
                    onClick={() => setActivePage("Deal Analyzer")}
                    className="mt-5 text-amber-400 text-sm font-semibold"
                  >
                    Analyze your first deal →
                  </button>
                </div>
              </div>

              <div className="bg-[#151515] border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-2">Quick Actions</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Get started with your business.
                </p>

                {[
                  { name: "Analyze a Property", icon: Calculator, page: "Deal Analyzer" },
                  { name: "Add a Property", icon: Building2, page: "Properties" },
                  { name: "Add a Cash Buyer", icon: Users, page: "Cash Buyers" },
                  { name: "View Reports", icon: FileText, page: "Reports" },
                ].map((action) => {
                  const Icon = action.icon;

                  return (
                    <button
                      key={action.name}
                      onClick={() => setActivePage(action.page)}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm border-b border-white/5"
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} className="text-amber-400" />
                        {action.name}
                      </span>
                      <ArrowUpRight size={16} className="text-gray-500" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 bg-[#151515] border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="text-amber-400" />
                <h3 className="font-bold">Nationwide Operations</h3>
              </div>
              <p className="text-gray-500 text-sm">
                Analyze investment opportunities across all 50 states.
                Manage residential, multifamily, commercial, land, and
                alternative real estate assets.
              </p>
            </div>
          </>
        ) : (
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold">{activePage}</h3>
            <p className="text-gray-400 mt-3">
              This section is being developed. Your WEST DEALFLOW workspace
              is ready for its next module.
            </p>
            <button
              onClick={() => setActivePage("Dashboard")}
              className="mt-6 bg-amber-400 text-black px-5 py-3 rounded-xl font-bold"
            >
              Return to Dashboard
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
