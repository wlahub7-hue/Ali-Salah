import React from 'react';
import styled from 'styled-components';

const EducationSection = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
`;

const EducationContainer = styled.div`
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

const EducationCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const EducationCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const DegreeTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #1f2937;
`;

const Institution = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: #2563eb;
  font-weight: 600;
`;

const Period = styled.p`
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 15px;
  font-style: italic;
`;

const Location = styled.p`
  font-size: 1rem;
  color: #4b5563;
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  
  &::before {
    content: '📍';
    margin-right: 8px;
  }
`;

const Description = styled.p`
  color: #4b5563;
  line-height: 1.6;
`;

const Education: React.FC = () => {
  const educations = [
    {
      id: 1,
      degree: "Diplôme d'ingénieur",
      institution: "Ecole polytechnique",
      period: "2022",
      location: "Sousse, Tunisie",
      description: "Formation complète en génie civil avec spécialisation en structures et matériaux de construction."
    },
    {
      id: 2,
      degree: "Licence en Génie civil",
      institution: "Institut supérieur des études technologiques de Siliana",
      period: "2016 – 2019",
      location: "Siliana, Tunisie",
      description: "Formation fondamentale en génie civil couvrant les principes de construction, la mécanique des structures et les matériaux."
    },
    {
      id: 3,
      degree: "Projet fin d'étude",
      institution: "SYRA Tunisie",
      period: "4 mois",
      location: "Sousse, Tunisie",
      description: "Projet de construction d'un centre d'essai et de certifications des systèmes de stockage de l'hydrogène ISTHY. Calcul de la structure pour trois bunkers enterrés."
    },
    {
      id: 4,
      degree: "Projet fin d'étude",
      institution: "AFRQUE Travaux",
      period: "4 mois",
      location: "Tunis, Tunisie",
      description: "Projet de construction d'un ensemble de bureaux R+8 avec deux sous-sols. La supervision des travaux de fondation profonde et Gérer les essais à chaque étape d'exécution."
    }
  ];

  return (
    <EducationSection id="education">
      <EducationContainer>
        <SectionTitle>Formation</SectionTitle>
        <EducationCards>
          {educations.map((edu) => (
            <EducationCard key={edu.id}>
              <DegreeTitle>{edu.degree}</DegreeTitle>
              <Institution>{edu.institution}</Institution>
              <Period>{edu.period}</Period>
              <Location>{edu.location}</Location>
              <Description>{edu.description}</Description>
            </EducationCard>
          ))}
        </EducationCards>
      </EducationContainer>
    </EducationSection>
  );
};

export default Education;