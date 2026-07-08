export const TRANSACTION_TYPES = [
  {
    label: "Income",
    value: "income",
  },
  {
    label: "Expense",
    value: "expense",
  },
];

export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Travel",
  "Gift",
  "Other",
];

export const COLORS = [
  "#8B5CF6",
  "#6366F1",
  "#3B82F6",
  "#06B6D4",
  "#14B8A6",
  "#22C55E",
  "#F59E0B",
  "#F97316",
  "#EF4444",
  "#EC4899",
];

export const STORAGE_KEY =
  "finora-transactions";

export const DEFAULT_TRANSACTION = {
  id: null,
  type: "income",
  amount: "",
  category: "",
  date: "",
  note: "",
};

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];