import { useState, useEffect } from "react";

function CreateTicket(){

 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [type,setType] = useState("");
 const [priority,setPriority] = useState("");
 const [sla,setSla] = useState("");
 const [estimatedDays,setEstimatedDays] = useState("");
 const [description,setDescription] = useState("");

 useEffect(()=>{

  const customer = JSON.parse(localStorage.getItem("loggedCustomer"));

  if(customer){
   setName(customer.name);
   setEmail(customer.email);
  }

 },[]);

 const handleTypeChange = (value) => {

  setType(value);
  setPriority("");
  setSla("");
  setEstimatedDays("");

  if(value === "Incident"){
   setSla("Based on Priority");
  }

 };

 const handlePriorityChange = (value) => {

  setPriority(value);

  if(value === "P1 - Critical") setSla("4 Hours");
  if(value === "P2 - High") setSla("8 Hours");
  if(value === "P3 - Medium") setSla("24 Hours");

 };

 const submitTicket = () => {

  if(!name || !email || !type || !description){
   alert("Please fill all fields");
   return;
  }

  const ticket = {
   id: Date.now(),
   name,
   email,
   type,
   priority,
   sla,
   estimatedDays,
   description,
   status:"Open"
  };

  const existingTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  existingTickets.push(ticket);

  localStorage.setItem("tickets",JSON.stringify(existingTickets));

  alert("Ticket Created Successfully");

  setType("");
  setPriority("");
  setSla("");
  setEstimatedDays("");
  setDescription("");

 };

 const inputStyle={
  width:"100%",
  padding:"10px",
  border:"1px solid #ccc",
  borderRadius:"6px"
 };

 const labelStyle={
  display:"block",
  marginBottom:"8px",
  fontWeight:"bold"
 };

 return(

 <div style={{padding:"30px",display:"flex",justifyContent:"center"}}>

 <div style={{
  width:"800px",
  background:"white",
  padding:"25px",
  borderRadius:"10px",
  boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
 }}>

 <h2 style={{marginBottom:"25px"}}>Create Ticket</h2>

 <div style={{
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"25px"
 }}>

 <div>
  <label style={labelStyle}>Requester Name</label>
  <input value={name} readOnly style={inputStyle}/>
 </div>

 <div>
  <label style={labelStyle}>Contact Email</label>
  <input value={email} readOnly style={inputStyle}/>
 </div>

 <div>
  <label style={labelStyle}>Ticket Category</label>
  <select
   value={type}
   onChange={(e)=>handleTypeChange(e.target.value)}
   style={inputStyle}
  >
   <option value="">Select Category</option>
   <option value="Incident">Incident</option>
   <option value="Request">Request</option>
  </select>
 </div>

 {type === "Incident" && (
 <>
 <div>
  <label style={labelStyle}>Priority Level</label>
  <select
   value={priority}
   onChange={(e)=>handlePriorityChange(e.target.value)}
   style={inputStyle}
  >
   <option value="">Select Priority</option>
   <option>P1 - Critical</option>
   <option>P2 - High</option>
   <option>P3 - Medium</option>
  </select>
 </div>

 <div>
  <label style={labelStyle}>SLA Time</label>
  <input value={sla} readOnly style={inputStyle}/>
 </div>
 </>
 )}

 </div>

 <div style={{marginTop:"20px"}}>

 <label style={labelStyle}>Issue Details</label>

 <textarea
  value={description}
  onChange={(e)=>setDescription(e.target.value)}
  style={{
   width:"100%",
   height:"80px",
   padding:"10px",
   border:"1px solid #ccc",
   borderRadius:"6px"
  }}
 />

 </div>

 <button
  onClick={submitTicket}
  style={{
   marginTop:"25px",
   width:"100%",
   background:"#0D47A1",
   color:"white",
   padding:"12px",
   border:"none",
   borderRadius:"6px"
  }}
 >
  Submit Ticket
 </button>

 </div>

 </div>

 );

}

export default CreateTicket;