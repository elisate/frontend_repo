import HomePage from "./components/Home";
import ServicePage from "./components/Service";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import LayoutHandling from "./Layout/Layout";
import Register from "./components/Register";
import LoginForm from "./components/Login";
import RegistarationForm from "./components/RegistrationForm";
import DashboardLayout from "./dashaboardComponets/dashboardLayout";
import Dashboard from "./dashaboardComponets/dashboard";
import Orders from "./dashaboardComponets/Orders";
import SinglePage from "./components/Singele";
import Project from "./components/Project";
import ViewSingleData from "./components/viewTableData";
import Product from "./components/Product";
import ProductsTable from "./components/ProductsTable";
function App() {
  return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<LayoutHandling/>}>
    <Route index element={<HomePage/>}/>
    <Route path="/Home" element={<HomePage/>}/>
    <Route path="/services" element={<ServicePage/>}/>
    <Route path="/singleCard/:id" element={<SinglePage/>}/>
    <Route path="/projects" element={<Project/>}/>
    <Route path="/singleView/:id" element={<ViewSingleData/>}/>
    <Route path="/product" element={<Product/>}/>
    {/* ///----------------------- */}
    <Route path="/producttable" element={<ProductsTable/>}/>
    </Route>

    <Route path="/login" element={<LoginForm/>}/>
    <Route path="/register" element={<RegistarationForm/>}/>
    <Route path="/dashboard" element={<DashboardLayout/>}>
    <Route  index element={<Dashboard/>}/>
    <Route path="/dashboard/new" element={<Dashboard/>}/>
    <Route path="/dashboard/orders" element={<Orders/>}/>

    </Route>
  
  </Routes>
  </BrowserRouter>
  )
}

export default App
