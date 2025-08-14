export async function getTransactions() {
  const res = await fetch("http://localhost:5000/api/transactions");
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
}

export async function createTransaction(data: { title: string; amount: number; }) {
  const res = await fetch("http://localhost:5000/api/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Failed to create transaction");
  return res.json();
}
