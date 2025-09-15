import { Outlet } from "react-router-dom";
import SideBar from "./sideBar";
import NavBar_Dashboard from "./NavBar_Dashboard";
function DashboardLayout() {

return(
    <>
     <SideBar/>
  <NavBar_Dashboard/>
  <div className="ml-[13rem] mt-[-1.5rem] p-5">
    <Outlet/>
  </div>
   
    </>
)
}   
export default DashboardLayout;