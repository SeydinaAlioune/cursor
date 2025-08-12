import React, { useState } from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { Education } from '../types/cv';
import InputField from './InputField';
import TextAreaField from './TextAreaField';

interface EducationFormProps {
  education: Education[];
  onChange: (education: Education[]) => void;
}

const EducationForm: React.FC<EducationFormProps> = ({ education, onChange }) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set([education[0]?.id]));

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    const updated = [...education, newEducation];
    onChange(updated);
    setExpandedItems(new Set([...expandedItems, newEducation.id]));
  };

  const removeEducation = (id: string) => {
    onChange(education.filter(edu => edu.id !== id));
    setExpandedItems(new Set([...expandedItems].filter(itemId => itemId !== id)));
  };

  const updateEducation = (id: string, field: keyof Education, value: string | boolean) => {
    onChange(education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div className="space-y-4">
      {education.map((edu, index) => (
        <div key={edu.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => toggleExpanded(edu.id)}
              className="flex items-center space-x-2 text-left flex-1"
            >
              <GraduationCap className="h-5 w-5 text-gray-400" />
              <span className="font-medium">
                {edu.degree || `Formation ${index + 1}`}
                {edu.institution && ` à ${edu.institution}`}
              </span>
            </button>
            <button
              onClick={() => removeEducation(edu.id)}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          {expandedItems.has(edu.id) && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Diplôme"
                  value={edu.degree}
                  onChange={(value) => updateEducation(edu.id, 'degree', value)}
                  required
                  placeholder="Ex: Master en Informatique"
                />
                <InputField
                  label="Établissement"
                  value={edu.institution}
                  onChange={(value) => updateEducation(edu.id, 'institution', value)}
                  required
                  placeholder="Ex: Université Paris-Saclay"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Domaine d'étude"
                  value={edu.field}
                  onChange={(value) => updateEducation(edu.id, 'field', value)}
                  placeholder="Ex: Génie logiciel"
                />
                <InputField
                  label="Lieu"
                  value={edu.location}
                  onChange={(value) => updateEducation(edu.id, 'location', value)}
                  placeholder="Ex: Paris, France"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Date de début"
                  type="date"
                  value={edu.startDate}
                  onChange={(value) => updateEducation(edu.id, 'startDate', value)}
                  required
                />
                <div>
                  <InputField
                    label="Date de fin"
                    type="date"
                    value={edu.endDate}
                    onChange={(value) => updateEducation(edu.id, 'endDate', value)}
                    required={!edu.current}
                  />
                  <div className="mt-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={edu.current}
                        onChange={(e) => updateEducation(edu.id, 'current', e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      />
                      <span className="ml-2 text-sm text-gray-600">Formation en cours</span>
                    </label>
                  </div>
                </div>
              </div>

              <TextAreaField
                label="Description (optionnel)"
                value={edu.description || ''}
                onChange={(value) => updateEducation(edu.id, 'description', value)}
                placeholder="Décrivez les matières principales, projets réalisés, mentions obtenues..."
                rows={3}
              />
            </div>
          )}
        </div>
      ))}

      <button
        onClick={addEducation}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="h-5 w-5" />
        <span>Ajouter une formation</span>
      </button>
    </div>
  );
};

export default EducationForm;