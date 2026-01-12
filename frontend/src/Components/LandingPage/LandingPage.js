import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styled from 'styled-components';
import Navbar from '../Navbar';
import Hero from '../Hero.jsx';
import Features from '../Features.jsx';
import About from '../About/About.jsx';
import Pricing from '../Pricing/Pricing.jsx';
import Contact from '../Contact/Contact.jsx';
import Footer from '../Footer';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Enable scrolling for landing page
  useEffect(() => {
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = 'hidden';
    };
  }, []);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  return (
    <LandingPageWrapper>
      <Navbar onGetStarted={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <About />
      <Pricing onGetStarted={handleGetStarted} />
      <Contact />
      <Footer />
    </LandingPageWrapper>
  );
};

const LandingPageWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  overflow-y: auto;
`;

export default LandingPage;