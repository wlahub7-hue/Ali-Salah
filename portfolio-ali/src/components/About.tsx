import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
  padding: 100px 0;
  background-color: #f8f9fa;
`;

const AboutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 50px;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background-color: #2563eb;
  }
`;

const AboutContent = styled.div`
  display: flex;
  gap: 50px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const AboutImageContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

const AboutImage = styled.div`
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background-color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 5rem;
  font-weight: 700;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.2);
`;

const AboutInfo = styled.div`
  flex: 1;
`;

const AboutTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #2563eb;
`;

const AboutDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 30px;
  color: #4b5563;
`;

const AboutDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 30px;
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
`;

const DetailLabel = styled.span`
  font-weight: 600;
  margin-right: 10px;
  color: #1f2937;
`;

const DetailValue = styled.span`
  color: #4b5563;
`;

const About: React.FC = () => {
  return (
    <AboutSection id="about">
      <AboutContainer>
        <SectionTitle>À propos</SectionTitle>
        <AboutContent>
          <AboutImageContainer>
            <AboutImage>AS</AboutImage>
          </AboutImageContainer>
          <AboutInfo>
            <AboutTitle>Ingénieur en Génie Civil</AboutTitle>
            <AboutDescription>
              Passionné par le génie des structures, notamment en béton armé, acier et bois, 
              je cherche à approfondir mes compétences dans la conception et la gestion d'infrastructures 
              complexes et de grands ouvrages industriels. Fort d'une expérience diversifiée en conception, 
              calcul de structures et gestion de projets, j'ai acquis une solide expertise dans l'évaluation 
              de la résistance des matériaux et le choix optimal des matériaux pour chaque projet.
            </AboutDescription>
            <AboutDetails>
              <DetailItem>
                <DetailLabel>Nom:</DetailLabel>
                <DetailValue>Ali SALAH</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Email:</DetailLabel>
                <DetailValue>Ali.salah@polytechnicien.tn</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Téléphone:</DetailLabel>
                <DetailValue>+216 53 494 339</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Localisation:</DetailLabel>
                <DetailValue>Tunis, Tunisie</DetailValue>
              </DetailItem>
            </AboutDetails>
          </AboutInfo>
        </AboutContent>
      </AboutContainer>
    </AboutSection>
  );
};

export default About;