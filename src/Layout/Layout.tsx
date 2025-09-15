import { Outlet } from "react-router-dom";
import Navbar from "../components/Nav";
import FooterPage from "../components/Footer";
const LayoutHandling =()=>{
    return(
        <>
        <Navbar/>
        {/* part which change */}
        <Outlet/>  
        <FooterPage/>
        </>
    )
}

export default LayoutHandling;

