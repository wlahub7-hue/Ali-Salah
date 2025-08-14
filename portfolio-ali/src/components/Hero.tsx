import React from 'react';
import styled from 'styled-components';

const HeroSection = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  position: relative;
  overflow: hidden;
`;

const HeroContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  z-index: 1;
`;

const HeroContent = styled.div`
  max-width: 800px;
`;

const HeroName = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroTitle = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 40px;
  max-width: 600px;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const HeroButton = styled.button`
  background-color: white;
  color: #2563eb;
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 30px;
  border-radius: 30px;
  transition: all 0.3s ease;
  margin-right: 15px;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const DownloadCVButton = styled.a`
  background-color: transparent;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 30px;
  border-radius: 30px;
  border: 2px solid white;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  
  &:hover {
    background-color: white;
    color: #2563eb;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
`;

const ShapeDivider = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  overflow: hidden;
  line-height: 0;
  
  svg {
    position: relative;
    display: block;
    width: calc(100% + 1.3px);
    height: 80px;
  }
  
  .shape-fill {
    fill: #FFFFFF;
  }
`;

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <HeroSection id="hero">
      <HeroContainer>
        <HeroContent>
          <HeroName>Ali SALAH</HeroName>
          <HeroTitle>Ingénieur en Génie Civil</HeroTitle>
          <HeroDescription>
            Passionné par le génie des structures, notamment en béton armé, acier et bois, 
            je cherche à approfondir mes compétences dans la conception et la gestion d'infrastructures 
            complexes et de grands ouvrages industriels.
          </HeroDescription>
          <ButtonContainer>
            <HeroButton onClick={scrollToContact}>Me contacter</HeroButton>
            <DownloadCVButton href="/CV_Ali_SALAH.pdf" target="_blank" rel="noopener noreferrer">
              Télécharger CV
            </DownloadCVButton>
          </ButtonContainer>
        </HeroContent>
      </HeroContainer>
      <ShapeDivider>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </ShapeDivider>
    </HeroSection>
  );
};

export default Hero;