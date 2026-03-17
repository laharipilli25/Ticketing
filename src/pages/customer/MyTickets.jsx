import { useEffect, useState } from "react";

function MyTickets(){

 const [tickets,setTickets] = useState([]);
 const [editingTicket,setEditingTicket] = useState(null);
 const [displayId,setDisplayId] = useState(null);

 useEffect(()=>{

  const storedTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTickets(storedTickets);

 },[]);


 // DELETE TICKET
 const deleteTicket = (id) => {

  const updated =
   tickets.filter(ticket => ticket.id !== id);

  setTickets(updated);

  localStorage.setItem("tickets",JSON.stringify(updated));

 };


 // OPEN EDIT PAGE
 const openEdit = (ticket,index) => {

  setEditingTicket(ticket);

  setDisplayId(101 + index);

 };


 // HANDLE INPUT CHANGE
 const handleChange = (e) => {

  const {name,value} = e.target;

  setEditingTicket({
   ...editingTicket,
   [name]:value
  });

 };


 // SAVE EDIT
 const saveTicket = () => {

  const updatedTickets = tickets.map(ticket =>
   ticket.id === editingTicket.id
    ? editingTicket
    : ticket
  );

  setTickets(updatedTickets);

  localStorage.setItem("tickets",JSON.stringify(updatedTickets));

  alert("Ticket Updated Successfully");

  setEditingTicket(null);

 };


 const goBack = () => {

  setEditingTicket(null);

 };


 // EDIT PAGE
 if(editingTicket){

  return(

   <div style={{padding:"20px"}}>

    <h2>Edit Ticket</h2>

    <p><b>Ticket ID:</b> {displayId}</p>

    <label>Name</label>

    <input
     name="name"
     value={editingTicket.name}
     onChange={handleChange}
     style={{
      width:"100%",
      padding:"8px",
      borderRadius:"6px",
      border:"1px solid #ccc"
     }}
    />

    <br/><br/>

    <label>Email</label>

    <input
     name="email"
     value={editingTicket.email}
     onChange={handleChange}
     style={{
      width:"100%",
      padding:"8px",
      borderRadius:"6px",
      border:"1px solid #ccc"
     }}
    />

    <br/><br/>

    <label>Type</label>

    <input
     name="type"
     value={editingTicket.type}
     onChange={handleChange}
     style={{
      width:"100%",
      padding:"8px",
      borderRadius:"6px",
      border:"1px solid #ccc"
     }}
    />

    <br/><br/>

    <label>Description</label>

    <textarea
     name="description"
     value={editingTicket.description}
     onChange={handleChange}
     style={{
      width:"100%",
      height:"100px",
      borderRadius:"6px",
      border:"1px solid #ccc",
      padding:"8px"
     }}
    />

    <br/><br/>

    <button
     onClick={saveTicket}
     style={{
      background:"green",
      color:"white",
      border:"none",
      padding:"10px 15px",
      marginRight:"10px",
      borderRadius:"6px"
     }}
    >
     Save
    </button>

    <button
     onClick={goBack}
     style={{
      background:"gray",
      color:"white",
      border:"none",
      padding:"10px 15px",
      borderRadius:"6px"
     }}
    >
     Back
    </button>

   </div>

  );

 }


 // MY TICKETS TABLE
 return(

  <div style={{padding:"20px"}}>

   <h2 style={{marginBottom:"20px"}}>My Tickets</h2>

   {tickets.length===0 && <p>No tickets created</p>}

   {tickets.length>0 && (

    <table
     style={{
      width:"100%",
      borderCollapse:"separate",
      borderSpacing:"0 10px",
      background:"white",
      borderRadius:"10px",
      padding:"10px",
      boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
     }}
    >

     <thead>

      <tr style={{background:"#0D47A1",color:"white"}}>

       <th style={{padding:"12px"}}>Ticket ID</th>
       <th style={{padding:"12px"}}>Name</th>
       <th style={{padding:"12px"}}>Email</th>
       <th style={{padding:"12px"}}>Type</th>
       <th style={{padding:"12px"}}>Priority</th>
       <th style={{padding:"12px"}}>Description</th>
       <th style={{padding:"12px"}}>Status</th>
       <th style={{padding:"12px"}}>Actions</th>

      </tr>

     </thead>

     <tbody>

      {tickets.map((ticket,index)=>(

       <tr
        key={ticket.id}
        style={{
         background:"#f9f9f9",
         borderRadius:"8px"
        }}
       >

        <td style={{padding:"10px"}}>{101 + index}</td>
        <td style={{padding:"10px"}}>{ticket.name}</td>
        <td style={{padding:"10px"}}>{ticket.email}</td>
        <td style={{padding:"10px"}}>{ticket.type}</td>
        <td style={{padding:"10px"}}>{ticket.priority}</td>
        <td style={{padding:"10px"}}>{ticket.description}</td>
        <td style={{padding:"10px"}}>{ticket.status}</td>

        <td style={{padding:"10px"}}>

         <button
          onClick={()=>openEdit(ticket,index)}
          style={{
           background:"#1976D2",
           color:"white",
           border:"none",
           padding:"6px 12px",
           marginRight:"6px",
           borderRadius:"6px",
           cursor:"pointer"
          }}
         >
          Edit
         </button>

         <button
          onClick={()=>deleteTicket(ticket.id)}
          style={{
           background:"red",
           color:"white",
           border:"none",
           padding:"6px 12px",
           borderRadius:"6px",
           cursor:"pointer"
          }}
         >
          Delete
         </button>

        </td>

       </tr>

      ))}

     </tbody>

    </table>

   )}

  </div>

 );

}

export default MyTickets;