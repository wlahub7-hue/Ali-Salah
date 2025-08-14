import React, { useState } from 'react';
import styled from 'styled-components';

const ContactSection = styled.section`
  padding: 100px 0;
  background-color: #f8f9fa;
`;

const ContactContainer = styled.div`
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

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const ContactTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #1f2937;
`;

const ContactDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #4b5563;
  margin-bottom: 30px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #2563eb;
`;

const ContactText = styled.div`
  display: flex;
  flex-direction: column;
`;

const ContactLabel = styled.span`
  font-size: 0.9rem;
  color: #6b7280;
`;

const ContactValue = styled.span`
  font-size: 1.1rem;
  color: #1f2937;
  font-weight: 500;
`;

const ContactForm = styled.form`
  background-color: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 1rem;
  color: #4b5563;
  font-weight: 500;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e5e7eb;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #2563eb;
    outline: none;
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e5e7eb;
  border-radius: 5px;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #2563eb;
    outline: none;
  }
`;

const SubmitButton = styled.button`
  background-color: #2563eb;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 30px;
  border-radius: 5px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
  }
`;

const SuccessMessage = styled.div`
  background-color: #dcfce7;
  color: #166534;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous pourriez ajouter la logique pour envoyer le formulaire à un backend
    console.log(formData);
    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    // Réinitialiser le message de succès après 5 secondes
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };
  
  return (
    <ContactSection id="contact">
      <ContactContainer>
        <SectionTitle>Contact</SectionTitle>
        <ContactContent>
          <ContactInfo>
            <div>
              <ContactTitle>Discutons de votre projet</ContactTitle>
              <ContactDescription>
                N'hésitez pas à me contacter pour discuter de vos projets ou pour toute question concernant mes services.
              </ContactDescription>
            </div>
            
            <div>
              <ContactItem>
                <ContactIcon>📧</ContactIcon>
                <ContactText>
                  <ContactLabel>Email</ContactLabel>
                  <ContactValue>Ali.salah@polytechnicien.tn</ContactValue>
                </ContactText>
              </ContactItem>
              
              <ContactItem>
                <ContactIcon>📱</ContactIcon>
                <ContactText>
                  <ContactLabel>Téléphone</ContactLabel>
                  <ContactValue>+216 53 494 339</ContactValue>
                </ContactText>
              </ContactItem>
              
              <ContactItem>
                <ContactIcon>📍</ContactIcon>
                <ContactText>
                  <ContactLabel>Localisation</ContactLabel>
                  <ContactValue>Tunis, Tunisie</ContactValue>
                </ContactText>
              </ContactItem>
            </div>
          </ContactInfo>
          
          <ContactForm onSubmit={handleSubmit}>
            {isSubmitted && (
              <SuccessMessage>
                ✅ Votre message a été envoyé avec succès. Je vous répondrai dans les plus brefs délais.
              </SuccessMessage>
            )}
            
            <FormGroup>
              <FormLabel htmlFor="name">Nom complet</FormLabel>
              <FormInput 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel htmlFor="email">Email</FormLabel>
              <FormInput 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel htmlFor="subject">Sujet</FormLabel>
              <FormInput 
                type="text" 
                id="subject" 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                required 
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel htmlFor="message">Message</FormLabel>
              <FormTextarea 
                id="message" 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
              />
            </FormGroup>
            
            <SubmitButton type="submit">Envoyer le message</SubmitButton>
          </ContactForm>
        </ContactContent>
      </ContactContainer>
    </ContactSection>
  );
};

export default Contact;