import { Link } from "react-router-dom";
function SideBar() {
  return(
    <div className="bg-orange-400 w-[13rem] h-[35rem]">
        <img src="" alt="logo"/>
        <ul className="flex flex-col pt-7 list-none border-none">
          <Link to="/dashboard/new">  <li className="p-2 border-b border-stone-500">Dashboard</li></Link>
            <li className="p-2 border-b border-stone-500">Products</li>
          <Link to="/dashboard/orders">
          <li className="p-2 border-b border-stone-500">Orders</li>
          </Link>  

        </ul>
    </div>
  )
   
}
export default SideBar;