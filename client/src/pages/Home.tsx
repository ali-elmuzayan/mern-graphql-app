import HistoryCard from "../components/HistoryCard";

function Home() {
  return (
    <div className="mx-auto max-w-2xl">
      <HistoryContainer />
    </div>
  );
}

function HistoryContainer() {
  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-2xl font-bold">History</h2>
      <div className="flex space-x-4 justify-between flex-wrap gap-6">
        <HistoryCard />
        <HistoryCard />
        <HistoryCard />
        <HistoryCard />
      </div>
    </div>
  );
}

export default Home;
