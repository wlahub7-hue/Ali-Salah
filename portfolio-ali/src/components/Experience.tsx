import React from 'react';
import styled from 'styled-components';

const ExperienceSection = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
`;

const ExperienceContainer = styled.div`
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

const Timeline = styled.div`
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
  
  &::after {
    content: '';
    position: absolute;
    width: 4px;
    background-color: #e5e7eb;
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -2px;
    
    @media (max-width: 768px) {
      left: 31px;
    }
  }
`;

const TimelineItem = styled.div<{ isLeft: boolean }>`
  padding: 10px 40px;
  position: relative;
  width: 50%;
  left: ${({ isLeft }) => isLeft ? '0' : '50%'};
  
  @media (max-width: 768px) {
    width: 100%;
    padding-left: 70px;
    padding-right: 25px;
    left: 0;
  }
`;

const TimelineContent = styled.div`
  padding: 30px;
  background-color: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  position: relative;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const TimelineDot = styled.div<{ isLeft: boolean }>`
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: #2563eb;
  border-radius: 50%;
  top: 30px;
  right: ${({ isLeft }) => isLeft ? '-10px' : 'auto'};
  left: ${({ isLeft }) => isLeft ? 'auto' : '-10px'};
  z-index: 1;
  
  @media (max-width: 768px) {
    left: 21px;
    right: auto;
  }
`;

const JobTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #1f2937;
`;

const Company = styled.h4`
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

const JobDescription = styled.ul`
  padding-left: 20px;
  
  li {
    margin-bottom: 10px;
    color: #4b5563;
    position: relative;
    padding-left: 15px;
    
    &::before {
      content: '•';
      position: absolute;
      left: 0;
      color: #2563eb;
    }
  }
`;

const Experience: React.FC = () => {
  const experiences = [
    {
      id: 1,
      title: "Ingénieur Projeteur",
      company: "FAJI Engineering",
      period: "Novembre 2024 – Présent",
      location: "Tunis, Tunisie",
      description: [
        "Projet en collaboration avec OJI Design Sàrl.",
        "Analyser les plans et modéliser les structures sur REVIT",
        "Élaboration des plans de coffrage et de ferraillage"
      ],
      isLeft: true
    },
    {
      id: 2,
      title: "Estimateur de Construction",
      company: "YourTeamAfrica",
      period: "Janvier 2024 – Octobre 2024",
      location: "Tunis, Tunisie",
      description: [
        "Projet en collaboration avec KEFOR.",
        "Analyser les plans et trouver des solutions et les soumettre au client",
        "Appliquer les charges et réaliser les dessins techniques dans les logiciels pour la fabrication en usine",
        "Calculer les matériaux nécessaires à la réalisation du projet et estimer les coûts du projet"
      ],
      isLeft: false
    },
    {
      id: 3,
      title: "Dessinateur Chargé d'études",
      company: "GEON LISP RESEAUX & TELECOMS",
      period: "Juillet 2020 – Décembre 2023",
      location: "Sousse, Tunisie",
      description: [
        "Projet en collaboration avec les sociétés NEXLOOP et HIVORY du groupe Cellnex",
        "Effectuer des études sur le terrain pour évaluer les conditions géographiques, topographiques et environnementales de la zone où le déploiement est prévu.",
        "Rédiger des spécifications techniques détaillées pour les composants et les équipements du réseau, en garantissant leur conformité aux normes et aux réglementations.",
        "Travailler en étroite collaboration avec les ingénieurs radio (pour la 5G) et les ingénieurs réseau (pour la fibre optique) pour intégrer leurs exigences dans la conception globale.",
        "Préparer des plans détaillés pour guider les équipes de construction et d'installation sur le terrain."
      ],
      isLeft: true
    },
    {
      id: 4,
      title: "Projeteur",
      company: "Setec MTP",
      period: "Janvier 2020 – Juin 2020",
      location: "Tunis, Tunisie",
      description: [
        "Projet de construction d'une structure énergétique.",
        "Élaboration des plans de coffrage et de ferraillage"
      ],
      isLeft: false
    },
    {
      id: 5,
      title: "Ingénieur",
      company: "Indépendant",
      period: "Juin 2022 – Présent",
      location: "Sousse, Tunisie",
      description: [
        "En collaboration avec un architecte, je suis chargé de concevoir et créer les plans d'exécution, incluant les détails du coffrage et du ferraillage. Je prends en charge la supervision des chantiers pour garantir le bon déroulement des projets.",
        "Construction d'une villa d'environ 300 mètres carrés",
        "L'ajout d'un 7ème étage à un immeuble existant nécessite une analyse approfondie afin de minimiser la charge supplémentaire sur la structure actuelle.",
        "Construction d'un ensemble d'habitations de type S+1 d'environ 350 mètres carrés.",
        "Construction d'une usine se compose de locaux administratifs, de locaux pour le personnel, et d'un grand espace dédié à la fabrication de matières textiles"
      ],
      isLeft: true
    }
  ];

  return (
    <ExperienceSection id="experience">
      <ExperienceContainer>
        <SectionTitle>Expérience Professionnelle</SectionTitle>
        <Timeline>
          {experiences.map((exp) => (
            <TimelineItem key={exp.id} isLeft={exp.isLeft}>
              <TimelineDot isLeft={exp.isLeft} />
              <TimelineContent>
                <JobTitle>{exp.title}</JobTitle>
                <Company>{exp.company}</Company>
                <Period>{exp.period} | {exp.location}</Period>
                <JobDescription>
                  {exp.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </JobDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </ExperienceContainer>
    </ExperienceSection>
  );
};

export default Experience;