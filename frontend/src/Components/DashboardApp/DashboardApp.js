import React, { useMemo, useState, useEffect } from "react";
import styled from "styled-components";
import { useAuth } from '../../context/AuthContext';
import Navbar from '../Navbar';

import bg from '../../img/bg.png';
import { MainLayout } from '../../styles/Layouts';
import Orb from '../Orb/Orb';
import Navigation from "../Navigation/Navigation";
import Dashboard from "../Dashboard/Dashboard";
import Expenses from "../Expenses/Expenses";
import Income from "../Income/Income";

function DashboardApp() {
  const [active, setActive] = useState(1);
  const { user, logout } = useAuth();

  // Ensure overflow is hidden for dashboard
  useEffect(() => {
    document.body.style.overflow = 'hidden';
  }, []);
  
  const displayData = () => {
    switch(active){
      case 1:
        return <Dashboard />
      case 2:
        return <Dashboard />
      case 3:
        return <Income />
      case 4: 
        return <Expenses />
      default: 
        return <Dashboard />
    }
  }

  const orbMemo = useMemo(() => {
    return <Orb></Orb>
  }, [])

  const handleGetStarted = () => {
    // For logged in users, this could navigate to a different section
    // or we can keep it as is
  };
  
  return (
    <div className="App">
      <Navbar onGetStarted={handleGetStarted} />
      
      <AppStyled bg={bg} className="App">
        {orbMemo}
        <MainLayout>
          <Navigation active={active} setActive={setActive}></Navigation>
          <main>
            {displayData()}
          </main>
        </MainLayout>
      </AppStyled>
      
      <SimpleFooter>
        <p>&copy; 2026 Aditya Shelke. All rights reserved.</p>
      </SimpleFooter>
    </div>
  );
}

const AppStyled = styled.div`
  height: 100vh;
  background-image: url(${props=>props.bg});
  position: relative;
  padding-top: 80px;
  
  main{
    flex: 1;
    background: rgba(252, 246, 249, 0.78);
    border: 3px solid #FFFFFF;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    overflow-x: hidden;
    
    &::-webkit-scrollbar{
      width: 0;
    }
  }
`;

const SimpleFooter = styled.footer`
  background: #f8f9fa;
  padding: 1rem 2rem;
  text-align: center;
  border-top: 1px solid #e9ecef;
  
  p {
    margin: 0;
    color: #666;
    font-size: 0.9rem;
  }
`;

export default DashboardApp;