import {
  useState,
  useEffect,
} from "react";




const Attendance =
  () => {

    const [
      workers,
      setWorkers,
    ] =
      useState([]);

    const [
      attendance,
      setAttendance,
    ] =
      useState({});

    const [
      search,
      setSearch,
    ] =
      useState("");

    const [
      teamFilter,
      setTeamFilter,
    ] =
      useState(
        "All Teams"
      );

    const [
  selectedDate,
  setSelectedDate,
] =
  useState(
    new Date()
      .toISOString()
      .split("T")[0]
  );

const [
  selectedProject,
  setSelectedProject,
] =
  useState("");

const [
  customProject,
  setCustomProject,
] =
  useState("");

const [
  incharge,
  setIncharge,
] =
  useState("");

const [
  selectedTeam,
  setSelectedTeam,
] =
  useState(
    "All Teams"
  );


const activeProjects =
  [
    "Apartment Site",
    "Villa Project",
    "Factory Work",
    "Warehouse",
    "Other",
  ];

    /* Load workers */
    useEffect(() => {

      const savedWorkers =
        localStorage.getItem(
          "workers"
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

      const savedAttendance =
        localStorage.getItem(
          "attendance"
        );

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

    /* Save attendance */
    useEffect(() => {

      localStorage.setItem(
        "attendance",
        JSON.stringify(
          attendance
        )
      );

    }, [attendance]);



    const today =
      new Date()
        .toISOString()
        .split("T")[0];

    const markAttendance =
      (
        workerId,
        status
      ) => {

        setAttendance(
          (
            prev
          ) => ({

            ...prev,

            [today]:
              {

                ...prev[
                  today
                ],

                [workerId]:
                  status,

              },

          })
        );

      };
    const inchargeWorkers =
  workers.filter(
    (worker) =>
      [
        "Supervisor",
        "Site Supervisor",
      ].includes(
        worker.role
      )
  );

    const filteredWorkers =
      workers.filter(
        (
          worker
        ) => {

          const matchesSearch =

            (
              worker.workerName ||
              ""
            )
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchesTeam =

  selectedTeam ===
  "All Teams"

    ? true

    : worker.team ===
      selectedTeam;
          return (
            matchesSearch &&
            matchesTeam
          );

        }
      );

    const presentCount =
      Object.values(
        attendance[
          today
        ] || {}
      ).filter(
        (
          status
        ) =>
          status ===
          "Present"
      ).length;

    const absentCount =
      Object.values(
        attendance[
          today
        ] || {}
      ).filter(
        (
          status
        ) =>
          status ===
          "Absent"
      ).length;

    const leaveCount =
      Object.values(
        attendance[
          today
        ] || {}
      ).filter(
        (
          status
        ) =>
          status ===
          "Leave"
      ).length;

    return (

      <div className="space-y-6">


      

        {/* Header */}
        <div className="rounded-[34px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-2xl">

          <h1 className="text-2xl font-bold text-white">
            Attendance
          </h1>

          <p className="text-slate-300 mt-1">
            Mark Daily Worker Attendance
          </p>

        </div>

        {/* Stats */}
         {/* Attendance Summary Dashboard */}
<div className="grid grid-cols-2 lg:grid-cols-5 gap-4">

  {/* Present */}
  <div className="bg-green-50 border border-green-100 rounded-[28px] p-5 shadow-sm">

    <p className="text-sm text-gray-500">
      Present
    </p>

    <h2 className="text-3xl font-bold text-green-600 mt-2">

      {
        Object.values(
          attendance[
            selectedDate
          ] || {}
        ).filter(
          (
            item
          ) =>
            item.status ===
            "Present"
        ).length
      }

    </h2>

  </div>

  {/* Absent */}
  <div className="bg-red-50 border border-red-100 rounded-[28px] p-5 shadow-sm">

    <p className="text-sm text-gray-500">
      Absent
    </p>

    <h2 className="text-3xl font-bold text-red-600 mt-2">

      {
        Object.values(
          attendance[
            selectedDate
          ] || {}
        ).filter(
          (
            item
          ) =>
            item.status ===
            "Absent"
        ).length
      }

    </h2>

  </div>

  {/* Leave */}
  <div className="bg-yellow-50 border border-yellow-100 rounded-[28px] p-5 shadow-sm">

    <p className="text-sm text-gray-500">
      Leave
    </p>

    <h2 className="text-3xl font-bold text-yellow-600 mt-2">

      {
        Object.values(
          attendance[
            selectedDate
          ] || {}
        ).filter(
          (
            item
          ) =>
            item.status ===
            "Leave"
        ).length
      }

    </h2>

  </div>

  {/* Total OT */}
  <div className="bg-blue-50 border border-blue-100 rounded-[28px] p-5 shadow-sm">

    <p className="text-sm text-gray-500">
      Total OT
    </p>

    <h2 className="text-3xl font-bold text-blue-600 mt-2">

      {
        Object.values(
          attendance[
            selectedDate
          ] || {}
        ).reduce(
          (
            total,
            item
          ) =>
            total +
            (
              item.units ||
              0
            ),
          0
        )
      }

      hrs

    </h2>

  </div>

  {/* Workers Marked */}
  <div className="bg-purple-50 border border-purple-100 rounded-[28px] p-5 shadow-sm">

    <p className="text-sm text-gray-500">
      Workers Marked
    </p>

    <h2 className="text-3xl font-bold text-purple-600 mt-2">

      {
        Object.keys(
          attendance[
            selectedDate
          ] || {}
        ).length
      }

    </h2>

  </div>

</div>

        {/* Search + Filter */}
        <div className="bg-white rounded-[28px] border border-gray-100 p-4 shadow-sm">
              <div className="bg-white rounded-[30px] border border-gray-100 shadow-sm p-5">

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

    {/* Date */}
    <input
      type="date"
      value={
        selectedDate
      }
      onChange={(e) =>
        setSelectedDate(
          e.target.value
        )
      }
      className="border rounded-2xl px-4 py-3 bg-gray-50"
    />

    {/* Place of Work */}
    <div>

      <select
        value={
          selectedProject
        }
        onChange={(e) =>
          setSelectedProject(
            e.target.value
          )
        }
        className="border rounded-2xl px-4 py-3 bg-gray-50 w-full"
      >

        <option value="">
          Select Place of Work
        </option>

        {activeProjects.map(
          (
            project
          ) => (

            <option
              key={
                project
              }
            >
              {
                project
              }
            </option>

          )
        )}

      </select>

      {selectedProject ===
        "Other" && (

        <input
          type="text"
          placeholder="Enter Place of Work"
          value={
            customProject
          }
          onChange={(
            e
          ) =>
            setCustomProject(
              e.target
                .value
            )
          }
          className="border rounded-2xl px-4 py-3 bg-gray-50 mt-3 w-full"
        />

      )}

    </div>

    {/* Incharge */}
    <select
      value={
        incharge
      }
      onChange={(e) =>
        setIncharge(
          e.target.value
        )
      }
      className="border rounded-2xl px-4 py-3 bg-gray-50"
    >

      <option value="">
        Select Incharge
      </option>

      {inchargeWorkers.map(
        (
          worker
        ) => (

          <option
            key={
              worker.id
            }
            value={
              worker.workerName
            }
          >

            {
              worker.workerName
            }

          </option>

        )
      )}

    </select>

  
  {/* Team Filter */}
<select
  value={
    selectedTeam
  }
  onChange={(e) =>
    setSelectedTeam(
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
</div>

<div className="mt-6 bg-white rounded-[30px] border border-gray-100 shadow-sm overflow-hidden">

  {/* Table Header */}
  <div className="grid grid-cols-7 bg-slate-900 text-white px-5 py-4 font-semibold text-sm">

    <div>
      Worker
    </div>

    <div>
      Team
    </div>

    <div>
      Role
    </div>

    <div className="text-center">
      Present
    </div>

    <div className="text-center">
      Absent
    </div>

    <div className="text-center">
      Leave
    </div>

    <div className="text-center">
      Worker Units
    </div>

  </div>

  {/* Worker Rows */}
  {filteredWorkers.map(
    (worker) => {

      const attendanceData =
        attendance[
          selectedDate
        ]?.[
          worker.id
        ] || {
          status: "",
          Units: 1,
        };

      const setStatus =
        (status) => {

          setAttendance(
            (prev) => ({

              ...prev,

              [selectedDate]:
                {

                  ...prev[
                    selectedDate
                  ],

                  [worker.id]:
  {

    status,

    units:
      status ===
      "Present"
        ? attendanceData.units || 1
        : 0,

    project:
      selectedProject ===
      "Other"
        ? customProject
        : selectedProject,

    incharge,

  },

                },

            })
          );

        };

      const updateOT =
        (value) => {

          setAttendance(
            (prev) => ({

              ...prev,

              [selectedDate]:
                {

                  ...prev[
                    selectedDate
                  ],

                  [worker.id]:
                    {

                      ...attendanceData,

                      ot:
                        Math.max(
                          0,
                          (
                            attendanceData.ot || 0
                          ) + value
                        ),
                    },

                },

            })
          );

        };

      return (

        <div
          key={
            worker.id
          }
          className="grid grid-cols-7 items-center px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition-all"
        >

          {/* Worker */}
          <div>

            <p className="font-semibold text-gray-800">
              {
                worker.workerName
              }
            </p>

           

          </div>

          {/* Team */}
          <div>

            <span className="text-sm font-medium text-gray-700">

              {
                worker.team
              }

            </span>

          </div>

          {/* Role */}
          <div className="text-sm text-gray-600">

            {
              worker.role
            }

          </div>

          {/* Present */}
          <button
            onClick={() =>
              setStatus(
                "Present"
              )
            }
            className={`mx-auto w-10 h-10 rounded-full font-bold

            ${
              attendanceData.status ===
              "Present"

                ? "bg-green-500 text-white"

                : "bg-green-50 text-green-600 border border-green-200"
            }`}
          >
            ✓
          </button>

          {/* Absent */}
          <button
            onClick={() =>
              setStatus(
                "Absent"
              )
            }
            className={`mx-auto w-10 h-10 rounded-full font-bold

            ${
              attendanceData.status ===
              "Absent"

                ? "bg-red-500 text-white"

                : "bg-red-50 text-red-600 border border-red-200"
            }`}
          >
            ✕
          </button>

          {/* Leave */}
          <button
            onClick={() =>
              setStatus(
                "Leave"
              )
            }
            className={`mx-auto w-10 h-10 rounded-full font-bold

            ${
              attendanceData.status ===
              "Leave"

                ? "bg-yellow-400 text-white"

                : "bg-yellow-50 text-yellow-700 border border-yellow-200"
            }`}
          >
            L
          </button>

          
          {/* Work Units */}
{
  worker.wageType ===
  "Daily" ? (

    <div className="flex justify-center">

      <select
        value={
          attendanceData.status === "Present"
            ? attendanceData.units || 1
            : 0
        }
        onChange={(e) => {

          setAttendance(
            (prev) => ({

              ...prev,

              [selectedDate]:
                {

                  ...prev[
                    selectedDate
                  ],

                  [worker.id]:
                    {

                      ...attendanceData,

                      units:
                        Number(
                          e.target.value
                        ),

                    },

                },

            })
          );

        }}
        disabled={
          attendanceData.status !==
          "Present"
        }
        className="border rounded-xl px-2 py-1 bg-white disabled:bg-gray-100"
      >

        <option value={0}>
          0
        </option>

        <option value={0.5}>
          0.5
        </option>

        <option value={1}>
          1
        </option>

        <option value={1.5}>
          1.5
        </option>

        <option value={2}>
          2
        </option>

      </select>

    </div>

  ) : (

    <div className="text-center text-gray-400">
      —
    </div>

  )
}

        </div>

      );
    }
  )}

</div>
<div className="flex justify-end mt-6">

  <button
    onClick={() => {

      localStorage.setItem(
        "attendance",
        JSON.stringify(
          attendance
        )
      );

      alert(
        "Attendance saved successfully"
      );

    }}
    className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-3 rounded-2xl font-semibold shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
  >

    Save Attendance

  </button>

</div>

<div className="mt-8 bg-white rounded-[30px] border border-gray-100 shadow-sm p-5">

  {/* Header */}
  <div className="flex items-center justify-between mb-5">

    <div>

      <h2 className="text-xl font-bold text-gray-800">
        Attendance History
      </h2>

      <p className="text-sm text-gray-500">
        View attendance by date
      </p>

    </div>

    <input
      type="date"
      value={
        selectedDate
      }
      onChange={(e) =>
        setSelectedDate(
          e.target.value
        )
      }
      className="border rounded-2xl px-4 py-3 bg-gray-50"
    />

  </div>

  {/* Table Header */}
  <div className="grid grid-cols-6 bg-slate-900 text-white rounded-[20px] px-5 py-4 text-sm font-semibold">

    <div>
      Worker
    </div>

    <div>
      Team
    </div>

    <div>
      Role
    </div>

    <div>
      Status
    </div>

    <div>
      Units
    </div>

    <div>
      Date
    </div>

  </div>

  {/* Rows */}
  {filteredWorkers.map(
    (worker) => {

      const historyData =
        attendance[
          selectedDate
        ]?.[
          worker.id
        ];

      return (

        <div
          key={
            worker.id
          }
          className="grid grid-cols-6 items-center px-5 py-4 border-b border-gray-100 hover:bg-gray-50 transition-all"
        >

          {/* Worker */}
          <div className="font-medium text-gray-800">

            {
              worker.workerName
            }

          </div>

          {/* Team */}
          <div className="text-gray-600">

            {
              worker.team
            }

          </div>

          {/* Role */}
          <div className="text-gray-600">

            {
              worker.role
            }

          </div>

          {/* Status */}
          <div>

            {historyData
              ?.status ? (

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold

                ${
                  historyData.status ===
                  "Present"

                    ? "bg-green-100 text-green-700"

                    : historyData.status ===
                      "Absent"

                    ? "bg-red-100 text-red-700"

                    : "bg-yellow-100 text-yellow-700"
                }`}
              >

                {
                  historyData.status
                }

              </span>

            ) : (

              <span className="text-gray-400">
                No Data
              </span>

            )}

          </div>

          {/* OT */}
          <div className="font-medium text-gray-700">

            {
              historyData
                ?.ot || 0
            }

          </div>

          {/* Date */}
          <div className="text-gray-500 text-sm">

            {
              selectedDate
            }

          </div>

        </div>

      );

    }
  )}

</div>
</div>
        </div>
        </div>
       
    );
};

export default Attendance;