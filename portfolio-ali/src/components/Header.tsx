import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header<{ scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background-color: ${({ scrolled }) => scrolled ? '#ffffff' : 'transparent'};
  box-shadow: ${({ scrolled }) => scrolled ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none'};
  transition: all 0.3s ease-in-out;
  padding: ${({ scrolled }) => scrolled ? '15px 0' : '20px 0'};
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Logo = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  color: #2563eb;
  cursor: pointer;
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 30px;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.li`
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #2563eb;
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  font-size: 1.5rem;
  color: #333;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const DownloadButton = styled.a`
  display: flex;
  align-items: center;
  background-color: #2563eb;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  
  &:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <HeaderContainer scrolled={scrolled}>
      <Nav>
        <Logo onClick={() => scrollToSection('hero')}>Ali SALAH</Logo>
        <NavLinks>
          <NavLink onClick={() => scrollToSection('about')}>À propos</NavLink>
          <NavLink onClick={() => scrollToSection('experience')}>Expérience</NavLink>
          <NavLink onClick={() => scrollToSection('skills')}>Compétences</NavLink>
          <NavLink onClick={() => scrollToSection('education')}>Formation</NavLink>
          <NavLink onClick={() => scrollToSection('contact')}>Contact</NavLink>
        </NavLinks>
        <DownloadButton href="/CV_Ali_SALAH.pdf" target="_blank" rel="noopener noreferrer">
          Télécharger CV
        </DownloadButton>
        <MobileMenuButton>
          ☰
        </MobileMenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;