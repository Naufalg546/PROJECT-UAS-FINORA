import { Toaster, toast } from "react-hot-toast";
import {
  CheckCircle2,
  XCircle,
  Info,
  TriangleAlert,
} from "lucide-react";

export function ToastContainer() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3000,
        style: {
          background: "#111118",
          color: "#fff",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "16px",
          padding: "16px",
        },
      }}
    />
  );
}

export const showSuccess = (
  message = "Success!"
) => {
  toast.success(message, {
    icon: (
      <CheckCircle2
        size={20}
        color="#22C55E"
      />
    ),
  });
};

export const showError = (
  message = "Something went wrong!"
) => {
  toast.error(message, {
    icon: (
      <XCircle
        size={20}
        color="#EF4444"
      />
    ),
  });
};

export const showInfo = (
  message = "Information"
) => {
  toast(message, {
    icon: (
      <Info
        size={20}
        color="#3B82F6"
      />
    ),
  });
};

export const showWarning = (
  message = "Warning!"
) => {
  toast(message, {
    icon: (
      <TriangleAlert
        size={20}
        color="#F59E0B"
      />
    ),
  });
};