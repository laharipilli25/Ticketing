import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard(){

 const [tickets,setTickets] = useState([]);
 const navigate = useNavigate();

 useEffect(()=>{

  const storedTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTickets(storedTickets);

 },[]);

 const total = tickets.length;

 const Pending =
  tickets.filter(t => t.status === "Pending").length;

 const progress =
  tickets.filter(t => t.status === "In Progress").length;

 const resolved =
  tickets.filter(t => t.status === "Resolved").length;

 const goToTickets = () => {
  navigate("/admin/tickets");
 };

 return(

  <div style={{padding:"20px"}}>

   <h2 style={{marginBottom:"25px"}}>Admin Dashboard</h2>

   {/* Cards Container */}

   <div style={{
    display:"flex",
    justifyContent:"space-between",
    gap:"15px"
   }}>

    {/* Total Tickets */}

    <div
     onClick={goToTickets}
     style={{
      background:"#3B82F6",
      padding:"15px",
      borderRadius:"10px",
      width:"180px",
      textAlign:"center",
      cursor:"pointer",
      boxShadow:"0 4px 10px rgba(0,0,0,0.2)"
     }}
    >
     <h4 style={{color:"black"}}>Total Tickets</h4>
     <h2 style={{color:"black"}}>{total}</h2>
    </div>


    {/* Open */}

    <div
     onClick={goToTickets}
     style={{
      background:"#F59E0B",
      padding:"15px",
      borderRadius:"10px",
      width:"180px",
      textAlign:"center",
      cursor:"pointer",
      boxShadow:"0 4px 10px rgba(0,0,0,0.2)"
     }}
    >
     <h4 style={{color:"black"}}>Pending</h4>
     <h2 style={{color:"black"}}>{Pending}</h2>
    </div>


    {/* In Progress */}

    <div
     onClick={goToTickets}
     style={{
      background:"#8B5CF6",
      padding:"15px",
      borderRadius:"10px",
      width:"180px",
      textAlign:"center",
      cursor:"pointer",
      boxShadow:"0 4px 10px rgba(0,0,0,0.2)"
     }}
    >
     <h4 style={{color:"black"}}>In Progress</h4>
     <h2 style={{color:"black"}}>{progress}</h2>
    </div>


    {/* Resolved */}

    <div
     onClick={goToTickets}
     style={{
      background:"#10B981",
      padding:"15px",
      borderRadius:"10px",
      width:"180px",
      textAlign:"center",
      cursor:"pointer",
      boxShadow:"0 4px 10px rgba(0,0,0,0.2)"
     }}
    >
     <h4 style={{color:"black"}}>Resolved</h4>
     <h2 style={{color:"black"}}>{resolved}</h2>
    </div>

   </div>

  </div>

 );

}

export default Dashboard;