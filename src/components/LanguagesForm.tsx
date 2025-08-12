import React from 'react';
import { Language } from '../types/cv';
import { Trash2, PlusCircle } from 'lucide-react';

interface LanguagesFormProps {
  languages: Language[];
  onChange: (languages: Language[]) => void;
}

const LanguagesForm: React.FC<LanguagesFormProps> = ({ languages, onChange }) => {
  const handleAddLanguage = () => {
    onChange([...languages, { id: Date.now().toString(), name: '', fluency: '' }]);
  };

  const handleRemoveLanguage = (id: string) => {
    onChange(languages.filter(lang => lang.id !== id));
  };

  const handleChange = (id: string, field: keyof Language, value: string) => {
    onChange(
      languages.map(lang => (lang.id === id ? { ...lang, [field]: value } : lang))
    );
  };

  return (
    <div className="space-y-6">
      {languages.map((language, index) => (
        <div key={language.id} className="p-4 border border-gray-200 rounded-lg space-y-4 relative bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`lang-name-${index}`} className="block text-sm font-medium text-gray-700">Langue</label>
              <input
                type="text"
                id={`lang-name-${index}`}
                value={language.name}
                onChange={(e) => handleChange(language.id, 'name', e.target.value)}
                placeholder="Ex: Français"
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor={`lang-fluency-${index}`} className="block text-sm font-medium text-gray-700">Niveau</label>
              <input
                type="text"
                id={`lang-fluency-${index}`}
                value={language.fluency}
                onChange={(e) => handleChange(language.id, 'fluency', e.target.value)}
                placeholder="Ex: Langue maternelle"
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleRemoveLanguage(language.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={handleAddLanguage}
        className="flex items-center justify-center w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:border-gray-400 transition-all"
      >
        <PlusCircle size={16} className="mr-2" />
        Ajouter une langue
      </button>
    </div>
  );
};

export default LanguagesForm;
