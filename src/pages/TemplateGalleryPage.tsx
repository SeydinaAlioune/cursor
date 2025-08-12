import React from 'react';
import { cvTemplates } from '../data/templates';
import Header from '../components/Header';

interface TemplateGalleryPageProps {
  onSelectTemplate: (templateId: string) => void;
  onHome: () => void;
}

const TemplateGalleryPage: React.FC<TemplateGalleryPageProps> = ({ onSelectTemplate, onHome }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentStep="Choisir un modèle" 
        onHome={onHome} 
      />
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">Choisissez votre point de départ</h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Sélectionnez un modèle pour commencer à créer votre CV parfait.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cvTemplates.map((template) => (
              <div 
                key={template.id}
                onClick={() => onSelectTemplate(template.id)}
                className="group cursor-pointer border rounded-lg overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white"
              >
                <div className="relative h-96 overflow-hidden">
                  <img 
                    src={template.previewImage} 
                    alt={template.name} 
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-lg font-semibold bg-blue-600 px-4 py-2 rounded-md">Choisir ce modèle</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">{template.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TemplateGalleryPage;
