export type TxStatus = "Paid" | "Pending" | "Failed";

export type Transaction = {
  id: string;
  name: string;
  amount: number; // USD
  status: TxStatus;
  date: string; // YYYY-MM-DD
};
