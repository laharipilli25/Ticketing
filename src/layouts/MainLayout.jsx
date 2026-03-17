import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function MainLayout({ role }){

 return(

  <div>

   <Header role={role} />

   <div style={{display:"flex"}}>

    <Sidebar role={role} />

    <div style={{
      flex:1,
      padding:"20px",
      background:"#f5f7fb"
    }}>

     <Outlet/>

    </div>

   </div>

  </div>

 );

}

export default MainLayout;