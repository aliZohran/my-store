"use client";

import React, { useState, useMemo } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  Search, MoreHorizontal, Download, TrendingUp, TrendingDown,
  ShoppingBag, DollarSign, Clock, CheckCircle2, XCircle,
  Truck, RotateCcw, Filter, ChevronDown,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────────────────────
type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "REFUNDED";

interface Order {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: OrderStatus;
  items: number;
  date: string;
  method: string;
}

// ─────────────────────────────────────────────────────────────
//  Demo data
// ─────────────────────────────────────────────────────────────
const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 12400, orders: 89,  avg: 139 },
  { month: "Feb", revenue: 18200, orders: 134, avg: 136 },
  { month: "Mar", revenue: 15800, orders: 112, avg: 141 },
  { month: "Apr", revenue: 22600, orders: 178, avg: 127 },
  { month: "May", revenue: 19400, orders: 145, avg: 134 },
  { month: "Jun", revenue: 28100, orders: 203, avg: 138 },
  { month: "Jul", revenue: 31500, orders: 241, avg: 131 },
  { month: "Aug", revenue: 26800, orders: 198, avg: 135 },
  { month: "Sep", revenue: 34200, orders: 267, avg: 128 },
  { month: "Oct", revenue: 29700, orders: 219, avg: 136 },
  { month: "Nov", revenue: 41800, orders: 312, avg: 134 },
  { month: "Dec", revenue: 38500, orders: 289, avg: 133 },
];

const DAILY_ORDERS = [
  { day: "Mon", orders: 38 }, { day: "Tue", orders: 52 },
  { day: "Wed", orders: 61 }, { day: "Thu", orders: 45 },
  { day: "Fri", orders: 78 }, { day: "Sat", orders: 92 },
  { day: "Sun", orders: 41 },
];

const STATUS_DIST = [
  { name: "Delivered",  value: 1842, color: "#0f9b8e" },
  { name: "Processing", value: 312,  color: "#f5a623" },
  { name: "Shipped",    value: 198,  color: "#3b82f6" },
  { name: "Pending",    value: 127,  color: "#a78bfa" },
  { name: "Cancelled",  value: 89,   color: "#e94560" },
  { name: "Refunded",   value: 34,   color: "#6b7280" },
];

const ORDERS: Order[] = [
  { id: "ORD-1091", customer: "Sarah Mitchell",  email: "sarah@email.com",   total: 238.00, status: "DELIVERED",  items: 2, date: "2025-07-14", method: "Stripe" },
  { id: "ORD-1090", customer: "James Kowalski",  email: "james@email.com",   total: 89.50,  status: "SHIPPED",    items: 1, date: "2025-07-14", method: "Stripe" },
  { id: "ORD-1089", customer: "Aisha Rahman",    email: "aisha@email.com",   total: 319.00, status: "PROCESSING", items: 3, date: "2025-07-13", method: "PayPal" },
  { id: "ORD-1088", customer: "Carlos Mendez",   email: "carlos@email.com",  total: 65.00,  status: "PENDING",    items: 1, date: "2025-07-13", method: "Stripe" },
  { id: "ORD-1087", customer: "Emma Thompson",   email: "emma@email.com",    total: 149.00, status: "DELIVERED",  items: 1, date: "2025-07-12", method: "Stripe" },
  { id: "ORD-1086", customer: "Liam O'Brien",    email: "liam@email.com",    total: 42.00,  status: "CANCELLED",  items: 1, date: "2025-07-12", method: "Stripe" },
  { id: "ORD-1085", customer: "Fatima Al-Zahra", email: "fatima@email.com",  total: 178.00, status: "SHIPPED",    items: 2, date: "2025-07-11", method: "PayPal" },
  { id: "ORD-1084", customer: "Daniel Park",     email: "daniel@email.com",  total: 55.00,  status: "REFUNDED",   items: 1, date: "2025-07-11", method: "Stripe" },
  { id: "ORD-1083", customer: "Nina Voronova",   email: "nina@email.com",    total: 229.00, status: "PROCESSING", items: 2, date: "2025-07-10", method: "Stripe" },
  { id: "ORD-1082", customer: "Marcus Williams", email: "marcus@email.com",  total: 119.00, status: "DELIVERED",  items: 1, date: "2025-07-10", method: "Stripe" },
  { id: "ORD-1081", customer: "Priya Sharma",    email: "priya@email.com",   total: 88.00,  status: "PENDING",    items: 2, date: "2025-07-09", method: "PayPal" },
  { id: "ORD-1080", customer: "Tom Bridges",     email: "tom@email.com",     total: 310.00, status: "DELIVERED",  items: 4, date: "2025-07-09", method: "Stripe" },
];

// ─────────────────────────────────────────────────────────────
//  Config maps
// ─────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<OrderStatus, {
  label: string;
  bg: string;
  text: string;
  dot: string;
  icon: React.ReactNode;
}> = {
  DELIVERED:  { label: "Delivered",  bg: "bg-teal-500/10",   text: "text-teal-500",   dot: "bg-teal-500",   icon: <CheckCircle2 size={11} /> },
  PROCESSING: { label: "Processing", bg: "bg-amber-500/10",  text: "text-amber-500",  dot: "bg-amber-500",  icon: <Clock size={11} /> },
  SHIPPED:    { label: "Shipped",    bg: "bg-blue-500/10",   text: "text-blue-500",   dot: "bg-blue-500",   icon: <Truck size={11} /> },
  PENDING:    { label: "Pending",    bg: "bg-purple-500/10", text: "text-purple-400", dot: "bg-purple-400", icon: <Clock size={11} /> },
  CANCELLED:  { label: "Cancelled",  bg: "bg-red-500/10",    text: "text-red-400",    dot: "bg-red-400",    icon: <XCircle size={11} /> },
  REFUNDED:   { label: "Refunded",   bg: "bg-gray-500/10",   text: "text-gray-400",   dot: "bg-gray-400",   icon: <RotateCcw size={11} /> },
};

const STATUS_TABS = ["ALL", "PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const;

// ─────────────────────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────────────────────
function fmt(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}
function cn(...c: (string | boolean | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

// ─────────────────────────────────────────────────────────────
//  Custom tooltip for charts
// ─────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label, valuePrefix = "" }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-label">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="tooltip-value">
          {p.name}: <strong>{valuePrefix}{typeof p.value === "number" && valuePrefix === "$" ? fmt(p.value) : p.value}</strong>
        </p>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Main page component
// ─────────────────────────────────────────────────────────────
export default function AdminOrdersPage() {
  const [tab,         setTab]       = useState<typeof STATUS_TABS[number]>("ALL");
  const [search,      setSearch]    = useState("");
  const [openMenu,    setOpenMenu]  = useState<string | null>(null);
  const [chartView,   setChartView] = useState<"revenue" | "orders" | "avg">("revenue");
  const [orders,      setOrders]    = useState<Order[]>(ORDERS);

  const filtered = useMemo(() =>
    orders.filter((o) => {
      const matchTab    = tab === "ALL" || o.status === tab;
      const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) ||
                          o.id.toLowerCase().includes(search.toLowerCase()) ||
                          o.email.toLowerCase().includes(search.toLowerCase());
      return matchTab && matchSearch;
    }), [orders, tab, search]);

  const tabCount = (s: typeof STATUS_TABS[number]) =>
    s === "ALL" ? orders.length : orders.filter((o) => o.status === s).length;

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    setOpenMenu(null);
  };

  // Derived KPIs from current order list
  const totalRevenue  = orders.reduce((s, o) => s + o.total, 0);
  const deliveredCount = orders.filter((o) => o.status === "DELIVERED").length;
  const pendingCount  = orders.filter((o) => o.status === "PENDING" || o.status === "PROCESSING").length;
  const cancelledCount = orders.filter((o) => o.status === "CANCELLED").length;

  return (
    <>
      {/* ── Embedded styles ── */}
      <style>{`
        /* Base */
        .orders-page { font-family: 'DM Sans', system-ui, sans-serif; color: var(--fg, #f5f5f0); display: flex; flex-direction: column; gap: 24px; max-width: 1400px; }

        /* KPI Cards */
        .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        @media (max-width: 1024px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px)  { .kpi-grid { grid-template-columns: 1fr; } }

        .kpi-card { background: hsl(var(--card, 234 30% 11%)); border: 1px solid hsl(var(--border, 234 20% 18%)); border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
        .kpi-top  { display: flex; align-items: flex-start; justify-content: space-between; }
        .kpi-icon { width: 40px; height: 40px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .kpi-badge { display: flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 20px; }
        .kpi-badge.up   { background: rgba(15,155,142,.15); color: #0f9b8e; }
        .kpi-badge.down { background: rgba(233,69,96,.15);  color: #e94560; }
        .kpi-value { font-size: 28px; font-weight: 700; font-family: 'Playfair Display', Georgia, serif; letter-spacing: -0.02em; color: hsl(var(--fg, 45 20% 96%)); }
        .kpi-label { font-size: 12px; color: hsl(var(--muted-fg, 215 20% 65%)); margin-top: 2px; }

        /* Chart panel */
        .chart-panel { background: hsl(var(--card, 234 30% 11%)); border: 1px solid hsl(var(--border, 234 20% 18%)); border-radius: 16px; padding: 24px; }
        .chart-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 24px; flex-wrap: wrap; gap: 12px; }
        .chart-title { font-size: 15px; font-weight: 600; color: hsl(var(--fg, 45 20% 96%)); margin-bottom: 3px; }
        .chart-sub   { font-size: 12px; color: hsl(var(--muted-fg, 215 20% 65%)); }
        .chart-tabs  { display: flex; gap: 4px; background: hsl(var(--bg, 234 25% 8%)); padding: 4px; border-radius: 10px; }
        .chart-tab   { padding: 6px 14px; border-radius: 7px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all .15s; color: hsl(var(--muted-fg, 215 20% 65%)); border: none; background: none; }
        .chart-tab.active { background: #e94560; color: white; }

        /* Bottom charts grid */
        .bottom-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
        @media (max-width: 1200px) { .bottom-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 768px)  { .bottom-grid { grid-template-columns: 1fr; } }

        /* Table panel */
        .table-panel { background: hsl(var(--card, 234 30% 11%)); border: 1px solid hsl(var(--border, 234 20% 18%)); border-radius: 16px; overflow: hidden; }
        .table-head  { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid hsl(var(--border, 234 20% 18%)); gap: 12px; flex-wrap: wrap; }
        .table-wrap  { overflow-x: auto; }

        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        thead tr { border-bottom: 1px solid hsl(var(--border, 234 20% 18%)); background: rgba(255,255,255,.02); }
        th { padding: 10px 16px; text-align: left; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; color: hsl(var(--muted-fg, 215 20% 65%)); white-space: nowrap; }
        tbody tr { border-bottom: 1px solid hsl(var(--border, 234 20% 18%)/0.5); transition: background .12s; cursor: default; }
        tbody tr:last-child { border-bottom: none; }
        tbody tr:hover { background: rgba(255,255,255,.025); }
        td { padding: 13px 16px; vertical-align: middle; }

        /* Status badge */
        .status-badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 600; white-space: nowrap; }

        /* Search & toolbar */
        .toolbar { display: flex; align-items: center; gap: 10px; flex: 1; }
        .search-wrap { position: relative; }
        .search-wrap svg { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: hsl(var(--muted-fg, 215 20% 65%)); pointer-events: none; }
        .search-input { height: 36px; padding: 0 12px 0 34px; border-radius: 10px; border: 1px solid hsl(var(--border, 234 20% 18%)); background: hsl(var(--bg, 234 25% 8%)); color: hsl(var(--fg, 45 20% 96%)); font-size: 13px; outline: none; width: 220px; transition: border-color .15s; }
        .search-input::placeholder { color: hsl(var(--muted-fg, 215 20% 65%)); }
        .search-input:focus { border-color: #e94560; }

        /* Buttons */
        .btn { display: inline-flex; align-items: center; gap: 6px; padding: 0 14px; height: 36px; border-radius: 10px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all .15s; border: none; white-space: nowrap; }
        .btn-outline { background: transparent; border: 1px solid hsl(var(--border, 234 20% 18%)); color: hsl(var(--muted-fg, 215 20% 65%)); }
        .btn-outline:hover { color: hsl(var(--fg, 45 20% 96%)); border-color: hsl(var(--fg, 45 20% 96%)/0.3); }
        .btn-ghost { background: transparent; color: hsl(var(--muted-fg, 215 20% 65%)); }
        .btn-ghost:hover { background: rgba(255,255,255,.06); color: hsl(var(--fg, 45 20% 96%)); }
        .btn-icon { width: 32px; height: 32px; padding: 0; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; }

        /* Status tabs strip */
        .status-tabs { display: flex; gap: 2px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
        .status-tabs::-webkit-scrollbar { display: none; }
        .status-tab { display: flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 10px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all .15s; white-space: nowrap; border: none; background: transparent; color: hsl(var(--muted-fg, 215 20% 65%)); }
        .status-tab:hover { background: rgba(255,255,255,.06); color: hsl(var(--fg, 45 20% 96%)); }
        .status-tab.active { background: #e94560; color: white; }
        .tab-count { font-size: 10px; padding: 1px 6px; border-radius: 10px; background: rgba(255,255,255,.15); }

        /* Dropdown menu */
        .menu-wrap { position: relative; }
        .dropdown { position: absolute; right: 0; top: calc(100% + 4px); z-index: 50; min-width: 180px; background: hsl(var(--card, 234 30% 11%)); border: 1px solid hsl(var(--border, 234 20% 18%)); border-radius: 12px; padding: 4px; box-shadow: 0 16px 40px rgba(0,0,0,.4); }
        .dropdown-label { padding: 6px 10px 4px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .08em; color: hsl(var(--muted-fg, 215 20% 65%)); }
        .dropdown-item { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 10px; font-size: 12px; border-radius: 8px; cursor: pointer; border: none; background: transparent; color: hsl(var(--fg, 45 20% 96%)); text-align: left; transition: background .1s; }
        .dropdown-item:hover { background: rgba(255,255,255,.07); }
        .dropdown-item.danger { color: #e94560; }
        .dropdown-sep { height: 1px; background: hsl(var(--border, 234 20% 18%)); margin: 4px 0; }

        /* Customer cell */
        .customer-cell { display: flex; align-items: center; gap: 10px; }
        .avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: white; flex-shrink: 0; }
        .customer-name  { font-weight: 500; color: hsl(var(--fg, 45 20% 96%)); font-size: 13px; }
        .customer-email { font-size: 11px; color: hsl(var(--muted-fg, 215 20% 65%)); margin-top: 1px; }

        /* Chart tooltip */
        .chart-tooltip { background: hsl(234 30% 11%); border: 1px solid hsl(234 20% 20%); border-radius: 10px; padding: 10px 14px; font-size: 12px; }
        .tooltip-label { font-weight: 600; color: hsl(45 20% 96%); margin-bottom: 4px; }
        .tooltip-value { color: hsl(215 20% 65%); margin-top: 2px; }

        /* Page title */
        .page-title { font-family: 'Playfair Display', Georgia, serif; font-size: 28px; font-weight: 700; color: hsl(var(--fg, 45 20% 96%)); margin: 0; }
        .page-sub { font-size: 13px; color: hsl(var(--muted-fg, 215 20% 65%)); margin-top: 3px; }
        .page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }

        /* Money text */
        .money { font-weight: 700; font-size: 13px; color: hsl(var(--fg, 45 20% 96%)); font-variant-numeric: tabular-nums; }
        .mono  { font-family: monospace; font-size: 11px; color: hsl(var(--muted-fg, 215 20% 65%)); }
        .muted { color: hsl(var(--muted-fg, 215 20% 65%)); font-size: 12px; }
        .method-badge { font-size: 10px; padding: 2px 7px; border-radius: 6px; background: rgba(255,255,255,.07); color: hsl(var(--muted-fg, 215 20% 65%)); font-weight: 500; }

        /* Empty state */
        .empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 24px; text-align: center; color: hsl(var(--muted-fg, 215 20% 65%)); gap: 8px; }
        .empty-icon { font-size: 40px; margin-bottom: 4px; opacity: .5; }
      `}</style>

      <div className="orders-page">

        {/* ── Page header ── */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Orders</h1>
            <p className="page-sub">
              {orders.length} total orders · Last updated just now
            </p>
          </div>
          <button className="btn btn-outline">
            <Download size={14} /> Export CSV
          </button>
        </div>

        {/* ── KPI Cards ── */}
        <div className="kpi-grid">
          {[
            {
              icon:  <DollarSign size={18} />,
              iconBg: "background:rgba(233,69,96,.15);color:#e94560",
              label: "Total Revenue",
              value: fmt(totalRevenue),
              badge: "+12.5%", up: true,
              sub: "vs last month",
            },
            {
              icon:  <ShoppingBag size={18} />,
              iconBg: "background:rgba(245,166,35,.15);color:#f5a623",
              label: "Total Orders",
              value: String(orders.length),
              badge: "+8.2%", up: true,
              sub: "vs last month",
            },
            {
              icon:  <CheckCircle2 size={18} />,
              iconBg: "background:rgba(15,155,142,.15);color:#0f9b8e",
              label: "Fulfilled",
              value: String(deliveredCount),
              badge: `${Math.round(deliveredCount / orders.length * 100)}%`,
              up: true,
              sub: "of all orders",
            },
            {
              icon:  <Clock size={18} />,
              iconBg: "background:rgba(167,139,250,.15);color:#a78bfa",
              label: "Pending / Processing",
              value: String(pendingCount),
              badge: cancelledCount > 0 ? `${cancelledCount} cancelled` : "0 cancelled",
              up: cancelledCount === 0,
              sub: "need attention",
            },
          ].map((c, i) => (
            <div className="kpi-card" key={i}>
              <div className="kpi-top">
                <div className="kpi-icon" style={{ [c.iconBg.split(";")[0].split(":")[0]]: c.iconBg.split(";")[0].split(":")[1], color: c.iconBg.split(";")[1]?.split(":")[1] }}>
                  {c.icon}
                </div>
                <span className={`kpi-badge ${c.up ? "up" : "down"}`}>
                  {c.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {c.badge}
                </span>
              </div>
              <div>
                <div className="kpi-value">{c.value}</div>
                <div className="kpi-label">{c.label} · {c.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Revenue Area Chart (main) ── */}
        <div className="chart-panel">
          <div className="chart-header">
            <div>
              <div className="chart-title">Revenue & Orders · 2025</div>
              <div className="chart-sub">Monthly breakdown across all order statuses</div>
            </div>
            <div className="chart-tabs">
              {(["revenue", "orders", "avg"] as const).map((v) => (
                <button
                  key={v}
                  className={`chart-tab ${chartView === v ? "active" : ""}`}
                  onClick={() => setChartView(v)}
                >
                  {v === "revenue" ? "Revenue" : v === "orders" ? "Orders" : "Avg. Value"}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={MONTHLY_REVENUE} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="grad-crimson" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#e94560" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#e94560" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="grad-teal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#0f9b8e" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#0f9b8e" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="grad-amber" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#f5a623" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f5a623" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "rgba(255,255,255,.4)" }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "rgba(255,255,255,.4)" }}
                axisLine={false} tickLine={false}
                tickFormatter={chartView === "revenue" || chartView === "avg"
                  ? (v) => `$${(v / 1000).toFixed(0)}k`
                  : undefined}
              />
              <Tooltip content={<ChartTooltip valuePrefix={chartView === "revenue" || chartView === "avg" ? "$" : ""} />} />
              {chartView === "revenue" && (
                <Area
                  type="monotone" dataKey="revenue" name="Revenue"
                  stroke="#e94560" strokeWidth={2.5}
                  fill="url(#grad-crimson)"
                  dot={false} activeDot={{ r: 5, fill: "#e94560", strokeWidth: 0 }}
                />
              )}
              {chartView === "orders" && (
                <Area
                  type="monotone" dataKey="orders" name="Orders"
                  stroke="#0f9b8e" strokeWidth={2.5}
                  fill="url(#grad-teal)"
                  dot={false} activeDot={{ r: 5, fill: "#0f9b8e", strokeWidth: 0 }}
                />
              )}
              {chartView === "avg" && (
                <Area
                  type="monotone" dataKey="avg" name="Avg. Order Value"
                  stroke="#f5a623" strokeWidth={2.5}
                  fill="url(#grad-amber)"
                  dot={false} activeDot={{ r: 5, fill: "#f5a623", strokeWidth: 0 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* ── Bottom charts row ── */}
        <div className="bottom-grid">

          {/* Daily bar chart */}
          <div className="chart-panel">
            <div style={{ marginBottom: 20 }}>
              <div className="chart-title">Orders This Week</div>
              <div className="chart-sub">Daily order volume</div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={DAILY_ORDERS} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "rgba(255,255,255,.4)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,.4)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ fill: "rgba(255,255,255,.04)" }}
                />
                <Bar dataKey="orders" name="Orders" radius={[5, 5, 0, 0]}>
                  {DAILY_ORDERS.map((_, i) => (
                    <Cell
                      key={i}
                      fill={i === 5 ? "#e94560" : "rgba(233,69,96,.35)"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Status pie chart */}
          <div className="chart-panel">
            <div style={{ marginBottom: 20 }}>
              <div className="chart-title">Order Status Split</div>
              <div className="chart-sub">All time distribution</div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={STATUS_DIST}
                  cx="40%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {STATUS_DIST.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(234 30% 11%)",
                    border: "1px solid hsl(234 20% 20%)",
                    borderRadius: 10, fontSize: 12,
                  }}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  iconType="circle"
                  iconSize={7}
                  formatter={(v) => (
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,.6)" }}>{v}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue vs orders line comparison */}
          <div className="chart-panel">
            <div style={{ marginBottom: 20 }}>
              <div className="chart-title">Revenue vs Orders</div>
              <div className="chart-sub">Dual-axis trend · Q3–Q4</div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart
                data={MONTHLY_REVENUE.slice(6)}
                margin={{ top: 0, right: 0, left: -24, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.05)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(255,255,255,.4)" }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="l" tick={{ fontSize: 10, fill: "rgba(255,255,255,.4)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: "rgba(255,255,255,.4)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Line yAxisId="l" type="monotone" dataKey="revenue" name="Revenue" stroke="#e94560" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                <Line yAxisId="r" type="monotone" dataKey="orders"  name="Orders"  stroke="#0f9b8e" strokeWidth={2} dot={false} activeDot={{ r: 4 }} strokeDasharray="5 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Orders Table ── */}
        <div className="table-panel">
          {/* Toolbar */}
          <div className="table-head">
            <div className="toolbar">
              <div className="search-wrap">
                <Search size={14} />
                <input
                  className="search-input"
                  placeholder="Search orders, customers…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="btn btn-outline" style={{ gap: 5 }}>
                <Filter size={13} /> Filters
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="muted">{filtered.length} results</span>
              <button className="btn btn-outline">
                <Download size={13} /> Export
              </button>
            </div>
          </div>

          {/* Status tabs */}
          <div style={{ padding: "12px 20px", borderBottom: "1px solid hsl(234 20% 18%)" }}>
            <div className="status-tabs">
              {STATUS_TABS.map((s) => {
                const count = tabCount(s);
                return (
                  <button
                    key={s}
                    className={`status-tab ${tab === s ? "active" : ""}`}
                    onClick={() => setTab(s)}
                  >
                    {s === "ALL" ? "All Orders" : STATUS_CONFIG[s as OrderStatus].label}
                    <span className="tab-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Items</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="empty">
                        <div className="empty-icon">📋</div>
                        <strong style={{ color: "rgba(255,255,255,.7)" }}>No orders found</strong>
                        <span style={{ fontSize: 12 }}>Try changing your filter or search</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((order) => {
                    const s      = STATUS_CONFIG[order.status];
                    const colors = ["#e94560","#0f9b8e","#f5a623","#a78bfa","#3b82f6"];
                    const color  = colors[order.customer.charCodeAt(0) % colors.length];

                    return (
                      <tr key={order.id}>
                        {/* Order ID */}
                        <td>
                          <span className="mono">{order.id}</span>
                        </td>

                        {/* Customer */}
                        <td>
                          <div className="customer-cell">
                            <div className="avatar" style={{ background: color }}>
                              {order.customer.charAt(0)}
                            </div>
                            <div>
                              <div className="customer-name">{order.customer}</div>
                              <div className="customer-email">{order.email}</div>
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td>
                          <span className={`status-badge ${s.bg} ${s.text}`}>
                            {s.icon} {s.label}
                          </span>
                        </td>

                        {/* Items */}
                        <td className="muted">
                          {order.items} item{order.items !== 1 ? "s" : ""}
                        </td>

                        {/* Payment method */}
                        <td>
                          <span className="method-badge">{order.method}</span>
                        </td>

                        {/* Total */}
                        <td>
                          <span className="money">{fmt(order.total)}</span>
                        </td>

                        {/* Date */}
                        <td className="muted" style={{ whiteSpace: "nowrap" }}>
                          {order.date}
                        </td>

                        {/* Actions menu */}
                        <td style={{ position: "relative" }}>
                          <div className="menu-wrap">
                            <button
                              className="btn btn-ghost btn-icon"
                              onClick={() => setOpenMenu(openMenu === order.id ? null : order.id)}
                            >
                              <MoreHorizontal size={15} />
                            </button>

                            {openMenu === order.id && (
                              <>
                                <div
                                  style={{ position: "fixed", inset: 0, zIndex: 40 }}
                                  onClick={() => setOpenMenu(null)}
                                />
                                <div className="dropdown">
                                  <div className="dropdown-label">Update Status</div>
                                  {(Object.keys(STATUS_CONFIG) as OrderStatus[])
                                    .filter((st) => st !== order.status)
                                    .map((st) => {
                                      const cfg = STATUS_CONFIG[st];
                                      return (
                                        <button
                                          key={st}
                                          className="dropdown-item"
                                          onClick={() => updateStatus(order.id, st)}
                                        >
                                          <span className={cfg.text}>{cfg.icon}</span>
                                          Mark as {cfg.label}
                                        </button>
                                      );
                                    })}
                                  <div className="dropdown-sep" />
                                  <button className="dropdown-item">View Details</button>
                                  <button className="dropdown-item">Email Customer</button>
                                  <button className="dropdown-item danger">Cancel Order</button>
                                </div>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
}