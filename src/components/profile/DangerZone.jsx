// src/components/profile/DangerZone.jsx
import { useState } from "react";
import { Trash2 } from "lucide-react";

export default function DangerZone({ clearTransactions }) {
  const [confirm, setConfirm] = useState(false);

  const handleClear = () => {
    clearTransactions?.();
    setConfirm(false);
  };

  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-4">
      <h4 className="font-semibold text-red-400">Danger Zone</h4>
      <p className="mt-1 text-sm text-gray-400">
        Menghapus semua transaksi tidak bisa dibatalkan.
      </p>

      {!confirm ? (
        <button
          onClick={() => setConfirm(true)}
          className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/40 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
        >
          <Trash2 size={16} />
          Hapus Semua Transaksi
        </button>
      ) : (
        <div className="mt-4 flex gap-2">
          <button
            onClick={handleClear}
            className="flex-1 rounded-xl bg-red-500 py-2 text-sm font-semibold hover:bg-red-600"
          >
            Ya, Hapus Semua
          </button>
          <button
            onClick={() => setConfirm(false)}
            className="flex-1 rounded-xl border border-white/10 py-2 text-sm hover:bg-white/5"
          >
            Batal
          </button>
        </div>
      )}
    </div>
  );
}