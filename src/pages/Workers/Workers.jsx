import { useState, useEffect } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTimes,
} from "react-icons/fa";

const Workers = () => {
  const [showModal,
    setShowModal] =
    useState(false);
    
  const [editingWorker,
  setEditingWorker] =
  useState(null);

  const [editId,
    setEditId] =
    useState(null);

  const [search,
    setSearch] =
    useState("");

  const [teamFilter,
  setTeamFilter] =
  useState("All Teams");

  const [statusFilter,
    setStatusFilter] =
    useState("All Status");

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

}, []);

  const [errorMessage,
    setErrorMessage] =
    useState("");

  const [expandedWorker,
    setExpandedWorker] =
    useState(null);

  

  

  const [workers,
  setWorkers] =
  useState([]);
 useEffect(() => {

  const savedWorkers =
    localStorage.getItem(
      "workers"
    );

  console.log(
    "Saved Workers:",
    savedWorkers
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

}, []);
/*useEffect(() => {

  localStorage.setItem(
    "workers",
    JSON.stringify(
      workers
    )
  );

}, [workers]);*/



  const categories =
    [
      "Mason",
      "Helper",
      "Welder",
      "Electrician",
      "Painter",
      "Bar Bender",
      "Carpenter",
      "Driver",
      "Machine Operator",
      "General Labour",
    ];

  const [newWorker,
    setNewWorker] =
    useState({
      workerName:
        "",

      age: "",

      gender:
        "Male",

      category:
        "Helper",
      team:
        "Construction",

      role:
        "Labour",

      phone:
        "",

      wageType:
  "Daily",

wageAmount:
  "",

      remarks:
        "",

      status:
        "Active",
      aadharNumber: "",
      emergencyPhone: "",
      qualification: "",
    });

  const resetForm =
    () => {
      setNewWorker({
        workerName:
          "",

        age: "",

        gender:
          "Male",

        category:
          "Helper",

        team:
  "Construction",

        role:
          "Labour",

        phone:
          "",

        wageType:
  "Daily",

wageAmount:
  "",

        remarks:
          "",

        status:
          "Active",
      });

      setEditId(null);
      setShowModal(false);
      setErrorMessage(
        ""
      );
    };

  const validateWorker =
  () => {
    if (
  !newWorker.team
) {
  alert(
    "Please select team"
  );
  return false;
}
   if (
  !newWorker.workerName
    .trim()
) {
  alert(
    "Please enter worker name"
  );
  return false;
}

if (
  !/^[A-Za-z\s.]+$/.test(
    newWorker.workerName
      .trim()
  )
) {
  alert(
    "Worker name should contain only letters"
  );
  return false;
}

    if (
      !newWorker.age ||
      Number(
        newWorker.age
      ) < 18 ||
      Number(
        newWorker.age
      ) > 75
    ) {
      alert(
        "Age must be between 18 and 75"
      );
      return false;
    }

    if (
      !newWorker.gender
    ) {
      alert(
        "Please select gender"
      );
      return false;
    }

    if (
      !newWorker.category
    ) {
      alert(
        "Please select category"
      );
      return false;
    }

    if (
      !newWorker.phone ||
      !/^\d{10}$/.test(
        newWorker.phone
      )
    ) {
      alert(
        "Enter valid 10-digit phone number"
      );
      return false;
    }

    if (
      !newWorker
        .emergencyPhone ||
      !/^\d{10}$/.test(
        newWorker
          .emergencyPhone
      )
    ) {
      alert(
        "Enter valid emergency contact number"
      );
      return false;
    }

    if (
      !newWorker
        .aadharNumber ||
      !/^\d{12}$/.test(
        newWorker
          .aadharNumber
      )
    ) {
      alert(
        "Enter valid 12-digit Aadhar number"
      );
      return false;
    }

    if (
      [
        "Supervisor",
        "Site Supervisor",
        "Driver",
        "Staff",
      ].includes(
        newWorker
          .category
      ) &&
      !newWorker
        .qualification
    ) {
      alert(
        "Please enter qualification"
      );
      return false;
    }

    if (
      !newWorker
        .wageAmount ||
      Number(
        newWorker
          .wageAmount
      ) <= 0
    ) {
      alert(
        "Please enter valid salary/wage"
      );
      return false;
    }

    return true;
  };

  const handleSaveWorker =
  () => {

    if (
      !validateWorker()
    )
      return;

    let updatedWorkers =
      [];

    if (
      editingWorker
    ) {

      updatedWorkers =
        workers.map(
          (worker) =>
            worker.id ===
            editingWorker.id
              ? {
                  ...newWorker,
                  id:
                    editingWorker.id,
                }
              : worker
        );

    } else {

      const workerToAdd =
        {
          ...newWorker,

          id:
            Date.now(),

          status:
            newWorker
              .status ||
            "Active",
        };

      updatedWorkers =
        [
          ...workers,
          workerToAdd,
        ];
    }

    /* Update state */
    setWorkers(
      updatedWorkers
    );

    /* Save to localStorage */
    try {

  localStorage.setItem(
    "workers",
    JSON.stringify(
      updatedWorkers
    )
  );

} catch (
  error
) {

  console.error(
    "Error saving workers:",
    error
  );

}

    /* Reset modal */
    setShowModal(
      false
    );

    setEditingWorker(
      null
    );

    setNewWorker({
  workerName: "",
  age: "",
  gender: "Male",
  category: "Helper",
  team: "Construction",
  role: "Labour",
  phone: "",
  wageType: "Daily",
  wageAmount: "",
  qualification: "",
  emergencyPhone: "",
  aadharNumber: "",
  status: "Active",
});
  }
  const handleEdit =
    (worker) => {
      setNewWorker(
        worker
      );

      setEditId(
        worker.id
      );

      setShowModal(
        true
      );
    };

    const toggleWorkerStatus =
  (id) => {

    const updatedWorkers =
      workers.map(
        (worker) => {

          if (
            worker.id ===
            id
          ) {
            return {
              ...worker,

              status:
                worker.status ===
                "Active"
                  ? "Inactive"
                  : "Active",
            };
          }

          return worker;
        }
      );

    setWorkers(
      updatedWorkers
    );

    localStorage.setItem(
      "workers",
      JSON.stringify(
        updatedWorkers
      )
    );
  };

const getTeamColor =
  (team) => {

    switch (
      team
    ) {

      case "Construction":
        return {
          gradient:
            "from-orange-500 via-yellow-500 to-orange-400",
          border:
            "border-orange-300",
        };

      case "Fabrication":
        return {
          gradient:
            "from-blue-500 via-sky-500 to-blue-400",
          border:
            "border-blue-300",
        };

      case "Shuttering":
        return {
          gradient:
            "from-purple-500 via-violet-500 to-purple-400",
          border:
            "border-purple-300",
        };

      case "Hollow Blocks":
        return {
          gradient:
            "from-green-500 via-emerald-500 to-green-400",
          border:
            "border-green-300",
        };

      case "Bar Binding":
        return {
          gradient:
            "from-red-500 via-rose-500 to-red-400",
          border:
            "border-red-300",
        };

      default:
        return {
          gradient:
            "from-slate-500 to-slate-400",
          border:
            "border-gray-300",
        };
    }

  };
 const filteredWorkers =
  Array.isArray(
    workers
  )
    ? workers.filter(
        (
          worker
        ) => {

          const searchText =
            (
              search ||
              ""
            ).toLowerCase();

          const matchesSearch =

            !search ||

            (
              worker
                ?.workerName ||
              ""
            )
              .toLowerCase()
              .includes(
                searchText
              ) ||

            (
              worker
                ?.category ||
              ""
            )
              .toLowerCase()
              .includes(
                searchText
              ) ||

            (
              worker
                ?.role ||
              ""
            )
              .toLowerCase()
              .includes(
                searchText
              );

          const matchesTeam =

            !teamFilter ||
            teamFilter ===
              "All Teams" ||
            !worker.team ||
            worker.team ===
              teamFilter;

          const matchesStatus =

            !statusFilter ||
            statusFilter ===
              "All Status" ||
            !worker.status ||
            worker.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesTeam &&
            matchesStatus
          );
        }
      )
    : [];
  return (
         <div className="space-y-6">
   {/* Premium Header */}
<div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl mb-6">

  {/* Background Glow */}
  <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl" />

  <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-yellow-400/10 rounded-full blur-3xl" />

  <div className="relative px-6 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

    {/* Left */}
    <div className="flex items-center gap-4">

      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">

        <span className="text-2xl">
          👷
        </span>

      </div>

      <div>

        <h1 className="text-2xl font-bold text-white tracking-tight">
          Workers
        </h1>

        <p className="text-slate-300 text-sm mt-1">
          Manage Workforce & Supervisors
        </p>

      </div>

    </div>

    {/* Add Worker Button */}
   <button
  onClick={() => {

    setEditingWorker(
      null
    );

    setNewWorker({
      workerName: "",
      age: "",
      gender: "",
      category: "",
      role: "Labour",
      team:
        "Construction",
      wageType:
        "Daily",
      wageAmount:
        "",
      phone: "",
      status:
        "Active",
    });

    setShowModal(
      true
    );

  }}
  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg hover:scale-[1.02] transition-all"
>
  + Add Worker
</button>

  </div>

</div>

{/* Stats Cards */}
{/* Dashboard Stats */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

  {/* Total Workers */}
  <div className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">

    <p className="text-sm text-gray-500 font-medium">
      Total Workers
    </p>

    <h2 className="text-3xl font-bold text-gray-800 mt-2">

      {workers.length}

    </h2>

  </div>

  {/* Active Workers */}
  <div className="bg-white rounded-[28px] border border-green-100 bg-gradient-to-br from-green-50 to-white shadow-sm p-5 hover:shadow-md transition-all">

    <p className="text-sm text-gray-500 font-medium">
      Active Workers
    </p>

    <h2 className="text-3xl font-bold text-green-600 mt-2">

      {
        workers.filter(
          (worker) =>
            worker.status ===
            "Active"
        ).length
      }

    </h2>

  </div>

  {/* Supervisors */}
  <div className="bg-white rounded-[28px] border border-orange-100 bg-gradient-to-br from-orange-50 to-white shadow-sm p-5 hover:shadow-md transition-all">

    <p className="text-sm text-gray-500 font-medium">
      Supervisors
    </p>

    <h2 className="text-3xl font-bold text-orange-600 mt-2">

      {
        workers.filter(
          (worker) =>
            worker.role ===
            "Supervisor"
        ).length
      }

    </h2>

  </div>

  {/* Site Supervisors */}
  <div className="bg-white rounded-[28px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white shadow-sm p-5 hover:shadow-md transition-all">

    <p className="text-sm text-gray-500 font-medium">
      Site Supervisors
    </p>

    <h2 className="text-3xl font-bold text-blue-600 mt-2">

      {
        workers.filter(
          (worker) =>
            worker.role ===
            "Site Supervisor"
        ).length
      }

    </h2>

  </div>

</div>
{/* Premium Search */}
<div className="bg-white rounded-[30px] border border-gray-100 shadow-sm p-4 mb-6">

  <div className="grid md:grid-cols-3 gap-4">

    {/* Search */}
    <input
      type="text"
      placeholder="Search worker..."
      value={search}
      onChange={(e) =>
        setSearch(
          e.target.value
        )
      }
      className="border rounded-2xl px-4 py-3 bg-gray-50 focus:outline-none"
    />

    {/* Team Filter */}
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
        Construction
      </option>

      <option>
        Fabrication
      </option>

      <option>
        Hollow Blocks
      </option>

      <option>
        Shuttering
      </option>

    </select>

    {/* Status Filter */}
    <select
      value={
        statusFilter
      }
      onChange={(e) =>
        setStatusFilter(
          e.target.value
        )
      }
      className="border rounded-2xl px-4 py-3 bg-gray-50"
    >
      <option>
        All Status
      </option>

      <option>
        Active
      </option>

      <option>
        On Leave
      </option>

      <option>
        Inactive
      </option>

    </select>

  </div>

</div>


<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">


  {(
  filteredWorkers || []
).map(
    (
     worker,
     index
   ) => (
     <div
 key={worker.id}
 onClick={() =>
   setExpandedWorker(
     expandedWorker ===
       worker.id
       ? null
       : worker.id
   )
 }

className={`bg-white rounded-[24px] border-2 shadow-sm

hover:shadow-2xl
hover:-translate-y-2
hover:scale-[1.01]

transition-all
duration-300
ease-out

overflow-hidden
cursor-pointer group

${
  getTeamColor(
    worker.team
  ).border
}`}>

       {/* Top Accent */}
      <div
  className={`h-[5px] bg-gradient-to-r ${
    getTeamColor(
      worker.team
    ).gradient
  }

  transition-all
  duration-300

  group-hover:h-[7px]
  group-hover:brightness-110
  `}
/>


       <div className="p-4">


         {/* Top Row */}
         <div className="flex items-start justify-between gap-3">


           {/* Worker Info */}
           <div className="flex items-start gap-3">


             {/* Serial */}
             <div
  className={`w-11 h-11 rounded-2xl font-bold text-sm flex items-center justify-center shrink-0

  ${
    worker.team ===
    "Construction"
      ? "bg-orange-100 text-orange-600"

      : worker.team ===
        "Fabrication"
      ? "bg-blue-100 text-blue-600"

      : worker.team ===
        "Shuttering"
      ? "bg-purple-100 text-purple-600"

      : worker.team ===
        "Hollow Blocks"
      ? "bg-green-100 text-green-600"

      : worker.team ===
        "Bar Binding"
      ? "bg-red-100 text-red-600"

      : "bg-gray-100 text-gray-600"
  }`}
>

               {index + 1}


             </div>


             <div>


               {/* Name */}
               <div className="flex items-center gap-2">

  {/* Status Dot */}
  <span
    className={`w-2.5 h-2.5 rounded-full shrink-0

    ${
      worker.status ===
      "Active"
        ? "bg-green-500"

        : worker.status ===
          "On Leave"
        ? "bg-yellow-400"

        : "bg-red-500"
    }`}
  />

  {/* Worker Name */}
  <h3 className="font-semibold text-gray-800 text-base leading-tight">

    {
      worker.workerName
    }

  </h3>

</div>


               {/* Role + Team */}
             <div className="mt-1 flex flex-wrap items-center gap-2">

  <p className="text-sm text-gray-500">

    {
      worker.role
    }

  </p>

  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold border

    ${
      worker.team ===
      "Construction"
        ? "bg-orange-50 text-orange-700 border-orange-200"

        : worker.team ===
          "Fabrication"
        ? "bg-blue-50 text-blue-700 border-blue-200"

        : worker.team ===
          "Shuttering"
        ? "bg-purple-50 text-purple-700 border-purple-200"

        : worker.team ===
          "Hollow Blocks"
        ? "bg-green-50 text-green-700 border-green-200"

        : worker.team ===
          "Bar Binding"
        ? "bg-red-50 text-red-700 border-red-200"

        : "bg-gray-50 text-gray-700 border-gray-200"
    }`}
  >

    {
      worker.team
    }

  </span>

</div>
             </div>


           </div>


           {/* Status Badge */}
           <div
             className={`px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap
             ${
               worker.status ===
               "Active"
                 ? "bg-green-50 text-green-700 border-green-200"
                 : worker.status ===
                   "On Leave"
                 ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                 : "bg-gray-100 text-gray-600 border-gray-200"
             }`}
           >
             {worker.status}
           </div>


         </div>


         {/* Wage Badge */}
         <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold">


           ₹
           {Number(
             worker.wageAmount
           ).toLocaleString()}
           /


           {worker.wageType ===
           "Monthly"
             ? "month"
             : "day"}


         </div>


         {/* Worker Details */}
         <div className="mt-3 text-sm text-gray-600 flex flex-wrap gap-x-4 gap-y-1">


 <span>
   Age:
   <span className="font-medium text-gray-800 ml-1">
     {worker.age}
   </span>
 </span>


 <span>
   Gender:
   <span className="font-medium text-gray-800 ml-1">
     {worker.gender}
   </span>
 </span>


 <span>
   Category:
   <span className="font-medium text-gray-800 ml-1">
     {worker.category}
   </span>
 </span>


 <span>
   📞
   <span className="font-medium text-gray-800 ml-1">
     {worker.phone}
   </span>
 </span>


</div>


{expandedWorker ===
 worker.id && (


 <div className="mt-4 rounded-[24px] bg-gray-50 border border-gray-100 p-4">


   <div className="grid md:grid-cols-2 gap-4 text-sm">


     <div>
       <p className="text-gray-400">
         Aadhar Number
       </p>


       <p className="font-medium text-gray-800 mt-1">
         {
           worker.aadharNumber
         }
       </p>
     </div>


     <div>
       <p className="text-gray-400">
         Emergency Contact
       </p>


       <p className="font-medium text-gray-800 mt-1">
         {
           worker.emergencyPhone
         }
       </p>
     </div>


     <div>
       <p className="text-gray-400">
         Qualification
       </p>


       <p className="font-medium text-gray-800 mt-1">
         {
           worker
             .qualification ||
           "-"
         }
       </p>
     </div>


     <div>
       <p className="text-gray-400">
         Wage Details
       </p>


       <p className="font-medium text-gray-800 mt-1">


         ₹
         {Number(
           worker.wageAmount
         ).toLocaleString()}


         /


         {worker.wageType ===
         "Monthly"
           ? "month"
           : "day"}


       </p>
     </div>


   </div>


 </div>
)}
         {/* Action Buttons */}
         <div className="flex gap-3 mt-5">


           <button
 onClick={(e) => {

  e.stopPropagation();

  setEditingWorker(
    worker
  );

  setNewWorker(
    worker
  );

  setShowModal(
    true
  );

}}
 className="flex-1 rounded-2xl bg-slate-900 text-white py-3 text-sm font-semibold hover:scale-[1.02] transition-all"
>
 Edit
</button>


         <button
 onClick={(e) => {

  e.stopPropagation();

  toggleWorkerStatus(
    worker.id
  );

}}
 className="flex-1 rounded-2xl border border-orange-200 text-orange-600 py-3 text-sm font-semibold hover:bg-orange-50 transition-all"
>
 {worker.status ===
 "Active"
   ? "Make Inactive"
   : "Activate"}
</button>


         </div>


       </div>


     </div>
    
 

    )
  )}

</div>
{showModal && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">

   <div className="bg-white rounded-[30px] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
<div className="relative mb-6 border-b border-gray-100 pb-5">

  {/* Close Button - Fixed Right */}
  <button
    onClick={() =>
      setShowModal(
        false
      )
    }
    className="absolute top-0 right-0 w-11 h-11 rounded-2xl bg-gray-100 hover:bg-red-50 hover:text-red-500 transition-all duration-200 flex items-center justify-center text-lg font-semibold text-gray-500 shadow-sm"
  >
    ✕
  </button>

  {/* Header Content */}
  <div className="pr-14">

    <div className="flex items-center gap-4">

      {/* Icon */}
      <div className="w-14 h-14 rounded-[20px] bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg">

        <span className="text-2xl">
          👷
        </span>

      </div>

      {/* Text */}
      <div>

        <h2 className="text-[30px] font-bold tracking-tight text-gray-800 leading-none">

          {editingWorker
            ? "Edit Worker"
            : "Add Worker"}

        </h2>

        <p className="text-gray-500 text-sm mt-2 font-medium tracking-wide">

          Workforce Information Management

        </p>

      </div>

    </div>

  </div>




        <button
          onClick={() =>
            setShowModal(
              false
            )
          }
          className="text-gray-500 hover:text-black text-xl"
        >
          
        </button>

      </div>

     <div className="space-y-5">

  {/* Basic Details */}
  <div className="bg-gray-50 rounded-[28px] p-5 border">

    <h3 className="font-semibold text-gray-800 mb-4">
      Basic Details
    </h3>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Worker Name"
        value={
          newWorker.workerName
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            workerName:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      />

      <input
        type="number"
        placeholder="Age"
        value={
          newWorker.age
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            age:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      />

      <select
        value={
          newWorker.gender
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            gender:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      >
        <option value="">
          Gender
        </option>

        <option>
          Male
        </option>

        <option>
          Female
        </option>
      </select>

      <input
        type="text"
        placeholder="Phone Number"
        value={
          newWorker.phone
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            phone:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      />

    </div>

  </div>

  {/* Work Details */}
  <div className="bg-orange-50 rounded-[28px] p-5 border border-orange-100">

    <h3 className="font-semibold text-gray-800 mb-4">
      Work Details
    </h3>

    <div className="grid md:grid-cols-2 gap-4">

      <select
  value={
    newWorker.category
  }
  onChange={(e) => {

    const category =
      e.target.value;

    setNewWorker({
      ...newWorker,

      category,

      wageType:
        [
          "Supervisor",
          "Site Supervisor",
          "Driver",
        ].includes(
          category
        )
          ? "Monthly"
          : "Daily",
    });
  }}
  className="border rounded-2xl px-4 py-3 bg-white"
>

  <option value="">
  Select Category
</option>

<option>
  Staff
</option>

<option>
  Helper
</option>

<option>
  Painter
</option>

<option>
  Mason
</option>

<option>
  Machine Operator
</option>

<option>
  Welder
</option>

<option>
  Electrician
</option>

<option>
  Carpenter
</option>

<option>
  Plumber
</option>
</select>

      <select
  value={
    newWorker.role
  }
  onChange={(e) => {

    const role =
      e.target.value;

    setNewWorker({
      ...newWorker,

      role,

      wageType:
        [
          "Supervisor",
          "Site Supervisor",
          "Driver",
        ].includes(
          role
        )
          ? "Monthly"
          : "Daily",
    });
  }}
  className="border rounded-2xl px-4 py-3 bg-white"
>

  <option>
    Labour
  </option>

  <option>
    Supervisor
  </option>

  <option>
    Site Supervisor
  </option>

  <option>
    Driver
  </option>

</select>
     <select
  value={
    newWorker.wageType
  }
  disabled={[
    "Supervisor",
    "Site Supervisor",
    "Driver",
  ].includes(
    newWorker.category
  )}
  onChange={(e) =>
    setNewWorker({
      ...newWorker,
      wageType:
        e.target.value,
    })
  }
  className="border rounded-2xl px-4 py-3 bg-white disabled:bg-gray-100"
>
  <option>
    Daily
  </option>

  <option>
    Monthly
  </option>

</select>
<select
  value={
    newWorker.team
  }
  onChange={(e) =>
    setNewWorker({
      ...newWorker,
      team:
        e.target.value,
    })
  }
  className="border rounded-2xl px-4 py-3 bg-white"
>

  <option value="">
    Select Team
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

  <option>
    Bar Binding
  </option>

</select>

     <div className="grid md:grid-cols-2 gap-4">

  {/* Qualification */}
  {[
    "Supervisor",
    "Site Supervisor",
    "Driver",
    "Staff",
  ].includes(
    newWorker.category
  ) && (
    <input
      type="text"
      placeholder="Qualification"
      value={
        newWorker.qualification
      }
      onChange={(e) =>
        setNewWorker({
          ...newWorker,
          qualification:
            e.target.value,
        })
      }
      className="border rounded-2xl px-4 py-3 bg-white"
    />
  )}

  {/* Salary / Wage */}
  <input
    type="number"
    placeholder={
      newWorker.wageType ===
      "Monthly"
        ? "Monthly Salary"
        : "Daily Wage"
    }
    value={
      newWorker.wageAmount
    }
    onChange={(e) =>
      setNewWorker({
        ...newWorker,
        wageAmount:
          e.target.value,
      })
    }
    className="border rounded-2xl px-4 py-3 bg-white"
  />

</div>
   
  


    </div>

  </div>

  {/* Identity & Emergency */}
  <div className="bg-blue-50 rounded-[28px] p-5 border border-blue-100">

    <h3 className="font-semibold text-gray-800 mb-4">
      Identity & Emergency
    </h3>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Aadhar Number"
        value={
          newWorker.aadharNumber
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            aadharNumber:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      />

      <input
        type="text"
        placeholder="Emergency Contact Number"
        value={
          newWorker.emergencyPhone
        }
        onChange={(e) =>
          setNewWorker({
            ...newWorker,
            emergencyPhone:
              e.target.value,
          })
        }
        className="border rounded-2xl px-4 py-3 bg-white"
      />

    </div>

  </div>

</div>
      <div className="flex gap-3 mt-6">

        <button
          onClick={() =>
            setShowModal(
              false
            )
          }
          className="flex-1 border rounded-2xl py-3"
        >
          Cancel
        </button>

        <button
          onClick={
            handleSaveWorker
          }
          className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl py-3 font-semibold"
        >
          {editingWorker
            ? "Update Worker"
            : "Save Worker"}
        </button>

      </div>

    </div>

  </div>
)}


    </div>
  );
};

export default Workers;