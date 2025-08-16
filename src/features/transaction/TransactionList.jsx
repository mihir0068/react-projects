import { useSelector, useDispatch } from "react-redux";
import { deleteTransaction } from "./transactionSlice";

export default function TransactionList() {
  const transactions = useSelector((state) => state.transactions.items);
  const dispatch = useDispatch();

  return (
    <div className="max-w-md mx-auto mt-6">
      <h2 className="text-lg font-semibold mb-2">History</h2>
      <ul className="divide-y">
        {transactions.map((t) => (
          <li key={t.id} className="flex justify-between items-center p-2">
            <span>{t.text} ({t.date})</span>
            <span className={t.type === "income" ? "text-green-600" : "text-red-600"}>
              ₹{t.amount}
            </span>
            <button
              onClick={() => dispatch(deleteTransaction(t.id))}
              className="text-sm text-gray-500 hover:text-red-600"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
