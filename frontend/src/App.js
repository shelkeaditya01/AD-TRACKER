// import { useMemo, useState } from "react";
// import styled from "styled-components";

// import bg from './img/bg.png';

// import {MainLayout} from './styles/Layouts'
// import Orb from './Components/Orb/Orb'
// import Navigation from "./Components/Navigation/Navigation";
// import Dashboard from "./Components/Dashboard/Dashboard";
// import Expenses from "./Components/Expenses/Expenses";
// import Income from "./Components/Income/Income";
// import { useGlobalContext } from "./context/globalContext";

// function App() {
//   const[active,setActive]=useState(1);

//   const global=useGlobalContext();
//   console.log(global);
  
//   const displayData = () => {
//     switch(active){
//       case 1:
//         return <Dashboard />
//       case 2:
//         return <Dashboard />
//       case 3:
//         return <Income />
//       case 4: 
//         return <Expenses />
//       default: 
//         return <Dashboard />
//     }
//   }

//   const orbMemo=useMemo(()=>{
//     return <Orb></Orb>
//   },[])
//   return (
//     <div className="App">
//       <AppStyled bg={bg} className="App">
//         {orbMemo}
//         <MainLayout>
//           <Navigation active={active} setActive={setActive}></Navigation>
//           <main>
//             {displayData()}
//           </main>
//         </MainLayout>
//       </AppStyled>
//     </div>
//   );
// }

// const AppStyled=styled.div`
//   height: 100vh;
//   background-image: url(${props=>props.bg});
//   position: relative;
//   main{
//     flex: 1;
//     background: rgba(252, 246, 249, 0.78);
//     border: 3px solid #FFFFFF;
//     backdrop-filter: blur(4.5px);
//     border-radius: 32px;
//     overflow-x: hidden;
//     &::-webkit-scrollbar{
//       width: 0;
//     }
//   }
// `;

// export default App;











import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { GlobalProvider } from './context/globalContext';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import PrivateRoute from './Components/Auth/PrivateRoute';
import DashboardApp from './Components/DashboardApp/DashboardApp';
import LandingPage from './Components/LandingPage/LandingPage';

function App() {
  return (
    <AuthProvider>
      <GlobalProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <DashboardApp />
                </PrivateRoute>
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </GlobalProvider>
    </AuthProvider>
  );
}

export default App;