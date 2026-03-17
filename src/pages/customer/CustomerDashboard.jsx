import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CustomerDashboard(){

 const navigate = useNavigate();

 const [total,setTotal] = useState(0);
 const [open,setOpen] = useState(0);
 const [resolved,setResolved] = useState(0);

 useEffect(()=>{

  const tickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTotal(tickets.length);

  setOpen(
   tickets.filter(t => t.status === "Assigned" || t.status === "In Progress").length
  );

  setResolved(
   tickets.filter(t => t.status === "Resolved").length
  );

 },[]);

 const cardStyle = {
  padding:"30px",
  color:"white",
  borderRadius:"8px",
  cursor:"pointer",
  textAlign:"center",
  width:"200px"
 };

 return(

  <div style={{padding:"20px"}}>

   <h2>Customer Dashboard</h2>

   <div style={{display:"flex",gap:"20px",marginTop:"20px"}}>

    <div
     style={{...cardStyle,background:"#1976d2"}}
     onClick={()=>navigate("/customer/my-tickets")}
    >
     <h3>{total}</h3>
     <p>Total Tickets</p>
    </div>

    <div
     style={{...cardStyle,background:"#f57c00"}}
     onClick={()=>navigate("/customer/my-tickets")}
    >
     <h3>{open}</h3>
     <p>Open Tickets</p>
    </div>

    <div
     style={{...cardStyle,background:"#388e3c"}}
     onClick={()=>navigate("/customer/my-tickets")}
    >
     <h3>{resolved}</h3>
     <p>Resolved Tickets</p>
    </div>

   </div>

  </div>

 );

}

export default CustomerDashboard;