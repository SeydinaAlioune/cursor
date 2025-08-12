import { useState, useEffect } from 'react';
import { CVData, PersonalInfo, Experience } from './types/cv';
import { loadCV, hasExistingCV as checkExistingCV } from './utils/storage';
import HomePage from './pages/HomePage';
import CVEditorPage from './pages/CVEditorPage';
import TemplateGalleryPage from './pages/TemplateGalleryPage';

const defaultPersonalInfo: PersonalInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'France',
  title: '',
  summary: '',
  website: '',
  linkedin: '',
  github: ''
};

const defaultExperience: Experience = {
  id: '1',
  company: '',
  position: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: ''
};

const createDefaultCVData = (): CVData => ({
  personalInfo: defaultPersonalInfo,
  experiences: [defaultExperience],
  education: [],
  skills: [],
  projects: [],
  languages: [],
  interests: [],
  template: 'modern',
  primaryColor: '#3B82F6',
  fontFamily: 'Inter, sans-serif'
});

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'gallery' | 'editor'>('home');
  const [cvData, setCvData] = useState<CVData>(createDefaultCVData());
  const [hasExistingCV, setHasExistingCV] = useState(false);

  useEffect(() => {
    setHasExistingCV(checkExistingCV());
  }, []);

  const handleCreateNewCV = () => {
    setCurrentPage('gallery');
  };

  const handleSelectTemplate = (templateId: string) => {
    const newCV = createDefaultCVData();
    newCV.template = templateId;
    setCvData(newCV);
    setCurrentPage('editor');
  };

  const handleContinueCV = () => {
    const savedData = loadCV();
    if (savedData) {
      setCvData(savedData);
    }
    setCurrentPage('editor');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'home') {
    return (
      <HomePage
        onCreateCV={handleCreateNewCV}
        hasExistingCV={hasExistingCV}
        onContinueCV={handleContinueCV}
      />
    );
  }

  if (currentPage === 'gallery') {
    return (
      <TemplateGalleryPage 
        onSelectTemplate={handleSelectTemplate} 
        onHome={handleBackToHome} 
      />
    );
  }

  return (
    <CVEditorPage
      initialData={cvData}
      onHome={handleBackToHome}
    />
  );
}

export default App;