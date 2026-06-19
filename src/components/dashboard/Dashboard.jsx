const Dashboard = () => {
  return (
    <div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Attendance Today
          </h3>

          <h2 className="text-4xl font-bold mt-3">
            32
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Today's Expense
          </h3>

          <h2 className="text-4xl font-bold mt-3">
            ₹45,000
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Active Vehicles
          </h3>

          <h2 className="text-4xl font-bold mt-3">
            3
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-gray-500">
            Pending Quotes
          </h3>

          <h2 className="text-4xl font-bold mt-3">
            12
          </h2>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;