import { motion } from "framer-motion";

const bulanList = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember",
];

function isThisMonth(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

function Column({ title, items, type, darkMode, border, cardBg, textMuted }) {
  const color = type === "expense" ? "red" : "green";

  return (
    <div className="flex-1">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold">{title}</h3>
        <span className={`rounded-xl bg-${color}-500/10 px-3 py-1 text-xs text-${color}-400`}>
          {items.length} Transaksi
        </span>
      </div>

      {items.length === 0 ? (
        <div className={`rounded-2xl border border-dashed ${border} py-10 text-center text-sm ${textMuted}`}>
          Belum ada transaksi.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.01 }}
              className={`flex items-center justify-between rounded-2xl border ${border} ${cardBg} p-4 transition`}
            >
              <div>
                <h4 className="font-semibold">{item.category}</h4>
                <span className={`text-xs ${textMuted}`}>{item.date}</span>
              </div>
              <span className={`font-bold text-${color}-400`}>
                {type === "expense" ? "-" : "+"} Rp{" "}
                {Number(item.amount).toLocaleString("id-ID")}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MonthlyExpense({ transactions = [], darkMode }) {
  const now = new Date();
  const bulanIni = bulanList[now.getMonth()];

  const border = darkMode ? "border-white/10" : "border-gray-200";
  const cardBg = darkMode ? "bg-[#111118]" : "bg-white";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-500";

  const monthlyTransactions = transactions.filter((t) => isThisMonth(t.date));
  const expenses = monthlyTransactions.filter((t) => t.type === "expense");
  const incomes = monthlyTransactions.filter((t) => t.type === "income");

  return (
    <section
      className={`rounded-3xl border ${border} ${
        darkMode ? "bg-white/5" : "bg-gray-50"
      } p-6`}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Transaksi Bulan Ini</h2>
        <p className={`mt-1 ${textMuted}`}>{bulanIni} {now.getFullYear()}</p>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        <Column
          title="Pengeluaran Bulan Ini"
          items={expenses}
          type="expense"
          darkMode={darkMode}
          border={border}
          cardBg={cardBg}
          textMuted={textMuted}
        />
        <div className={`hidden w-px md:block ${darkMode ? "bg-white/10" : "bg-gray-200"}`} />
        <Column
          title="Penghasilan Bulan Ini"
          items={incomes}
          type="income"
          darkMode={darkMode}
          border={border}
          cardBg={cardBg}
          textMuted={textMuted}
        />
      </div>
    </section>
  );
}