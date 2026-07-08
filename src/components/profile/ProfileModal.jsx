// src/components/profile/ProfileModal.jsx
import { AnimatePresence, motion } from "framer-motion";
import { X, User, Settings as SettingsIcon, Moon, Sun } from "lucide-react";
import DangerZone from "./DangerZone";

export default function ProfileModal({
  view,
  onClose,
  darkMode,
  setDarkMode,
  clearTransactions,
}) {
  const open = view === "profile" || view === "settings";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#111118] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                {view === "profile" ? <User size={20} /> : <SettingsIcon size={20} />}
                <h2 className="text-xl font-bold">
                  {view === "profile" ? "My Profile" : "Settings"}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {view === "profile" ? (
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-600">
                    <User size={28} />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">CEO Finora</p>
                    <p className="text-sm text-gray-400">User</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                      <span>Mode {darkMode ? "Gelap" : "Terang"}</span>
                    </div>

                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`h-7 w-12 rounded-full transition ${
                        darkMode ? "bg-violet-600" : "bg-white/20"
                      }`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white transition ${
                          darkMode ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  <DangerZone clearTransactions={clearTransactions} />
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}