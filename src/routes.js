import Inicio from "pages/inicio";
import Login from './pages/Login';
import { BrowserRouter, Route, Routes } from "react-router-dom";

function AppRoutes(){
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Inicio />}></Route>
            <Route path="login" element={<Login/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;