import type { TxStatus } from "../types";

type Props = {
  search: string;
  onSearch: (v: string) => void;
  status: TxStatus | "All";
  onStatus: (v: TxStatus | "All") => void;
};

export default function Filters({ search, onSearch, status, onStatus }: Props) {
  return (
    <div className="filters">
      <input
        className="input"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search transactions (id or type)…"
      />
      <select
        className="select"
        value={status}
        onChange={(e) => onStatus(e.target.value as TxStatus | "All")}
      >
        <option value="All">All statuses</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
        <option value="Failed">Failed</option>
      </select>
    </div>
  );
}
