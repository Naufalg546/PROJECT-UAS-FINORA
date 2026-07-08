export function calculateTotalIncome(transactions = []) {
  return transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);
}

export function calculateTotalExpense(transactions = []) {
  return transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);
}

export function calculateBalance(transactions = []) {
  return (
    calculateTotalIncome(transactions) -
    calculateTotalExpense(transactions)
  );
}

export function calculateSavingRate(transactions = []) {
  const income = calculateTotalIncome(transactions);
  const expense = calculateTotalExpense(transactions);

  if (income === 0) return 0;

  return Number(
    (((income - expense) / income) * 100).toFixed(1)
  );
}

export function calculateExpensePercentage(
  transactions = []
) {
  const income = calculateTotalIncome(transactions);
  const expense = calculateTotalExpense(transactions);

  if (income === 0) return 0;

  return Number(
    ((expense / income) * 100).toFixed(1)
  );
}

export function groupByCategory(transactions = []) {
  const result = {};

  transactions.forEach((item) => {
    if (!result[item.category]) {
      result[item.category] = 0;
    }

    result[item.category] += Number(item.amount);
  });

  return Object.entries(result).map(([name, value]) => ({
    name,
    value,
  }));
}

export function monthlySummary(transactions = []) {
  const summary = {};

  transactions.forEach((item) => {
    const month = new Date(item.date).toLocaleString(
      "en-US",
      {
        month: "short",
      }
    );

    if (!summary[month]) {
      summary[month] = {
        month,
        income: 0,
        expense: 0,
      };
    }

    if (item.type === "income") {
      summary[month].income += Number(item.amount);
    } else {
      summary[month].expense += Number(item.amount);
    }
  });

  return Object.values(summary);
}