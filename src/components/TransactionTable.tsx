import type { Transaction } from "../types";

function formatUSD(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function TransactionTable({ rows }: { rows: Transaction[] }) {
  return (
    <div className="tableWrap">
      <table className="table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty">
                No results. Try clearing filters.
              </td>
            </tr>
          ) : (
            rows.map((t) => (
              <tr key={t.id}>
                <td className="mono">{t.id}</td>
                <td>{t.name}</td>
                <td>{formatUSD(t.amount)}</td>
                <td>
                  <span className={`badge badge-${t.status.toLowerCase()}`}>{t.status}</span>
                </td>
                <td className="mono">{t.date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
