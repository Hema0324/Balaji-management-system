import { useState, useEffect } from "react";
import {
  FaPlus,
  FaSearch,
  FaTimes,
  FaEdit,
  FaTrash,
  FaEllipsisV,
} from "react-icons/fa";

const Expenses = () => {
  const today = new Date()
    .toISOString()
    .split("T")[0];

  const yesterday =
    new Date(
      Date.now() -
        86400000
    )
      .toISOString()
      .split("T")[0];

  const [search, setSearch] =
    useState("");

  const [
    selectedDepartment,
    setSelectedDepartment,
  ] = useState("All");

  const [
    selectedFilter,
    setSelectedFilter,
  ] = useState("Today");

  const [customDate,
    setCustomDate] =
    useState(today);

  const [fromDate,
    setFromDate] =
    useState(today);

  const [toDate,
    setToDate] =
    useState(today);

  const [showModal,
    setShowModal] =
    useState(false);

  const [editId,
    setEditId] =
    useState(null);

  const [
    deleteExpenseId,
    setDeleteExpenseId,
  ] = useState(null);

  const [
    openMenuId,
    setOpenMenuId,
  ] = useState(null);

  const [errorMessage,
    setErrorMessage] =
    useState("");

  const [expenses,
    setExpenses] =
    useState(() => {
      const saved =
        localStorage.getItem(
          "expenses"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(
        expenses
      )
    );
  }, [expenses]);

  const departments = [
    "All",
    "Construction",
    "Fabrication",
    "Hollow Blocks",
    "Shuttering",
    "Bar Binding",
    "Vehicles",
    "Office",
    "General",
  ];

  const expenseTypes = [
    "Material",
    "Diesel",
    "Labour",
    "Food",
    "Transport",
    "Maintenance",
    "Machine Rent",
    "Miscellaneous",
  ];

  const generateExpenseId =
  () => {
    const count =
      expenses.length + 1;

    return `EXP-${today.replaceAll(
      "-",
      ""
    )}-${String(
      count
    ).padStart(3, "0")}`;
  };

const [newExpense,
  setNewExpense] =
  useState({
    expenseId:
      generateExpenseId(),

    invoiceNo: "",

    spentBy: "",

    date: today,

    department:
      "Construction",

    site: "",

    type:
      "Material",

    description:
      "",

    amount: "",

    payment:
      "Cash",

    remarks: "",
  });

  const resetForm = () => {
  setNewExpense({
    expenseId:
      generateExpenseId(),

    invoiceNo: "",

    spentBy: "",

    date: today,

    department:
      "Construction",

    site: "",

    type:
      "Material",

    description:
      "",

    amount: "",

    payment:
      "Cash",

    remarks: "",
  });

  setErrorMessage("");
  setEditId(null);
  setShowModal(false);
};
  const handleSaveExpense =
    () => {
      if (
        !newExpense.site ||
        !newExpense.description ||
        !newExpense.amount
      ) {
        setErrorMessage(
          "Please fill all required fields"
        );
        return;
      }

      setErrorMessage("");

      if (editId) {
        setExpenses((prev) =>
          prev.map((expense) =>
            expense.id ===
            editId
              ? {
                  ...newExpense,
                  id: editId,
                }
              : expense
          )
        );
      } else {
        const expense = {
          id: Date.now(),
          ...newExpense,
        };

        setExpenses([
          expense,
          ...expenses,
        ]);
      }

      resetForm();
    };

  const handleEdit =
    (expense) => {
      setNewExpense(expense);
      setEditId(
        expense.id
      );
      setShowModal(true);
      setOpenMenuId(null);
    };

  const confirmDelete =
    () => {
      setExpenses((prev) =>
        prev.filter(
          (expense) =>
            expense.id !==
            deleteExpenseId
        )
      );

      setDeleteExpenseId(
        null
      );
    };

  const filteredExpenses =
    expenses.filter(
      (expense) => {
        const searchMatch =
          (
    expense.description ||
    ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.site || ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.expenseId ||
    ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.invoiceNo ||
    ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.spentBy ||
    ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.department ||
    ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    ) ||

  (
    expense.type || ""
  )
    .toLowerCase()
    .includes(
      search.toLowerCase()
    );

        const departmentMatch =
          selectedDepartment ===
            "All" ||
          expense.department ===
            selectedDepartment;

        let dateMatch =
          true;

        if (
          selectedFilter ===
          "Today"
        ) {
          dateMatch =
            expense.date ===
            today;
        }

        if (
          selectedFilter ===
          "Yesterday"
        ) {
          dateMatch =
            expense.date ===
            yesterday;
        }

        if (
          selectedFilter ===
          "This Month"
        ) {
          dateMatch =
            expense.date.startsWith(
              today.slice(
                0,
                7
              )
            );
        }

        if (
          selectedFilter ===
          "Custom Date"
        ) {
          dateMatch =
            expense.date ===
            customDate;
        }

        if (
          selectedFilter ===
          "Date Range"
        ) {
          dateMatch =
            expense.date >=
              fromDate &&
            expense.date <=
              toDate;
        }

        return (
          searchMatch &&
          departmentMatch &&
          dateMatch
        );
      }
    );

  const totalExpense =
    filteredExpenses.reduce(
      (sum, item) =>
        sum +
        Number(item.amount),
      0
    );

  const materialExpense =
    filteredExpenses
      .filter(
        (e) =>
          e.type ===
          "Material"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(
            item.amount
          ),
        0
      );

  const dieselExpense =
    filteredExpenses
      .filter(
        (e) =>
          e.type ===
          "Diesel"
      )
      .reduce(
        (sum, item) =>
          sum +
          Number(
            item.amount
          ),
        0
      );

  const topSites =
    Object.entries(
      filteredExpenses.reduce(
        (acc, curr) => {
          acc[
            curr.site
          ] =
            (acc[
              curr.site
            ] || 0) +
            Number(
              curr.amount
            );

          return acc;
        },
        {}
      )
    )
      .sort(
        (a, b) =>
          b[1] - a[1]
      )
      .slice(0, 5);
      
    
    return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-bold">
            Expenses
          </h1>

          <p className="text-sm text-gray-500">
            Track company expenses
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:scale-105 transition-all duration-200 text-white px-5 py-3 rounded-2xl text-sm font-semibold shadow-md flex items-center gap-2"
        >
          <FaPlus />
          Add Expense
        </button>

      </div>

      {/* Date Filters */}
      <div className="bg-white rounded-3xl border shadow-sm p-5">

        <div className="flex flex-wrap gap-3">

          {[
            "Today",
            "Yesterday",
            "This Month",
            "Custom Date",
            "Date Range",
          ].map((filter) => (
            <button
              key={filter}
              onClick={() =>
                setSelectedFilter(
                  filter
                )
              }
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                selectedFilter ===
                filter
                  ? "bg-yellow-500 text-black"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}

        </div>

        {selectedFilter ===
          "Custom Date" && (
          <input
            type="date"
            value={
              customDate
            }
            onChange={(e) =>
              setCustomDate(
                e.target.value
              )
            }
            max={today}
            className="border rounded-2xl px-4 py-3 mt-4"
          />
        )}

        {selectedFilter ===
          "Date Range" && (
          <div className="grid md:grid-cols-2 gap-4 mt-4">

            <input
              type="date"
              value={
                fromDate
              }
              onChange={(e) =>
                setFromDate(
                  e.target
                    .value
                )
              }
              max={today}
              className="border rounded-2xl px-4 py-3"
            />

            <input
              type="date"
              value={toDate}
              onChange={(e) =>
                setToDate(
                  e.target
                    .value
                )
              }
              max={today}
              className="border rounded-2xl px-4 py-3"
            />

          </div>
        )}

      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-white rounded-3xl border shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Total Expense
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹
            {totalExpense.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Material Expense
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹
            {materialExpense.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Diesel Expense
          </p>

          <h2 className="text-2xl font-bold mt-2">
            ₹
            {dieselExpense.toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Top Site Totals */}
      <div className="bg-white rounded-3xl border shadow-sm p-5">

        <h2 className="font-semibold mb-4">
          Top Site Expenses
        </h2>

        <div className="space-y-3">

          {topSites.map(
            ([site, amount]) => (
              <div
                key={site}
                className="flex justify-between border-b pb-2"
              >
                <span>
                  {site}
                </span>

                <span className="font-semibold">
                  ₹
                  {amount.toLocaleString()}
                </span>
              </div>
            )
          )}

        </div>

      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-3xl border shadow-sm p-5">

        <div className="grid md:grid-cols-2 gap-4">

          <div className="relative">

            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search expense..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full border rounded-2xl pl-11 pr-4 py-3"
            />

          </div>

          <select
            value={
              selectedDepartment
            }
            onChange={(e) =>
              setSelectedDepartment(
                e.target.value
              )
            }
            className="border rounded-2xl px-4 py-3"
          >
            {departments.map(
              (dept) => (
                <option
                  key={dept}
                >
                  {dept}
                </option>
              )
            )}
          </select>

        </div>

      </div>

      {/* Expense List */}
      <div className="space-y-5">

        {filteredExpenses.map(
          (expense) => (
            <div
              key={expense.id}
              className="bg-white rounded-3xl border shadow-sm p-5 flex flex-col lg:flex-row justify-between gap-4"
            >

             <div className="space-y-1">

  <h3 className="font-semibold text-lg text-gray-800">

    {expense.site}

    <span className="text-sm text-gray-500 font-normal ml-1">

      (
      {expense.invoiceNo
        ? expense.invoiceNo
        : expense.expenseId}
      )

    </span>

    <span className="text-sm text-gray-400 font-normal ml-2">
      - {expense.date}
    </span>

  </h3>

  <div className="flex flex-wrap gap-6 text-sm text-gray-600">

      {expense.spentBy && (
      <p>
        <span className="font-semibold">
          Spent By :
        </span>{" "}
        {expense.spentBy}
      </p>
    )}

    <p>
      <span className="font-semibold">
        Purpose :
      </span>{" "}
      {expense.description}
    </p>

    
  </div>

</div>
              <div className="flex items-center gap-4">

                <h2 className="font-bold text-xl">
                  ₹
                  {Number(
                    expense.amount
                  ).toLocaleString()}
                </h2>

                <button
                  onClick={() =>
                    handleEdit(
                      expense
                    )
                  }
                  className="p-3 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-200"
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() =>
                    setDeleteExpenseId(
                      expense.id
                    )
                  }
                  className="p-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200"
                >
                  <FaTrash />
                </button>

              </div>

            </div>
          )
        )}

      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-[30px] w-full max-w-xl p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-bold">
                {editId
                  ? "Edit Expense"
                  : "Add Expense"}
              </h2>

              <button
                onClick={
                  resetForm
                }
              >
                <FaTimes />
              </button>

            </div>

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 mb-4">
                {
                  errorMessage
                }
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4 mb-2">

  <div>
    <label className="text-sm font-medium mb-2 block">
      Expense Number
    </label>

    <input
      type="text"
      value={
        newExpense.expenseId
      }
      readOnly
      className="w-full border rounded-2xl px-4 py-3 bg-gray-100"
    />
  </div>

  <div>
    <label className="text-sm font-medium mb-2 block">
      Invoice Number
    </label>

    <input
      type="text"
      placeholder="Enter invoice no"
      value={
        newExpense.invoiceNo
      }
      onChange={(e) =>
        setNewExpense({
          ...newExpense,
          invoiceNo:
            e.target.value,
        })
      }
      className="w-full border rounded-2xl px-4 py-3"
    />
  </div>

</div>

<div>
  <label className="text-sm font-medium mb-2 block">
    Spent By
  </label>

  <input
    type="text"
    placeholder="Who spent the amount?"
    value={
      newExpense.spentBy
    }
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        spentBy:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />
</div>


            <div className="grid gap-5">

  <input
    type="date"
    value={newExpense.date}
    max={today}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        date: e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />

  <select
    value={newExpense.department}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        department:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  >
    {departments
      .filter(
        (d) => d !== "All"
      )
      .map((dept) => (
        <option key={dept}>
          {dept}
        </option>
      ))}
  </select>

  <input
    type="text"
    placeholder="Site Name"
    value={newExpense.site}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        site:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />

  <select
    value={newExpense.type}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        type:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  >
    {expenseTypes.map(
      (type) => (
        <option key={type}>
          {type}
        </option>
      )
    )}
  </select>

  <input
    type="text"
    placeholder="Description"
    value={
      newExpense.description
    }
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        description:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />

  




  <input
    type="number"
    placeholder="Amount"
    value={newExpense.amount}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        amount:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />

  <select
    value={newExpense.payment}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        payment:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  >
    <option>Cash</option>
    <option>UPI</option>
    <option>
      Bank Transfer
    </option>
  </select>

  <textarea
    placeholder="Remarks"
    value={
      newExpense.remarks
    }
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        remarks:
          e.target.value,
      })
    }
    className="w-full border rounded-2xl px-4 py-3"
  />

  <button
    onClick={
      handleSaveExpense
    }
    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-4 rounded-2xl font-semibold hover:scale-[1.01] transition-all"
  >
    {editId
      ? "Update Expense"
      : "Save Expense"}
  </button>

</div>

          </div>
        </div>
      )}

      {/* Delete Popup */}
      {deleteExpenseId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-[30px] p-6 w-full max-w-md shadow-xl">

            <h2 className="text-2xl font-bold">
              Delete Expense
            </h2>

            <p className="text-gray-500 mt-2">
              Are you sure you want
              to delete this
              expense?
            </p>

            <div className="flex gap-4 mt-6">

              <button
                onClick={() =>
                  setDeleteExpenseId(
                    null
                  )
                }
                className="flex-1 border py-3 rounded-2xl"
              >
                Cancel
              </button>

              <button
                onClick={
                  confirmDelete
                }
                className="flex-1 bg-red-500 text-white py-3 rounded-2xl"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};



export default Expenses;
            