import { useState, useEffect } from "react";

function DeveloperLogins(){

 const [showForm,setShowForm] = useState(false);

 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const [developers,setDevelopers] = useState([]);

 const [editIndex,setEditIndex] = useState(null);

 useEffect(()=>{

  const stored = JSON.parse(localStorage.getItem("developers")) || [];
  setDevelopers(stored);

 },[]);


 const handleSubmit = (e)=>{

  e.preventDefault();

  if(editIndex !== null){

   const updated = [...developers];

   updated[editIndex] = {
    ...updated[editIndex],
    name,
    email,
    password
   };

   setDevelopers(updated);
   localStorage.setItem("developers",JSON.stringify(updated));

   alert("Developer Updated Successfully");

   setEditIndex(null);

  }else{

   const newDev = {
    id: developers.length + 101,
    name,
    email,
    password
   };

   const updated = [...developers,newDev];

   setDevelopers(updated);

   localStorage.setItem("developers",JSON.stringify(updated));

   alert("Developer Created Successfully");
  }

  setName("");
  setEmail("");
  setPassword("");

  setShowForm(false);

 };


 const deleteDeveloper = (index)=>{

  const confirmDelete = window.confirm("Are you sure to delete?");

  if(confirmDelete){

   const updated = developers.filter((_,i)=>i !== index);

   setDevelopers(updated);

   localStorage.setItem("developers",JSON.stringify(updated));

  }

 };


 const editDeveloper = (index)=>{

  const dev = developers[index];

  setName(dev.name);
  setEmail(dev.email);
  setPassword(dev.password);

  setEditIndex(index);

  setShowForm(true);

 };


 return(

  <div style={{padding:"30px",fontFamily:"Arial"}}>

   <h2 style={{marginBottom:"20px"}}>Developer Logins</h2>

   {!showForm && (

   <button
    onClick={()=>setShowForm(true)}
    style={{
     background:"#0D47A1",
     color:"white",
     padding:"10px 15px",
     border:"none",
     borderRadius:"8px",
     cursor:"pointer",
     marginBottom:"20px",
     fontWeight:"bold"
    }}
   >
    Create Developer
   </button>

   )}

{/* FORM */}

{showForm && (

<form 
onSubmit={handleSubmit} 
style={{
marginBottom:"30px",
background:"#f8f9fb",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
}}
>

<div style={{display:"flex",gap:"20px",marginBottom:"15px"}}>

<div>
<label>Developer Name</label><br/>
<input
value={name}
onChange={(e)=>setName(e.target.value)}
required
style={{padding:"8px",borderRadius:"5px",border:"1px solid #ccc"}}
/>
</div>

<div>
<label>Developer Email</label><br/>
<input
type="email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
style={{padding:"8px",borderRadius:"5px",border:"1px solid #ccc"}}
/>
</div>

<div>
<label>Password</label><br/>
<input
type="password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
style={{padding:"8px",borderRadius:"5px",border:"1px solid #ccc"}}
/>
</div>

</div>

<button
type="submit"
style={{
background:"#2E7D32",
color:"white",
padding:"8px 15px",
border:"none",
borderRadius:"6px",
cursor:"pointer",
marginRight:"10px"
}}
>
{editIndex !== null ? "Update" : "Submit"}
</button>

<button
type="button"
onClick={()=>setShowForm(false)}
style={{
background:"gray",
color:"white",
padding:"8px 15px",
border:"none",
borderRadius:"6px",
cursor:"pointer"
}}
>
Back
</button>

</form>

)}

{/* TABLE */}

<div
style={{
borderRadius:"12px",
overflow:"hidden",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)"
}}
>

<table 
style={{
width:"100%",
borderCollapse:"collapse",
textAlign:"left"
}}
>

<thead>

<tr style={{background:"#0D47A1",color:"white"}}>

<th style={{padding:"12px"}}>Developer ID</th>
<th style={{padding:"12px"}}>Developer Name</th>
<th style={{padding:"12px"}}>Developer Email</th>
<th style={{padding:"12px"}}>Password</th>
<th style={{padding:"12px"}}>Action</th>

</tr>

</thead>

<tbody>

{developers.map((dev,index)=>(

<tr
key={index}
style={{
background:index % 2 === 0 ? "#f5f7fb" : "#ffffff"
}}
>

<td style={{padding:"12px",color:"black"}}>{dev.id}</td>

<td style={{padding:"12px",color:"black"}}>{dev.name}</td>

<td style={{padding:"12px",color:"black"}}>{dev.email}</td>

<td style={{padding:"12px",color:"black"}}>{dev.password}</td>

<td style={{padding:"12px"}}>

<button
onClick={()=>editDeveloper(index)}
style={{
background:"#1976D2",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px",
cursor:"pointer",
marginRight:"8px"
}}
>
Edit
</button>

<button
onClick={()=>deleteDeveloper(index)}
style={{
background:"#D32F2F",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px",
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

</div>

</div>

);

}

export default DeveloperLogins;