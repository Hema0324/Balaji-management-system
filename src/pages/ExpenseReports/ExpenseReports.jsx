import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ExpenseReports = () => {
  const today = new Date()
    .toISOString()
    .split("T")[0];

  const yesterday = new Date(
    Date.now() - 86400000
  )
    .toISOString()
    .split("T")[0];

  const [reportType, setReportType] =
    useState("Today");

  const [customDate, setCustomDate] =
    useState(today);

  const [fromDate, setFromDate] =
    useState(today);

  const [toDate, setToDate] =
    useState(today);

  const [
    selectedDepartment,
    setSelectedDepartment,
  ] = useState("All");

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");

  const expenses =
    JSON.parse(
      localStorage.getItem(
        "expenses"
      )
    ) || [];

  const weekStart =
    new Date();
  weekStart.setDate(
    weekStart.getDate() - 7
  );

  const filteredExpenses =
    expenses.filter(
      (expense) => {
        let dateMatch =
          true;

        if (
          reportType ===
          "Today"
        ) {
          dateMatch =
            expense.date ===
            today;
        }

        if (
          reportType ===
          "Yesterday"
        ) {
          dateMatch =
            expense.date ===
            yesterday;
        }

        if (
          reportType ===
          "This Week"
        ) {
          dateMatch =
            new Date(
              expense.date
            ) >= weekStart;
        }

        if (
          reportType ===
          "This Month"
        ) {
          dateMatch =
            expense.date.startsWith(
              today.slice(0, 7)
            );
        }

        if (
          reportType ===
          "Custom Date"
        ) {
          dateMatch =
            expense.date ===
            customDate;
        }

        if (
          reportType ===
          "Date Range"
        ) {
          dateMatch =
            expense.date >=
              fromDate &&
            expense.date <=
              toDate;
        }

        const departmentMatch =
          selectedDepartment ===
            "All" ||
          expense.department ===
            selectedDepartment;

        const categoryMatch =
          selectedCategory ===
            "All" ||
          expense.type ===
            selectedCategory;

        return (
          dateMatch &&
          departmentMatch &&
          categoryMatch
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

  const departmentTotals =
    Object.entries(
      filteredExpenses.reduce(
        (acc, curr) => {
          acc[
            curr.department
          ] =
            (acc[
              curr.department
            ] || 0) +
            Number(
              curr.amount
            );

          return acc;
        },
        {}
      )
    );

  const siteTotals =
    Object.entries(
      filteredExpenses.reduce(
        (acc, curr) => {
          acc[curr.site] =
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
    );

  const categoryTotals =
    Object.entries(
      filteredExpenses.reduce(
        (acc, curr) => {
          acc[curr.type] =
            (acc[
              curr.type
            ] || 0) +
            Number(
              curr.amount
            );

          return acc;
        },
        {}
      )
    );

  const exportPDF = () => {
  const doc =
    new jsPDF();

  doc.setFontSize(20);
  doc.text(
    "BALAJI & CO",
    14,
    20
  );

  doc.setFontSize(14);
  doc.text(
    "Expense Report",
    14,
    30
  );

  doc.setFontSize(11);

  doc.text(
    `Report Type: ${reportType}`,
    14,
    40
  );

  doc.text(
    `Generated On: ${today}`,
    14,
    48
  );

  doc.text(
    `Total Expense: ₹${totalExpense.toLocaleString()}`,
    14,
    58
  );

  /* Detailed Expenses */
  autoTable(doc, {
    startY: 70,

    head: [[
      "Date",
      "Description",
      "Site",
      "Category",
      "Amount",
    ]],

    body:
      filteredExpenses.map(
        (
          expense
        ) => [
          expense.date,
          expense.description,
          expense.site,
          expense.type,
          `₹${Number(
            expense.amount
          ).toLocaleString()}`,
        ]
      ),
  });

  /* Department Totals */
  autoTable(doc, {
    startY:
      doc.lastAutoTable
        .finalY + 10,

    head: [[
      "Department",
      "Amount",
    ]],

    body:
      departmentTotals.map(
        ([
          department,
          amount,
        ]) => [
          department,
          `₹${amount.toLocaleString()}`,
        ]
      ),
  });

  /* Site Totals */
  autoTable(doc, {
    startY:
      doc.lastAutoTable
        .finalY + 10,

    head: [[
      "Site",
      "Amount",
    ]],

    body:
      siteTotals.map(
        ([
          site,
          amount,
        ]) => [
          site,
          `₹${amount.toLocaleString()}`,
        ]
      ),
  });

  
     doc.save(
      `Expense_Report_${today}.pdf`
    );
  };

  const exportExcel = () => {
  const reportData =
    filteredExpenses.map(
      (expense) => ({
        Date:
          expense.date,

        Description:
          expense.description,

        Site:
          expense.site,

        Department:
          expense.department,

        Category:
          expense.type,

        Payment:
          expense.payment,

        Amount:
          Number(
            expense.amount
          ),

        Remarks:
          expense.remarks ||
          "",
      })
    );

  const worksheet =
    XLSX.utils.json_to_sheet(
      reportData
    );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Expense Report"
  );

  const excelBuffer =
    XLSX.write(
      workbook,
      {
        bookType:
          "xlsx",
        type:
          "array",
      }
    );

  const fileData =
    new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      }
    );

  saveAs(
    fileData,
    `Expense_Report_${today}.xlsx`
  );
};

  return (
    <div className="space-y-5">

      {/* Header */}
   

      {/* Filters */}
      <div className="bg-white rounded-2xl p-5 border shadow-sm space-y-4">

        <div className="flex flex-wrap gap-3">

          {[
            "Today",
            "Yesterday",
            "This Week",
            "This Month",
            "Custom Date",
            "Date Range",
          ].map((type) => (
            <button
              key={type}
              onClick={() =>
                setReportType(
                  type
                )
              }
              className={`px-4 py-2 rounded-xl text-sm ${
                reportType ===
                type
                  ? "bg-yellow-500"
                  : "bg-gray-100"
              }`}
            >
              {type}
            </button>
          ))}

        </div>

        {reportType ===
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
            className="border rounded-xl px-4 py-3"
          />
        )}

        {reportType ===
          "Date Range" && (
          <div className="grid md:grid-cols-2 gap-4">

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
              className="border rounded-xl px-4 py-3"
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
              className="border rounded-xl px-4 py-3"
            />

          </div>
        )}

      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-white rounded-2xl p-5 border shadow-sm">
          <p className="text-sm text-gray-500">
            Total Expense
          </p>
          <h2 className="text-2xl font-bold mt-2">
            ₹
            {totalExpense.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 border shadow-sm">
          <p className="text-sm text-gray-500">
            Departments
          </p>
          <h2 className="text-2xl font-bold mt-2">
            {
              departmentTotals.length
            }
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-5 border shadow-sm">
          <p className="text-sm text-gray-500">
            Sites
          </p>
          <h2 className="text-2xl font-bold mt-2">
            {
              siteTotals.length
            }
          </h2>
        </div>

      </div>

      {/* Department Totals */}
      <div className="bg-white rounded-2xl p-5 border shadow-sm">

        <h2 className="font-semibold mb-4">
          Department Totals
        </h2>

        <div className="space-y-3">
          {departmentTotals.map(
            ([
              department,
              amount,
            ]) => (
              <div
                key={
                  department
                }
                className="flex justify-between"
              >
                <span>
                  {
                    department
                  }
                </span>

                <span className="font-medium">
                  ₹
                  {amount.toLocaleString()}
                </span>
              </div>
            )
          )}
        </div>

      </div>

      {/* Site Totals */}
      <div className="bg-white rounded-2xl p-5 border shadow-sm">

        <h2 className="font-semibold mb-4">
          Site Totals
        </h2>

        <div className="space-y-3">
          {siteTotals.map(
            ([
              site,
              amount,
            ]) => (
              <div
                key={site}
                className="flex justify-between"
              >
                <span>
                  {site}
                </span>

                <span className="font-medium">
                  ₹
                  {amount.toLocaleString()}
                </span>
              </div>
            )
          )}
        </div>

      </div>

      {/* Category Totals */}
      <div className="bg-white rounded-2xl p-5 border shadow-sm">

        <h2 className="font-semibold mb-4">
          Category Totals
        </h2>

        <div className="space-y-3">
          {categoryTotals.map(
            ([
              category,
              amount,
            ]) => (
              <div
                key={
                  category
                }
                className="flex justify-between"
              >
                <span>
                  {
                    category
                  }
                </span>

                <span className="font-medium">
                  ₹
                  {amount.toLocaleString()}
                </span>
              </div>
            )
          )}
        </div>

      </div>
      <div className="sticky bottom-0 bg-white border-t pt-5 mt-6">

  <div className="flex justify-end gap-4">

    <button
      onClick={exportPDF}
      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-md hover:scale-105 transition-all duration-200 flex items-center gap-2"
    >
      📄 Export PDF
    </button>

    <button
      onClick={exportExcel}
      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold shadow-md hover:scale-105 transition-all duration-200 flex items-center gap-2"
    >
      📊 Export Excel
    </button>

  </div>

</div>

    </div>
    
  );
};

export default ExpenseReports;