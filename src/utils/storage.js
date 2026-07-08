import { STORAGE_KEY } from "./constants";

export function getTransactions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load transactions:", error);
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  } catch (error) {
    console.error("Failed to save transactions:", error);
  }
}

export function addTransaction(transaction) {
  const transactions = getTransactions();

  transactions.unshift(transaction);

  saveTransactions(transactions);
}

export function updateTransaction(updatedTransaction) {
  const transactions = getTransactions();

  const updated = transactions.map((item) =>
    item.id === updatedTransaction.id
      ? updatedTransaction
      : item
  );

  saveTransactions(updated);
}

export function deleteTransaction(id) {
  const transactions = getTransactions();

  const filtered = transactions.filter(
    (item) => item.id !== id
  );

  saveTransactions(filtered);
}

export function clearTransactions() {
  localStorage.removeItem(STORAGE_KEY);
}