// src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

import useFinance from "./hooks/useFinance";

export default function App() {

  const {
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

  } = useFinance();

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={

            <Dashboard
              transactions={transactions}
              finance={finance}
              addTransaction={addTransaction}

              darkMode={darkMode}
              setDarkMode={setDarkMode}

              clearTransactions={clearTransactions}

              notifications={notifications}
              unreadCount={unreadCount}
              markAllNotificationsRead={markAllNotificationsRead}
            />

          }
        />

        <Route
          path="/transactions"
          element={

            <Transactions
              transactions={transactions}
              finance={finance}

              addTransaction={addTransaction}
              updateTransaction={updateTransaction}
              deleteTransaction={deleteTransaction}

              darkMode={darkMode}
              setDarkMode={setDarkMode}

              clearTransactions={clearTransactions}

              notifications={notifications}
              unreadCount={unreadCount}
              markAllNotificationsRead={markAllNotificationsRead}
            />

          }
        />

      </Routes>

    </BrowserRouter>

  );

}