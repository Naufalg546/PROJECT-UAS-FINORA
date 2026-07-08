export function formatCurrency(amount = 0) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export function formatNumber(number = 0) {
  return new Intl.NumberFormat("id-ID").format(
    Number(number)
  );
}