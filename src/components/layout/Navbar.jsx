import { useState } from "react";
import {
  Bell, Plus, User, ChevronDown, Settings, Moon, Sun, Wallet,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProfileModal from "../profile/ProfileModal";

export default function Navbar({
  onAdd,
  darkMode,
  setDarkMode,
  clearTransactions,
  notifications = [],
  unreadCount = 0,
  markAllNotificationsRead,
}) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [profileView, setProfileView] = useState(null); // "profile" | "settings" | null

  const cardBg = darkMode ? "bg-[#111118]" : "bg-white";
  const border = darkMode ? "border-white/10" : "border-gray-200";
  const subtleBg = darkMode ? "bg-white/5" : "bg-gray-100";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-500";

  const toggleNotif = () => {
    const next = !showNotif;
    setShowNotif(next);
    if (next && unreadCount > 0) {
      markAllNotificationsRead?.();
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        className={`sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 rounded-3xl border ${border} ${
          darkMode ? "bg-[#111118]/80" : "bg-white/80"
        } px-8 py-5 backdrop-blur-xl`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white">
            <Wallet size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-bold">FINORA</h2>
            <p className={`mt-1 text-sm ${textMuted}`}>
              Kelola keuanganmu dengan lebih mudah.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdd}
            className="flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-white hover:bg-violet-500"
          >
            <Plus size={18} />
            <span>Tambah</span>
          </motion.button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            title="Ganti tema"
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${border} ${subtleBg} hover:bg-violet-600 hover:text-white`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="relative">
            <button
              onClick={toggleNotif}
              className={`relative flex h-11 w-11 items-center justify-center rounded-2xl border ${border} ${subtleBg} hover:bg-violet-600 hover:text-white`}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
              )}
            </button>

            <AnimatePresence>
              {showNotif && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute right-0 mt-3 max-h-96 w-80 overflow-y-auto rounded-2xl border ${border} ${cardBg} p-5`}
                >
                  <h3 className="font-bold">Notifikasi</h3>

                  {notifications.length === 0 ? (
                    <p className={`mt-4 text-sm ${textMuted}`}>
                      Belum ada notifikasi.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`rounded-xl border ${border} ${subtleBg} p-3 text-sm`}
                        >
                          <p>{n.message}</p>
                          <p className={`mt-1 text-xs ${textMuted}`}>
                            {new Date(n.date).toLocaleString("id-ID")}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className={`flex items-center gap-3 rounded-2xl border ${border} ${subtleBg} px-3 py-2`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white">
                <User size={18} />
              </div>
              <div className="hidden text-left md:block">
                <p className="font-semibold">CEO Finora</p>
                <p className={`text-xs ${textMuted}`}>User</p>
              </div>
              <ChevronDown size={16} />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute right-0 mt-3 w-64 rounded-2xl border ${border} ${cardBg} p-3 shadow-2xl`}
                >
                  <button
                    onClick={() => {
                      setProfileView("profile");
                      setShowProfile(false);
                    }}
                    className={`mb-2 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      darkMode ? "hover:bg-white/5" : "hover:bg-gray-100"
                    }`}
                  >
                    <User size={18} />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      setProfileView("settings");
                      setShowProfile(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      darkMode ? "hover:bg-white/5" : "hover:bg-gray-100"
                    }`}
                  >
                    <Settings size={18} />
                    <span>Settings</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      <ProfileModal
        view={profileView}
        onClose={() => setProfileView(null)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        clearTransactions={clearTransactions}
      />
    </>
  );
}