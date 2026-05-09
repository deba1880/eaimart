"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import type { ReactNode } from "react";

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  lowStockCount: number;
  revenueToday: number;
  pendingOrders: number;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Welcome back, {session?.user?.name}!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{today}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Products"   value={loading ? "…" : (stats?.totalProducts   ?? "—")} iconColor="text-indigo-600" icon={<BoxIcon />} />
        <StatCard label="Total Customers"  value={loading ? "…" : (stats?.totalCustomers  ?? "—")} iconColor="text-blue-600"   icon={<UsersIcon />} />
        <StatCard label="Total Orders"     value={loading ? "…" : (stats?.totalOrders     ?? "—")} iconColor="text-green-600"  icon={<BagIcon />} />
        <StatCard label="Pending Orders"   value={loading ? "…" : (stats?.pendingOrders   ?? "—")} iconColor="text-amber-600"  icon={<ClockIcon />} />
        <StatCard label="Revenue Today"    value={loading ? "…" : (stats ? `₹${Number(stats.revenueToday).toLocaleString("en-IN")}` : "—")} iconColor="text-emerald-600" icon={<CurrencyIcon />} />
        <StatCard label="Low Stock Items"  value={loading ? "…" : (stats?.lowStockCount   ?? "—")} iconColor="text-red-600"    icon={<AlertIcon />}
          highlight={!loading && (stats?.lowStockCount ?? 0) > 0} />
      </div>

      {!loading && (stats?.lowStockCount ?? 0) > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
          <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-red-800 dark:text-red-300">
              {stats?.lowStockCount} product{(stats?.lowStockCount ?? 0) > 1 ? "s are" : " is"} running low on stock
            </p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
              Go to Inventory to review and restock.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon, iconColor, highlight }: {
  label: string; value: number | string; icon: ReactNode; iconColor: string; highlight?: boolean;
}) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border flex items-center gap-4 ${
      highlight ? "border-red-300 dark:border-red-700" : "border-gray-100 dark:border-gray-700"
    }`}>
      <div className={`flex-shrink-0 bg-gray-50 dark:bg-gray-700 rounded-lg p-2.5 ${iconColor}`}>{icon}</div>
      <div>
        <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{value}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</div>
      </div>
    </div>
  );
}

const BoxIcon      = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
const UsersIcon    = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const BagIcon      = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const ClockIcon    = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const CurrencyIcon = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertIcon    = () => <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
