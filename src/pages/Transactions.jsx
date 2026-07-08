import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import TransactionModal from "../components/transaction/TransactionModal";
import {
  Pencil,
  Trash2,
  ArrowDownCircle,
  ArrowUpCircle,
} from "lucide-react";

export default function Transactions({
  transactions = [],
  addTransaction,
  updateTransaction,
  deleteTransaction,
  darkMode,
  setDarkMode,
  clearTransactions,
  notifications,
  unreadCount,
  markAllNotificationsRead,
}) {
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleSubmit = (data) => {
    if (editData) {
      updateTransaction(editData.id, data);
    } else {
      addTransaction(data);
    }
    setEditData(null);
    setOpen(false);
  };

  const bgPage = darkMode ? "bg-[#09090B] text-white" : "bg-gray-50 text-gray-900";
  const border = darkMode ? "border-white/10" : "border-gray-200";
  const cardBg = darkMode ? "bg-white/5" : "bg-white shadow-sm";
  const rowBg = darkMode ? "bg-[#111118] hover:bg-[#18181f]" : "bg-white hover:bg-gray-50";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-500";
  const textFaint = darkMode ? "text-gray-500" : "text-gray-400";

  return (
    <div className={`min-h-screen ${bgPage}`}>
      <main className="mx-auto min-h-screen max-w-7xl space-y-8 p-8">
        <Navbar
          onAdd={() => {
            setEditData(null);
            setOpen(true);
          }}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          clearTransactions={clearTransactions}
          notifications={notifications}
          unreadCount={unreadCount}
          markAllNotificationsRead={markAllNotificationsRead}
        />

        <TransactionModal
          open={open}
          onClose={() => {
            setEditData(null);
            setOpen(false);
          }}
          onSubmit={handleSubmit}
          editData={editData}
        />

        <div>
          <h1 className="text-4xl font-bold">Semua Transaksi</h1>
          <p className={`mt-2 ${textMuted}`}>
            Kelola seluruh transaksi pemasukan dan pengeluaran.
          </p>
        </div>

        <div className={`rounded-3xl border ${border} ${cardBg} p-6`}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Riwayat Transaksi</h2>
              <p className={`mt-1 text-sm ${textMuted}`}>
                Total {transactions.length} transaksi
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-3">
              <thead>
                <tr>
                  <th className={`pb-4 text-left ${textMuted}`}>Tipe</th>
                  <th className={`pb-4 text-left ${textMuted}`}>Judul</th>
                  <th className={`pb-4 text-left ${textMuted}`}>Nominal</th>
                  <th className={`pb-4 text-left ${textMuted}`}>Tanggal</th>
                  <th className={`pb-4 text-center ${textMuted}`}>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className={`py-16 text-center ${textFaint}`}>
                      Belum ada transaksi.
                    </td>
                  </tr>
                ) : (
                  transactions.map((item) => (
                    <tr key={item.id} className={`rounded-2xl transition ${rowBg}`}>
                      <td className="rounded-l-2xl p-5">
                        {item.type === "income" ? (
                          <ArrowDownCircle className="text-green-400" />
                        ) : (
                          <ArrowUpCircle className="text-red-400" />
                        )}
                      </td>

                      <td className="p-5">
                        <h3 className="font-semibold">{item.category}</h3>
                        <p className={`mt-1 text-xs ${textFaint}`}>{item.note}</p>
                      </td>

                      <td
                        className={`p-5 font-bold ${
                          item.type === "income" ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"} Rp{" "}
                        {Number(item.amount).toLocaleString("id-ID")}
                      </td>

                      <td className="p-5">{item.date}</td>

                      <td className="rounded-r-2xl p-5">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => {
                              setEditData(item);
                              setOpen(true);
                            }}
                            className="rounded-xl bg-blue-500/20 p-3 text-blue-400 transition hover:bg-blue-500 hover:text-white"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            onClick={() => deleteTransaction(item.id)}
                            className="rounded-xl bg-red-500/20 p-3 text-red-400 transition hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Footer darkMode={darkMode} />
      </main>
    </div>
  );
}