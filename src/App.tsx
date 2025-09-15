import HomePage from "./components/Home";
import ServicePage from "./components/Service";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import LayoutHandling from "./Layout/Layout";
import Register from "./components/Register";
import LoginForm from "./components/Login";
import RegistarationForm from "./components/RegistrationForm";
import DashboardLayout from "./dashboardComponets/dashBoardLayout";
import Dashboard from "./dashboardComponets/Dashboord";

function App() {


  return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<LayoutHandling/>}>
    <Route index element={<HomePage/>}/>
    <Route path="/Home" element={<HomePage/>}/>
    <Route path="/services" element={<ServicePage/>}/>
    </Route>
    <Route path="/login" element={<LoginForm/>}/>
    <Route path="/register" element={<RegistarationForm/>}/>
    <Route path="/dashboard" element={<DashboardLayout/>}>
    <Route index element={<Dashboard/>}/>
    <Route path="/dashboard/homeDashboard" element={<Dashboard/>}/>

    </Route>
  </Routes>
  </BrowserRouter>
  )
}

export default App
