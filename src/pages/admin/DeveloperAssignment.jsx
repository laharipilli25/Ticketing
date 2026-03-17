import { useEffect, useState } from "react";

function DeveloperAssignment(){

 const [tickets,setTickets] = useState([]);
 const [developers,setDevelopers] = useState([]);
 const [selectedDevelopers,setSelectedDevelopers] = useState({});

 useEffect(()=>{

  const storedTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTickets(storedTickets);

  const storedDevelopers =
   JSON.parse(localStorage.getItem("developers")) || [];

  setDevelopers(storedDevelopers);

 },[]);


 const handleSelectDeveloper = (ticketId,developerName)=>{

  setSelectedDevelopers({
   ...selectedDevelopers,
   [ticketId]:developerName
  });

 };


 const assignDeveloper = (ticketId)=>{

  const developerName = selectedDevelopers[ticketId];

  if(!developerName){
   alert("Please select a developer");
   return;
  }

  const updatedTickets = tickets.map(ticket =>

   ticket.id === ticketId
    ? {
       ...ticket,
       developer: developerName,
       assignedTo: developerName,
       status:"Assigned"
      }
    : ticket

  );

  setTickets(updatedTickets);

  localStorage.setItem("tickets",JSON.stringify(updatedTickets));

 };


 return(

  <div style={{
   padding:"30px",
   background:"#f4f6f9",
   minHeight:"100vh"
  }}>

   <h2 style={{marginBottom:"20px"}}>
    Developer Assignment
   </h2>

   <table style={{
    width:"100%",
    borderCollapse:"separate",
    borderSpacing:"0",
    background:"white"
   }}>

    <thead>

     <tr style={{
      background:"#0D47A1",
      color:"white"
     }}>

      <th style={{
       padding:"14px",
       textAlign:"left",
       borderTopLeftRadius:"12px"
      }}>
       Ticket ID
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left"
      }}>
       Customer
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left"
      }}>
       Issue Type
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left"
      }}>
       Priority
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left"
      }}>
       Assign Developer
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left"
      }}>
       Action
      </th>

      <th style={{
       padding:"14px",
       textAlign:"left",
       borderTopRightRadius:"12px"
      }}>
       Status
      </th>

     </tr>

    </thead>

    <tbody>

     {tickets.length === 0 ?(

      <tr>
       <td colSpan="7" style={{textAlign:"center",padding:"20px"}}>
        No Tickets Available
       </td>
      </tr>

     ): (

      tickets.map((ticket,index)=>(

       <tr
        key={index}
        style={{
         background:index % 2 === 0 ? "#f7f9fc" : "#ffffff"
        }}
       >

        <td style={{padding:"14px"}}>
         {index + 101}
        </td>

        <td style={{padding:"14px"}}>
         {ticket.name}
        </td>

        <td style={{padding:"14px"}}>
         {ticket.type}
        </td>

        <td style={{padding:"14px"}}>
         {ticket.priority}
        </td>

        <td style={{padding:"14px"}}>

         <select
          value={ticket.assignedTo || selectedDevelopers[ticket.id] || ""}
          onChange={(e)=>handleSelectDeveloper(ticket.id,e.target.value)}
          style={{
           padding:"6px",
           borderRadius:"6px",
           border:"1px solid #ccc"
          }}
         >

          <option value="">
           Select Developer
          </option>

          {developers.map((dev,index)=>(

           <option key={index} value={dev.name}>
            {dev.name}
           </option>

          ))}

         </select>

        </td>

        <td style={{padding:"14px"}}>

         <button
          onClick={()=>assignDeveloper(ticket.id)}
          style={{
           padding:"6px 14px",
           background:"#2E7D32",
           color:"white",
           border:"none",
           borderRadius:"8px",
           cursor:"pointer"
          }}
         >
          Assign
         </button>

        </td>

        <td style={{padding:"14px"}}>

         <span style={{
          padding:"4px 10px",
          borderRadius:"20px",
          background:
           ticket.status === "Assigned"
            ? "#90CAF9"
            : "#FFE082",
          fontWeight:"bold"
         }}>
          {ticket.status || "Open"}
         </span>

        </td>

       </tr>

      ))

     )}

    </tbody>

   </table>

  </div>

 );

}

export default DeveloperAssignment;