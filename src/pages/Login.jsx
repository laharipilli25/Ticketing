import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

 const navigate = useNavigate();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const login = () =>{

  const userEmail = email.trim();
  const userPassword = password.trim();

  if(userEmail==="admin@gmail.com" && userPassword==="admin123"){
   navigate("/admin/dashboard");
   return;
  }

  const customers = JSON.parse(localStorage.getItem("customers")) || [];

  const customerUser = customers.find(
   (c)=> c.email === userEmail && c.password === userPassword
  );

  if(customerUser){

   localStorage.setItem("loggedCustomer",JSON.stringify(customerUser));

   navigate("/customer/dashboard");
   return;
  }

  const developers = JSON.parse(localStorage.getItem("developers")) || [];

  const devUser = developers.find(
   (dev)=> dev.email === userEmail && dev.password === userPassword
  );

  if(devUser){

   localStorage.setItem("loggedDeveloper",devUser.name);

   navigate("/developer/assigned");
   return;
  }

  alert("Invalid Credentials");

 };

 return(

  <div style={{
   height:"100vh",
   display:"flex",
   flexDirection:"column",
   justifyContent:"center",
   alignItems:"center",
   background:"linear-gradient(135deg,#0d47a1,#1976d2,#42a5f5)"
  }}>

   <h1 style={{color:"white",marginBottom:"25px"}}>Ticketing Portal</h1>

   <div style={{
    background:"#ebe9f5",
    padding:"40px",
    borderRadius:"8px",
    width:"320px"
   }}>

    <h2 style={{textAlign:"center"}}>Login</h2>

    <input
     placeholder="Email"
     value={email}
     style={{width:"100%",marginBottom:"10px",padding:"8px"}}
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input
     type="password"
     placeholder="Password"
     value={password}
     style={{width:"100%",marginBottom:"15px",padding:"8px"}}
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button
     onClick={login}
     style={{
      width:"100%",
      background:"#1565c0",
      color:"white",
      border:"none",
      padding:"10px",
      borderRadius:"5px"
     }}
    >
     Login
    </button>

   </div>

  </div>

 );

}

export default Login;