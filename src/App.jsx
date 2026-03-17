import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import MainLayout from "./layouts/MainLayout";

/* ADMIN PAGES */
import Dashboard from "./pages/admin/Dashboard";
import TicketManagement from "./pages/admin/TicketManagement";
import DeveloperAssignment from "./pages/admin/DeveloperAssignment";
import DeveloperLogins from "./pages/admin/DeveloperLogins";
import Reports from "./pages/admin/Reports";
import CustomerLogins from "./pages/admin/CustomerLogins";
/* CUSTOMER PAGES */
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CreateTicket from "./pages/customer/CreateTicket";
import MyTickets from "./pages/customer/MyTickets";

/* DEVELOPER PAGES */
import DeveloperDashboard from "./pages/developer/DeveloperDashboard";
import AssignedTickets from "./pages/developer/AssignedTickets";
import WorkProgress from "./pages/developer/Updatedstatus";


function App() {

 return (

  <Routes>

   <Route path="/" element={<Login />} />

   {/* ADMIN */}
   <Route path="/admin" element={<MainLayout role="admin" />}>

     <Route path="dashboard" element={<Dashboard />} />
     <Route path="tickets" element={<TicketManagement />} />
     <Route path="developers" element={<DeveloperAssignment />} />
     <Route path="devlogins" element={<DeveloperLogins />} />
     <Route path="reports" element={<Reports />} />
     <Route path="customerlogins" element={<CustomerLogins />} />

   </Route>

   {/* CUSTOMER */}
   <Route path="/customer" element={<MainLayout role="customer" />}>

     <Route path="dashboard" element={<CustomerDashboard />} />
     <Route path="create-ticket" element={<CreateTicket />} />
     <Route path="my-tickets" element={<MyTickets />} />
    

   </Route>

   {/* DEVELOPER */}
   <Route path="/developer" element={<MainLayout role="developer" />}>

     <Route path="dashboard" element={<DeveloperDashboard />} />
     <Route path="assigned" element={<AssignedTickets />} />
     <Route path="progress" element={<WorkProgress />} />

   </Route>

  </Routes>

 );

}

export default App;