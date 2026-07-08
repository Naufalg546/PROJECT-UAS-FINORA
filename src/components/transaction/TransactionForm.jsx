// src/components/transaction/TransactionForm.jsx
import { useEffect, useState } from "react";

const initialState = { type: "income", amount: "", category: "", date: "", note: "" };

const bulanList = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember",
];

const pad = (n) => String(n).padStart(2, "0");

export default function TransactionForm({ onClose, onSubmit, editData }) {
  const [form, setForm] = useState(initialState);
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    if (editData) {
      setForm(editData);
      if (editData.date) {
        const [y, m, d] = editData.date.split("-");
        setYear(y); setMonth(String(Number(m))); setDay(String(Number(d)));
      }
    } else {
      setForm(initialState);
      setDay(""); setMonth(""); setYear("");
    }
  }, [editData]);

  useEffect(() => {
    if (day && month && year) {
      setForm((prev) => ({ ...prev, date: `${year}-${pad(month)}-${pad(day)}` }));
    }
  }, [day, month, year]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.category || !form.amount || !form.date) return;

    onSubmit({
      ...form,
      id: editData ? editData.id : Date.now(),
      amount: Number(form.amount),
      note: form.category,
    });

    setForm(initialState);
    setDay(""); setMonth(""); setYear("");
    onClose();
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => currentYear - 4 + i);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-gray-400">Jenis Transaksi</label>
        <select name="type" value={form.type} onChange={handleChange}
          className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none">
          <option value="income" className="bg-[#111118]">Penghasilan</option>
          <option value="expense" className="bg-[#111118]">Pengeluaran</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm text-gray-400">Judul Transaksi</label>
        <input name="category" value={form.category} onChange={handleChange}
          placeholder="Contoh : Gaji Bulanan"
          className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none" />
      </div>

      <div>
        <label className="mb-2 block text-sm text-gray-400">Tanggal</label>
        <div className="grid grid-cols-3 gap-3">
          <select value={day} onChange={(e) => setDay(e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 outline-none">
            <option value="" className="bg-[#111118]">Tgl</option>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d} className="bg-[#111118]">{d}</option>
            ))}
          </select>

          <select value={month} onChange={(e) => setMonth(e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 outline-none">
            <option value="" className="bg-[#111118]">Bulan</option>
            {bulanList.map((b, i) => (
              <option key={b} value={i + 1} className="bg-[#111118]">{b}</option>
            ))}
          </select>

          <select value={year} onChange={(e) => setYear(e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 outline-none">
            <option value="" className="bg-[#111118]">Tahun</option>
            {years.map((y) => (
              <option key={y} value={y} className="bg-[#111118]">{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm text-gray-400">Nominal</label>
        <div className="flex items-center rounded-2xl border border-white/10 bg-white/5 pl-4">
          <span className="text-gray-400">Rp</span>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0"
            min="0"
            className="w-full bg-transparent p-4 outline-none"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose}
          className="flex-1 rounded-2xl border border-white/10 py-4 font-semibold hover:bg-white/5">
          Batal
        </button>
        <button type="submit"
          className="flex-1 rounded-2xl bg-violet-600 py-4 font-semibold hover:bg-violet-500">
          {editData ? "Update" : "Simpan"}
        </button>
      </div>
    </form>
  );
}