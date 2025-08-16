import { useSelector } from "react-redux";

export default function Summary() {
  const transactions = useSelector((state) => state.transactions.items);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 my-6 text-center">
      <div className="bg-green-100 p-4 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Income</h2>
        <p className="text-green-600 font-bold">₹{income}</p>
      </div>
      <div className="bg-red-100 p-4 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Expense</h2>
        <p className="text-red-600 font-bold">₹{expense}</p>
      </div>
      <div className="bg-blue-100 p-4 rounded-lg shadow">
        <h2 className="text-lg font-semibold">Balance</h2>
        <p className="text-blue-600 font-bold">₹{balance}</p>
      </div>
    </div>
  );
}
