import { useMemo, useState } from "react";
import StatCard from "./components/StatCard";
import Filters from "./components/Filters";
import TransactionTable from "./components/TransactionTable";
import data from "./data/transactions.json";
import type { Transaction, TxStatus } from "./types";
import "./index.css";

function formatUSD(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function App() {
  const transactions = data as Transaction[];

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TxStatus | "All">("All");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return transactions
      .filter((t) => (status === "All" ? true : t.status === status))
      .filter((t) => {
        if (!s) return true;
        return t.id.toLowerCase().includes(s) || t.name.toLowerCase().includes(s);
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [transactions, search, status]);

  const paidCount = useMemo(
    () => transactions.filter((t) => t.status === "Paid").length,
    [transactions]
  );

  const monthlyRevenue = useMemo(() => {
    return transactions.filter((t) => t.status === "Paid").reduce((acc, t) => acc + t.amount, 0);
  }, [transactions]);

  const activeSubs = useMemo(() => {
    return transactions.filter((t) => t.name === "Subscription" && t.status === "Paid").length;
  }, [transactions]);

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Subscriptions & transactions overview (demo)</p>
        </div>
        <div className="pill">React + TypeScript</div>
      </header>

      <section className="grid">
        <StatCard label="Active Subscriptions" value={`${activeSubs}`} subtext="Paid subscriptions (demo)" />
        <StatCard label="Monthly Revenue" value={formatUSD(monthlyRevenue)} subtext="Sum of paid transactions" />
        <StatCard label="Successful Payments" value={`${paidCount}`} subtext="Paid transactions count" />
      </section>

      <section className="panel">
        <div className="panelHeader">
          <h2>Recent Transactions</h2>
          <span className="muted">{filtered.length} shown</span>
        </div>

        <Filters search={search} onSearch={setSearch} status={status} onStatus={setStatus} />
        <TransactionTable rows={filtered} />
      </section>

      <footer className="footer muted">
        Tip: Add a live API later (mock JSON is fine for first version).
      </footer>
    </div>
  );
}
