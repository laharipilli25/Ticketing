import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TicketManagement(){

 const [tickets,setTickets] = useState([]);
 const [selectedTicket,setSelectedTicket] = useState(null);

 const navigate = useNavigate();

 useEffect(()=>{

  const storedTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTickets(storedTickets);

 },[]);


 const handleView = (ticket)=>{
  setSelectedTicket(ticket);
 };

 const handleBack = ()=>{
  setSelectedTicket(null);
 };

 const handleAssign = (ticket,index)=>{

  const updatedTickets = [...tickets];

  updatedTickets[index].status = "Assigned";

  localStorage.setItem("tickets", JSON.stringify(updatedTickets));

  setTickets(updatedTickets);

  navigate("/admin/developers", { state: updatedTickets[index] });

 };


 return(

 <div style={{
  padding:"30px",
  background:"#f4f6f9",
  minHeight:"100vh"
 }}>

 <h2 style={{marginBottom:"20px"}}>
  Ticket Management
 </h2>

 {selectedTicket ? (

 <div style={{
  background:"white",
  padding:"25px",
  borderRadius:"12px",
  boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
  width:"450px"
 }}>

 <h3>Ticket Details</h3>

 <p><b>Ticket ID:</b> {101 + tickets.indexOf(selectedTicket)}</p>
 <p><b>Customer:</b> {selectedTicket.name}</p>
 <p><b>Email:</b> {selectedTicket.email}</p>
 <p><b>Type:</b> {selectedTicket.type}</p>
 <p><b>Priority:</b> {selectedTicket.priority}</p>
 <p><b>Description:</b> {selectedTicket.description}</p>
 <p><b>Status:</b> {selectedTicket.status}</p>

 <button
  onClick={handleBack}
  style={{
   marginTop:"20px",
   padding:"8px 18px",
   background:"#1976D2",
   color:"white",
   border:"none",
   borderRadius:"8px",
   cursor:"pointer"
  }}
 >
  Back
 </button>

 </div>

 ) : (

 <div
 style={{
  borderRadius:"12px",
  overflow:"hidden",
  boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
  background:"white"
 }}
 >

 <table
  style={{
   width:"100%",
   borderCollapse:"collapse"
  }}
 >

 <thead>

 <tr style={{
  background:"#0D47A1",
  color:"white"
 }}>

 <th style={thStyle}>Ticket ID</th>
 <th style={thStyle}>Customer</th>
 <th style={thStyle}>Email</th>
 <th style={thStyle}>Type</th>
 <th style={thStyle}>Priority</th>
 <th style={thStyle}>Description</th>
 <th style={thStyle}>Status</th>
 <th style={thStyle}>Action</th>

 </tr>

 </thead>

 <tbody>

 {tickets.length === 0 ? (

 <tr>
 <td colSpan="8" style={{textAlign:"center",padding:"20px"}}>
 No Tickets Available
 </td>
 </tr>

 ) : (

 tickets.map((ticket,index)=>(

 <tr
 key={index}
 style={{
  background:index % 2 === 0 ? "#f7f9fc" : "#ffffff"
 }}
 >

 <td style={tdStyle}>{101 + index}</td>
 <td style={tdStyle}>{ticket.name}</td>
 <td style={tdStyle}>{ticket.email}</td>
 <td style={tdStyle}>{ticket.type}</td>
 <td style={tdStyle}>{ticket.priority}</td>

 <td style={{
  ...tdStyle,
  maxWidth:"200px",
  overflow:"hidden",
  textOverflow:"ellipsis",
  whiteSpace:"nowrap"
 }}>
 {ticket.description}
 </td>

 <td style={tdStyle}>

 <span style={{
  padding:"5px 12px",
  borderRadius:"20px",
  fontWeight:"bold",
  background:
   ticket.status === "Pending" ? "#FFE082" :
   ticket.status === "Assigned" ? "#90CAF9" :
   ticket.status === "In Progress" ? "#A5D6A7" :
   "#CE93D8"
 }}>
 {ticket.status}
 </span>

 </td>

 <td style={tdStyle}>

 <div style={{
  display:"flex",
  gap:"8px"
 }}>

 <button
 onClick={()=>handleView(ticket)}
 style={{
  padding:"6px 14px",
  background:"#1976D2",
  color:"white",
  border:"none",
  borderRadius:"6px",
  cursor:"pointer"
 }}
 >
 View
 </button>

 <button
 onClick={()=>handleAssign(ticket,index)}
 style={{
  padding:"6px 14px",
  background:"#2E7D32",
  color:"white",
  border:"none",
  borderRadius:"6px",
  cursor:"pointer"
 }}
 >
 Assign
 </button>

 </div>

 </td>

 </tr>

 ))

 )}

 </tbody>

 </table>

 </div>

 )}

 </div>

 );

}

const thStyle = {
 padding:"14px",
 textAlign:"left"
};

const tdStyle = {
 padding:"14px",
 color:"black"
};

export default TicketManagement;