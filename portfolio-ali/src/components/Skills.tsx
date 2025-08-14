import React from 'react';
import styled from 'styled-components';

const SkillsSection = styled.section`
  padding: 100px 0;
  background-color: #f8f9fa;
`;

const SkillsContainer = styled.div`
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

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
  margin-top: 50px;
`;

const SkillCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const SkillIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  font-size: 2rem;
  color: #2563eb;
`;

const SkillName = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: #1f2937;
`;

const SkillDescription = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  line-height: 1.6;
`;

const Skills: React.FC = () => {
  const skills = [
    {
      id: 1,
      name: "AutoCAD",
      icon: "🏗️",
      description: "Conception et dessin technique assisté par ordinateur pour les projets de génie civil."
    },
    {
      id: 2,
      name: "Robot Structural Analysis",
      icon: "🔧",
      description: "Analyse et calcul de structures pour évaluer la résistance et la stabilité des constructions."
    },
    {
      id: 3,
      name: "REVIT",
      icon: "🏢",
      description: "Modélisation des informations du bâtiment (BIM) pour une conception intégrée."
    },
    {
      id: 4,
      name: "TEKLA Structure",
      icon: "🔨",
      description: "Modélisation 3D avancée pour les structures en acier et en béton."
    },
    {
      id: 5,
      name: "Adfer",
      icon: "🧮",
      description: "Calcul et dimensionnement des structures en béton armé."
    },
    {
      id: 6,
      name: "Graitec Arche",
      icon: "🏛️",
      description: "Logiciel de calcul de structures pour le béton armé et la construction métallique."
    },
    {
      id: 7,
      name: "Bacad",
      icon: "📐",
      description: "Conception et dessin technique pour les projets de construction."
    },
    {
      id: 8,
      name: "ArcGis",
      icon: "🗺️",
      description: "Système d'information géographique pour l'analyse spatiale et la cartographie."
    }
  ];

  return (
    <SkillsSection id="skills">
      <SkillsContainer>
        <SectionTitle>Compétences</SectionTitle>
        <SkillsGrid>
          {skills.map((skill) => (
            <SkillCard key={skill.id}>
              <SkillIcon>{skill.icon}</SkillIcon>
              <SkillName>{skill.name}</SkillName>
              <SkillDescription>{skill.description}</SkillDescription>
            </SkillCard>
          ))}
        </SkillsGrid>
      </SkillsContainer>
    </SkillsSection>
  );
};

export default Skills;