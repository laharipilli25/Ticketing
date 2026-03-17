import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DeveloperDashboard(){

 const navigate = useNavigate();

 const [assigned,setAssigned] = useState(0);
 const [progress,setProgress] = useState(0);
 const [resolved,setResolved] = useState(0);

 useEffect(()=>{

  const loggedDeveloper =
   localStorage.getItem("loggedDeveloper");

  const tickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  const devTickets =
   tickets.filter(t => t.assignedTo === loggedDeveloper);

  setAssigned(
   devTickets.filter(t => t.status === "Assigned").length
  );

  setProgress(
   devTickets.filter(t => t.status === "In Progress").length
  );

  setResolved(
   devTickets.filter(t => t.status === "Resolved").length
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

   <h2>Developer Dashboard</h2>

   <div style={{display:"flex",gap:"20px",marginTop:"20px"}}>

    <div
     style={{...cardStyle,background:"#1976d2"}}
     onClick={()=>navigate("/developer/assigned")}
    >
     <h3>{assigned}</h3>
     <p>Assigned Tickets</p>
    </div>

    <div
     style={{...cardStyle,background:"#f57c00"}}
     onClick={()=>navigate("/developer/progress")}
    >
     <h3>{progress}</h3>
     <p>Work In Progress</p>
    </div>

    <div
     style={{...cardStyle,background:"#388e3c"}}
     onClick={()=>navigate("/developer/resolution")}
    >
     <h3>{resolved}</h3>
     <p>Resolved Tickets</p>
    </div>

   </div>

  </div>

 );

}

export default DeveloperDashboard;