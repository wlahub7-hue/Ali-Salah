import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: #1f2937;
  color: white;
  padding: 50px 0 20px;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 50px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterLogo = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #2563eb;
`;

const FooterDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #d1d5db;
  margin-bottom: 20px;
  max-width: 400px;
`;

const FooterTitle = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: white;
  position: relative;
  padding-bottom: 10px;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 50px;
    height: 2px;
    background-color: #2563eb;
  }
`;

const FooterLinks = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FooterLink = styled.li`
  font-size: 1rem;
  color: #d1d5db;
  transition: color 0.3s ease;
  cursor: pointer;
  
  &:hover {
    color: #2563eb;
  }
`;

const FooterContact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #d1d5db;
  font-size: 0.9rem;
`;

const ContactIcon = styled.span`
  font-size: 1.2rem;
  color: #2563eb;
`;

const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 20px 0;
  border-top: 1px solid #374151;
  margin-top: 50px;
  text-align: center;
  color: #9ca3af;
  font-size: 0.9rem;
`;

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterLogo>Ali SALAH</FooterLogo>
          <FooterDescription>
            Ingénieur en Génie Civil spécialisé dans la conception et la gestion d'infrastructures complexes et de grands ouvrages industriels.
          </FooterDescription>
        </FooterSection>
        
        <FooterSection>
          <FooterTitle>Liens rapides</FooterTitle>
          <FooterLinks>
            <FooterLink onClick={() => scrollToSection('about')}>À propos</FooterLink>
            <FooterLink onClick={() => scrollToSection('experience')}>Expérience</FooterLink>
            <FooterLink onClick={() => scrollToSection('skills')}>Compétences</FooterLink>
            <FooterLink onClick={() => scrollToSection('education')}>Formation</FooterLink>
            <FooterLink onClick={() => scrollToSection('contact')}>Contact</FooterLink>
          </FooterLinks>
        </FooterSection>
        
        <FooterSection>
          <FooterTitle>Contact</FooterTitle>
          <FooterContact>
            <ContactItem>
              <ContactIcon>📧</ContactIcon>
              Ali.salah@polytechnicien.tn
            </ContactItem>
            <ContactItem>
              <ContactIcon>📱</ContactIcon>
              +216 53 494 339
            </ContactItem>
            <ContactItem>
              <ContactIcon>📍</ContactIcon>
              Tunis, Tunisie
            </ContactItem>
          </FooterContact>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <p>&copy; {new Date().getFullYear()} Ali SALAH. Tous droits réservés.</p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;