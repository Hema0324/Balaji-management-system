import {
  FaHome,
  FaBuilding,
  FaIndustry,
  FaCube,
  FaTools,
  FaLink,
  FaUsers,
  FaMoneyBillWave,
  FaBoxes,
  FaTruck,
  FaFileInvoice,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Construction",
      path: "/construction",
      icon: <FaBuilding />,
    },
    {
      name: "Fabrication",
      path: "/fabrication",
      icon: <FaIndustry />,
    },
    {
      name: "Hollow Blocks",
      path: "/hollow-blocks",
      icon: <FaCube />,
    },
    {
      name: "Shuttering",
      path: "/shuttering",
      icon: <FaTools />,
    },
    {
      name: "Bar Binding",
      path: "/bar-binding",
      icon: <FaLink />,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: <FaUsers />,
    },
    {
      name: "Expenses",
      path: "/expenses",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Inventory",
      path: "/inventory",
      icon: <FaBoxes />,
    },
    {
      name: "Vehicles",
      path: "/vehicles",
      icon: <FaTruck />,
    },
    {
      name: "Quotations",
      path: "/quotations",
      icon: <FaFileInvoice />,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
    {
      name: "Workers",
      path: "/workers",
      icon: <FaUsers />,
    },
   {
  name: "Expense Reports",
  path: "/expense-reports",
  icon: <FaChartBar />,
},
  {
  name: "Salary",
  path: "/Salary",
  icon: <FaChartBar />,
},
  ];

  return (
    <div className="hidden lg:flex w-72 bg-[#181818] min-h-screen text-white flex-col p-6">

      {/* Logo */}
      <div className="mb-10">

        <h1 className="text-2xl font-bold">
          Balaji & Co
        </h1>

        <p className="text-yellow-500 text-sm mt-1">
          Management System
        </p>

      </div>

      {/* Menu */}
      <div className="flex flex-col gap-2">

        {menuItems.map(
          (item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({
                isActive,
              }) =>
                `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${
                  isActive
                    ? "bg-yellow-500 text-black font-semibold"
                    : "hover:bg-white/10 text-gray-300"
                }`
              }
            >
              <span className="text-lg">
                {item.icon}
              </span>

              <span>
                {item.name}
              </span>

            </NavLink>
          )
        )}

      </div>

    </div>
  );
};

export default Sidebar;