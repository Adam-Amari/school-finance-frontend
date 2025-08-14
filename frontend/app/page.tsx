"use client";

import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/api";

export default function Page() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const data = await getTransactions();
        setTransactions(data);
      } catch (err: any) {
        setError(err.message || "Failed to load transactions");
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, []);

  if (loading) {
    return <p>Loading transactions...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Transactions</h1>
      {transactions.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        <ul className="space-y-2">
          {transactions.map((t) => (
            <li
              key={t._id}
              className="border p-2 rounded shadow-sm flex justify-between"
            >
              <span>{t.title}</span>
              <span className="font-semibold">${t.amount}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
