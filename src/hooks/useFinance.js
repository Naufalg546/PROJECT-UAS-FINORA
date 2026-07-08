import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "finora-transactions";
const NOTIF_KEY = "finora-notifications";

export default function useFinance() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(NOTIF_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("finora-theme") === "light" ? false : true;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("finora-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addTransaction = (transaction) => {
    const newItem = { id: Date.now(), ...transaction };
    setTransactions((prev) => [newItem, ...prev]);

    const isIncome = transaction.type === "income";
    const amountText = Number(transaction.amount).toLocaleString("id-ID");

    setNotifications((prev) => [
      {
        id: Date.now() + 1,
        message: isIncome
          ? `Penghasilan bertambah sebesar: Rp ${amountText}`
          : `Pengeluaran bertambah sebesar: Rp ${amountText}`,
        read: false,
        date: new Date().toISOString(),
      },
      ...prev,
    ].slice(0, 20)); // simpan max 20 notif terbaru
  };

  const updateTransaction = (id, data) => {
    setTransactions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const clearTransactions = () => setTransactions([]);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotifications = () => setNotifications([]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const finance = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + Number(item.amount), 0);

    const expense = transactions
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + Number(item.amount), 0);

    const balance = income - expense;

    return { income, expense, saving: balance, balance };
  }, [transactions]);

  return {
    transactions,
    finance,
    darkMode,
    setDarkMode,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearTransactions,
    notifications,
    unreadCount,
    markAllNotificationsRead,
    clearNotifications,
  };
}