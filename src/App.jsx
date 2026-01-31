import { BrowserRouter, Route, Routes } from "react-router-dom";
import { appRoutes } from "./routes";
import POSPages from "./pages/POSPages";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/Login/login"
import ReceiptView from "./POS/ReceiptView";

/*<Layout />*/
const App = () =>  { 

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element ={<Login />}/>
        <Route 
          path="/pos"
          element ={
            <ProtectedRoute roles={["EMPLOYEE", "ADMIN"]}>
              <POSPages />
            </ProtectedRoute>
          }
        />
         {appRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={
            <ProtectedRoute roles={["ADMIN"]}>
              {route.element}
            </ProtectedRoute>
          }/>
         ))}
        <Route path="/unauthorized" element={<h2>Acces Denied</h2>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
