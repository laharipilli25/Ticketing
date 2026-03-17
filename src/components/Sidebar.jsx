import { Link } from "react-router-dom";
import {
 LayoutDashboard,
 Ticket,
 Users,
 BarChart,
 ClipboardList,
 PlusCircle,
 UserCog,
 User,
 Code,
 UserPlus
} from "lucide-react";

function Sidebar({ role }) {

 const roleTitles = {
  admin: { title: "Admin", icon: <UserCog size={30} color="#FFD700"/> },
  customer: { title: "Customer", icon: <User size={30} color="#00E5FF"/> },
  developer: { title: "Developer", icon: <Code size={30} color="#00FF9C"/> }
 };

 const menus = {

  /* ADMIN MENU */

  admin: [
   { name:"Dashboard", icon:<LayoutDashboard size={18} color="#4CAF50"/>, path:"/admin/dashboard"},
   { name:"Ticket Management", icon:<Ticket size={18} color="#FF9800"/>, path:"/admin/tickets"},
   { name:"Developer Assignment", icon:<Users size={18} color="#03A9F4"/>, path:"/admin/developers"},
   { name:"Developer Logins", icon:<UserPlus size={18} color="#00BCD4"/>, path:"/admin/devlogins"},
   { name:"Reports & Analytics", icon:<BarChart size={18} color="#9C27B0"/>, path:"/admin/reports"},
   { name:"Customer Logins", icon:<UserPlus size={18} color="#00BCD4"/>, path:"/admin/customerlogins"},
  ],

  /* CUSTOMER MENU */

  customer: [
   { name:"Dashboard", icon:<LayoutDashboard size={18} color="#4CAF50"/>, path:"/customer/dashboard"},
   { name:"Create Ticket", icon:<PlusCircle size={18} color="#00E676"/>, path:"/customer/create-ticket"},
   { name:"My Tickets", icon:<Ticket size={18} color="#FFC107"/>, path:"/customer/my-tickets"},
   
  ],

  /* DEVELOPER MENU */

  developer: [
   { name:"Dashboard", icon:<LayoutDashboard size={18} color="#4CAF50"/>, path:"/developer/dashboard"},
   { name:"Assigned Tickets", icon:<ClipboardList size={18} color="#40C4FF"/>, path:"/developer/assigned"},
   { name:"Work In Progress", icon:<Ticket size={18} color="#FF9100"/>, path:"/developer/progress"},
  ]

 };

 return (

  <div style={{
   width:"240px",
   background:"linear-gradient(180deg,#0F1F3D,#162A52)",
   color:"white",
   minHeight:"100vh",
   padding:"20px"
  }}>

   {/* ROLE TITLE */}

   <div style={{
    display:"flex",
    alignItems:"center",
    gap:"10px",
    marginBottom:"30px",
    fontSize:"26px",
    fontWeight:"bold"
   }}>
    {roleTitles[role].icon}
    {roleTitles[role].title}
   </div>

   {/* MENU ITEMS */}

   {menus[role].map((item,index)=>(

    <p key={index}>

     <Link
      to={item.path}
      style={{
       color:"white",
       textDecoration:"none",
       display:"flex",
       gap:"12px",
       alignItems:"center",
       padding:"10px 8px",
       borderRadius:"6px",
       fontWeight:"bold"
      }}
     >
      {item.icon} {item.name}
     </Link>

    </p>

   ))}

  </div>

 );

}

export default Sidebar;