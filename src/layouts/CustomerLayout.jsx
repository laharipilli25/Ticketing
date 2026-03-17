import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function CustomerLayout(){

 return(
  <div>

   <Header title="Ticketing Customer Portal"/>

   <div style={{display:"flex"}}>

    <Sidebar role="customer"/>

    <div style={{padding:"20px",flex:1}}>
      <Outlet/>
    </div>

   </div>

  </div>
 );

}

export default CustomerLayout;