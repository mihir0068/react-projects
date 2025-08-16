import Summary from "../components/Summary";
import Chart from "../components/Chart";
import TransactionList from "../features/transaction/TransactionList";

export default function Home() {
  return (
    <div className="p-6">
      <Summary />
      <Chart />
      <TransactionList />
    </div>
  );
}
