import {
  useState,
  useEffect,
} from "react";

const Salary = () => {

  const [
    workers,
    setWorkers,
  ] = useState([]);

  const [
    attendance,
    setAttendance,
  ] = useState({});

  const today = new Date();

const startOfWeek =
  new Date(today);

startOfWeek.setDate(
  today.getDate() -
    today.getDay() + 1
);

const endOfWeek =
  new Date();



const [
  weekStart,
  setWeekStart,
] = useState(
  startOfWeek
    .toISOString()
    .split("T")[0]
);

const [
  weekEnd,
  setWeekEnd,
] = useState(
  endOfWeek
    .toISOString()
    .split("T")[0]
);

  const [
    teamFilter,
    setTeamFilter,
  ] = useState("All Teams");

  const [
    salaryData,
    setSalaryData,
  ] = useState([]);

  useEffect(() => {

    const savedWorkers =
      localStorage.getItem(
        "workers"
      );

    const savedAttendance =
      localStorage.getItem(
        "attendance"
      );

    if (
      savedWorkers
    ) {

      setWorkers(
        JSON.parse(
          savedWorkers
        )
      );

    }

    if (
      savedAttendance
    ) {

      setAttendance(
        JSON.parse(
          savedAttendance
        )
      );

    }

  }, []);

  useEffect(() => {

  if (
    workers.length > 0
  ) {

    handleGenerateSalary();

  }

}, [
  workers,
  attendance,
  weekStart,
  weekEnd,
  teamFilter,
]);

  const handleGenerateSalary =
  () => {

    const results = [];

    workers.forEach(
      (worker) => {
        if (
  worker.wageType !== "Daily"
) {
  return;
}

if (
  teamFilter !== "All Teams" &&
  worker.team !== teamFilter
) {
  return;
}

        let totalUnits = 0;

        Object.keys(
          attendance
        ).forEach(
          (date) => {

            if (
              date >=
                weekStart &&
              date <=
                weekEnd
            ) {

              const record =
                attendance[
                  date
                ]?.[
                  worker.id
                ];

              if (
                record
              ) {

                totalUnits +=
                  Number(
                    record.units || 0
                  );

              }

            }

          }
        );

        let salary = 0;

        if (
          worker.wageType ===
          "Daily"
        ) {

          salary =
            totalUnits *
            Number(
              worker.wageAmount
            );

        } else {

          salary =
            Number(
              worker.wageAmount
            ) / 4;

        }

        results.push({

          ...worker,

          totalUnits,

          salary,

        });

      }
    );

    setSalaryData(
      results
    );

    console.log(
  JSON.stringify(
    results,
    null,
    2
  )
);


  };

  const totalLabourCost =
  salaryData
    .filter(
      (w) =>
        w.wageType ===
        "Daily"
    )
    .reduce(
      (
        total,
        worker
      ) =>
        total +
        worker.salary,
      0
    );

const totalStaffSalary =
  salaryData
    .filter(
      (w) =>
        w.wageType ===
        "Monthly"
    )
    .reduce(
      (
        total,
        worker
      ) =>
        total +
        worker.salary,
      0
    );

const grandTotal =
  totalLabourCost;

  const totalUnits =
  salaryData.reduce(
    (total, worker) =>
      total +
      (worker.totalUnits || 0),
    0
  );

  const projectSummary = {};

Object.values(attendance).forEach(
  (dayAttendance) => {

    Object.entries(dayAttendance).forEach(
      ([workerId, record]) => {

        if (
          !record.project ||
          !record.units
        ) {
          return;
        }

        const worker =
          workers.find(
            (w) =>
              String(w.id) ===
              String(workerId)
          );

        if (
          !worker ||
          worker.wageType !== "Daily"
        ) {
          return;
        }

        const cost =
          Number(record.units) *
          Number(worker.wageAmount);

        if (
          !projectSummary[
            record.project
          ]
        ) {

          projectSummary[
            record.project
          ] = 0;

        }

        projectSummary[
          record.project
        ] += cost;

      }
    );

  }
);

const teamSummary = {};

salaryData.forEach((worker) => {

  if (!teamSummary[worker.team]) {
    teamSummary[worker.team] = 0;
  }

  teamSummary[worker.team] += worker.salary;

});

  return (

    <div className="space-y-6">

      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[34px] p-6 shadow-xl">

        <h1 className="text-2xl font-bold text-white">

          Weekly Labour Payroll

        </h1>

        <p className="text-slate-300 mt-1">

          Generate Salary From Attendance

        </p>

      </div>

      {/* Filters */}
      <div className="bg-white rounded-[30px] border border-gray-100 shadow-sm p-5">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <input
            type="date"
            value={
              weekStart
            }
            onChange={(e) =>
              setWeekStart(
                e.target.value
              )
            }
            className="border rounded-2xl px-4 py-3 bg-gray-50"
          />

          <input
            type="date"
            value={
              weekEnd
            }
            onChange={(e) =>
              setWeekEnd(
                e.target.value
              )
            }
            className="border rounded-2xl px-4 py-3 bg-gray-50"
          />

          <select
            value={
              teamFilter
            }
            onChange={(e) =>
              setTeamFilter(
                e.target.value
              )
            }
            className="border rounded-2xl px-4 py-3 bg-gray-50"
          >

            <option>
              All Teams
            </option>

            <option>
              Staff
            </option>

            <option>
              Construction
            </option>

            <option>
              Fabrication
            </option>

            <option>
              Shuttering
            </option>

            <option>
              Hollow Blocks
            </option>

          </select>

         <button
  onClick={
    handleGenerateSalary
  }
  className="bg-slate-900 text-white rounded-2xl font-semibold"
>

  Generate Salary

</button>

        </div>

      </div>

      {/* Dashboard */}
     {/* Dashboard */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

  <div className="bg-green-50 border border-green-100 rounded-[28px] p-5">

    <p className="text-sm text-gray-500">
      Labour Cost
    </p>

    <h2 className="text-3xl font-bold text-green-600 mt-2">
      ₹{totalLabourCost.toLocaleString()}
    </h2>

  </div>

  <div className="bg-blue-50 border border-blue-100 rounded-[28px] p-5">

    

  <p className="text-sm text-gray-500">
    Total Units
  </p>

  <h2 className="text-3xl font-bold text-blue-600 mt-2">
    {totalUnits}
  </h2>



  </div>

  <div className="bg-purple-50 border border-purple-100 rounded-[28px] p-5">

    <p className="text-sm text-gray-500">
      Workers
    </p>

    <h2 className="text-3xl font-bold text-purple-600 mt-2">
      {salaryData.length}
    </h2>

  </div>

  <div className="bg-orange-50 border border-orange-100 rounded-[28px] p-5">

    <p className="text-sm text-gray-500">
      Grand Total
    </p>

    <h2 className="text-3xl font-bold text-orange-600 mt-2">
      ₹{grandTotal.toLocaleString()}
    </h2>

  </div>

</div>

<div className="grid lg:grid-cols-2 gap-4">
{/* Team-wise Salary Summary */}
<div className="bg-white rounded-[30px] border border-gray-100 shadow-sm p-5">

  <h2 className="text-lg font-bold text-gray-800 mb-4">

    Team-wise Salary Summary

  </h2>

  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">

    {Object.entries(teamSummary).map(
      ([team, amount]) => (

        <div
          key={team}
          className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-[24px] p-4"
        >

          <p className="text-sm text-gray-500">
            {team}
          </p>

          <h3 className="text-2xl font-bold text-orange-600 mt-2">
            ₹{amount.toLocaleString()}
          </h3>

        </div>

      )
    )}

  </div>

</div>

{/* Project-wise Labour Cost */}
<div className="bg-white rounded-[30px] border border-gray-100 shadow-sm p-5">

  <h2 className="text-lg font-bold text-gray-800 mb-4">
    Project-wise Labour Cost
  </h2>

  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">

    {Object.entries(projectSummary).map(
      ([project, amount]) => (

        <div
          key={project}
          className="bg-gradient-to-br from-green-50 to-white border border-green-100 rounded-[24px] p-4"
        >

          <p className="text-sm text-gray-500">
            {project}
          </p>

          <h3 className="text-2xl font-bold text-green-600 mt-2">
            ₹{amount.toLocaleString()}
          </h3>

        </div>

      )
    )}

  </div>

</div>
</div>

     
     {/* Salary Table */}
<div className="bg-white rounded-[30px] border border-gray-100 shadow-sm overflow-hidden">

  {/* Desktop Header */}
  <div className="hidden md:grid md:grid-cols-5 bg-slate-900 text-white px-5 py-4 font-semibold">

    <div>Worker</div>

    <div>Team</div>

    <div>Units</div>

    <div>Daily Wage</div>

    <div>Weekly Salary</div>

  </div>

  {salaryData.map((worker) => (

    <div
      key={worker.id}
      className="border-b border-gray-100"
    >

      {/* Mobile Card */}
      <div className="md:hidden p-4">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-semibold text-gray-800">
              {worker.workerName}
            </h3>

            <p className="text-sm text-gray-500">
              {worker.team}
            </p>

          </div>

          <div className="text-right">

            <p className="text-xs text-gray-400">
              Weekly Salary
            </p>

            <p className="font-bold text-green-600">
              ₹{worker.salary.toLocaleString()}
            </p>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">

          <div>

            <p className="text-xs text-gray-400">
              Units
            </p>

            <p className="font-medium">
              {worker.totalUnits}
            </p>

          </div>

          <div>

            <p className="text-xs text-gray-400">
              Daily Wage
            </p>

            <p className="font-medium">
              ₹{Number(
                worker.wageAmount
              ).toLocaleString()}
            </p>

          </div>

        </div>

      </div>

      {/* Desktop Row */}
      <div
        className="hidden md:grid md:grid-cols-5 items-center px-5 py-4 hover:bg-gray-50"
      >

        <div className="font-medium">
          {worker.workerName}
        </div>

        <div>
          {worker.team}
        </div>

        <div>
          {worker.totalUnits}
        </div>

        <div>
          ₹{Number(
            worker.wageAmount
          ).toLocaleString()}
        </div>

        <div className="font-bold text-green-600">
          ₹{worker.salary.toLocaleString()}
        </div>

      </div>

    </div>

  ))}

</div>

    </div>

  );

};

export default Salary;