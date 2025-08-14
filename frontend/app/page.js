"use client";
import useTransactions from "@/hooks/useTransactions";

export default function HomePage() {
  const { transactions, loading } = useTransactions();

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Transactions</h1>
      {transactions.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        <ul>
          {transactions.map((t) => (
            <li key={t._id}>
              <strong>{t.title}</strong> - ${t.amount} ({t.type}) on{" "}
              {new Date(t.date).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
