import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function DeveloperLayout(){

 return(

  <div>

   <Header/>

   <div style={{display:"flex"}}>

    <Sidebar/>

    <div style={{padding:"20px",flex:1}}>
      <Outlet/>
    </div>

   </div>

  </div>

 );

}

export default DeveloperLayout;