function HistoryCard() {
  function handleDelete() {
    console.log("delete");
  }

  function handleEdit() {
    console.log("edit");
  }
  return (
    <div className="rounded-md px-4 py-8 bg-gray-100 shadow-md w-80 hover:shadow-xl transition-shadow duration-300 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Investing</h3>
        <div className=" space-x-4">
          <button onClick={handleDelete}>delete</button>
          <button onClick={handleEdit}>Edit</button>
        </div>
      </div>

      <ul className="list-disc">
        <li>
          <span>descirption icon</span>Transaction: Salary
        </li>
        <li>
          <span>money icon</span>Payment Type: card
        </li>
        <li>
          <span>amount icon</span>Amount: 100
        </li>
        <li>
          <span>Location icon</span>Location: online
        </li>
      </ul>

      <div className="flex justify-between">
        <p>Date: 2021-01-01</p>

        <p>
          <img
            src="https://www.google.com/favicon.ico"
            alt="User"
            className="w-4 h-4"
          />
        </p>
      </div>
    </div>
  );
}

export default HistoryCard;
