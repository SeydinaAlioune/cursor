import React, { useState } from 'react';
import { Plus, Trash2, Briefcase } from 'lucide-react';
import { Experience } from '../types/cv';
import InputField from './InputField';
import TextAreaField from './TextAreaField';

interface ExperienceFormProps {
  experiences: Experience[];
  onChange: (experiences: Experience[]) => void;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({ experiences, onChange }) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set([experiences[0]?.id]));

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    const updated = [...experiences, newExperience];
    onChange(updated);
    setExpandedItems(new Set([...expandedItems, newExperience.id]));
  };

  const removeExperience = (id: string) => {
    onChange(experiences.filter(exp => exp.id !== id));
    setExpandedItems(new Set([...expandedItems].filter(itemId => itemId !== id)));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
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
      {experiences.map((exp, index) => (
        <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => toggleExpanded(exp.id)}
              className="flex items-center space-x-2 text-left flex-1"
            >
              <Briefcase className="h-5 w-5 text-gray-400" />
              <span className="font-medium">
                {exp.position || `Expérience ${index + 1}`}
                {exp.company && ` chez ${exp.company}`}
              </span>
            </button>
            <button
              onClick={() => removeExperience(exp.id)}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          {expandedItems.has(exp.id) && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Poste"
                  value={exp.position}
                  onChange={(value) => updateExperience(exp.id, 'position', value)}
                  required
                  placeholder="Ex: Développeur Frontend"
                />
                <InputField
                  label="Entreprise"
                  value={exp.company}
                  onChange={(value) => updateExperience(exp.id, 'company', value)}
                  required
                  placeholder="Ex: TechCorp"
                />
              </div>

              <InputField
                label="Lieu"
                value={exp.location}
                onChange={(value) => updateExperience(exp.id, 'location', value)}
                placeholder="Ex: Paris, France"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Date de début"
                  type="date"
                  value={exp.startDate}
                  onChange={(value) => updateExperience(exp.id, 'startDate', value)}
                  required
                />
                <div>
                  <InputField
                    label="Date de fin"
                    type="date"
                    value={exp.endDate}
                    onChange={(value) => updateExperience(exp.id, 'endDate', value)}
                    required={!exp.current}
                  />
                  <div className="mt-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      />
                      <span className="ml-2 text-sm text-gray-600">Poste actuel</span>
                    </label>
                  </div>
                </div>
              </div>

              <TextAreaField
                label="Description"
                value={exp.description}
                onChange={(value) => updateExperience(exp.id, 'description', value)}
                placeholder="Décrivez vos missions, réalisations et responsabilités..."
                rows={4}
              />
            </div>
          )}
        </div>
      ))}

      <button
        onClick={addExperience}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="h-5 w-5" />
        <span>Ajouter une expérience</span>
      </button>
    </div>
  );
};

export default ExperienceForm;