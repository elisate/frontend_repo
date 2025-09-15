
import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar(){
    const[modal,setModal]=useState<boolean>(false);
    return(
        <div className=" flex flex-row justify-between p-2">
            <><img src="" alt="logo"/></>
         <ul className="flex flex-row gap-4">
            <Link to="/Home" ><li>Home</li></Link>
          
           <Link to="/" ><li>About</li></Link>
           <Link to="/services"><li>Services</li></Link>
            <li>Contact</li>
          
         </ul>

       <Link to="/login"><button className="p-1 w-16 bg-blue-500 rounded-sm text-white" >Login</button></Link>  
        </div>
    )
}
export default Navbar;