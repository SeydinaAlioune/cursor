import React from 'react';
import { CVData } from '../types/cv';
import ExecutiveTemplate from './templates/ExecutiveTemplate';

interface CVPreviewProps {
  data: CVData;
  className?: string;
}

const CVPreview: React.FC<CVPreviewProps> = ({ data, className = '' }) => {
  const renderTemplate = () => {
    // Temporairement, tous les templates rendent le design Exécutif
    // pour une expérience utilisateur cohérente.
    switch (data.template) {
      case 'professional':
      case 'creative':
      case 'minimalist':
      case 'modern':
      case 'simple':
      case 'it':
      case 'executive':
      default:
        return <ExecutiveTemplate data={data} />;
    }
  };

  return (
    <div className={`bg-white ${className}`} id="cv-preview">
      {renderTemplate()}
    </div>
  );
};

export default CVPreview;