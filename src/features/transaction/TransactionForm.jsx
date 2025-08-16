import { useDispatch } from "react-redux";
import { addTransaction } from "./transactionSlice";
import { useState } from "react";

export default function TransactionForm() {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;
    dispatch(addTransaction(text, amount, type));
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>
      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button type="submit" className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">
        Add
      </button>
    </form>
  );
}
