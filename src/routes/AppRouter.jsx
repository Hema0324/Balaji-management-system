import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Construction from "../pages/Construction/Construction";
import Fabrication from "../pages/Fabrication/Fabrication";
import HollowBlocks from "../pages/HollowBlocks/HollowBlocks";
import Shuttering from "../pages/Shuttering/Shuttering";
import BarBinding from "../pages/BarBinding/BarBinding";
import Attendance from "../pages/Attendance/Attendance";
import Expenses from "../pages/Expenses/Expenses";
import Inventory from "../pages/Inventory/Inventory";
import Vehicles from "../pages/Vehicles/Vehicles";
import Quotations from "../pages/Quotations/Quotations";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import ExpenseReports from "../pages/ExpenseReports/ExpenseReports";
import Workers from "../pages/Workers/Workers";
import Salary from "../pages/Salary/Salary"

import AdminLayout from "../layouts/AdminLayout";

const AppRouter = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<AdminLayout />}
        >

          <Route
            index
            element={<Dashboard />}
          />

        </Route>

        <Route
          path="/construction"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Construction />}
          />
        </Route>

        <Route
          path="/fabrication"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Fabrication />}
          />
        </Route>

        <Route
          path="/hollow-blocks"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<HollowBlocks />}
          />
        </Route>

        <Route
          path="/shuttering"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Shuttering />}
          />
        </Route>

        <Route
          path="/bar-binding"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<BarBinding />}
          />
        </Route>

        <Route
          path="/attendance"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Attendance />}
          />
        </Route>

        <Route
          path="workers"
          element={<Workers />}
        />
       

        <Route
          path="/expenses"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Expenses />}
          />
        </Route>

         <Route
            path="expense-reports"
            element={
              <ExpenseReports />
            }
          />
          <Route
  path="/salary"
  element={<Salary />}
/>
          


        <Route
          path="/inventory"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Inventory />}
          />
        </Route>

        <Route
          path="/vehicles"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Vehicles />}
          />
        </Route>

        <Route
          path="/quotations"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Quotations />}
          />
        </Route>

        <Route
          path="/reports"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Reports />}
          />
        </Route>

        

        <Route
          path="/settings"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Settings />}
          />
          

         
        </Route>

        
      </Routes>

    </BrowserRouter>
  );
};

export default AppRouter;