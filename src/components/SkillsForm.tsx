import React, { useState } from 'react';
import { Plus, Trash2, Code } from 'lucide-react';
import { Skill } from '../types/cv';

interface SkillsFormProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onChange }) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      level: 'Intermédiaire',
      category: 'Technique'
    };
    const updated = [...skills, newSkill];
    onChange(updated);
    setExpandedItems(new Set([...expandedItems, newSkill.id]));
  };

  const removeSkill = (id: string) => {
    onChange(skills.filter(skill => skill.id !== id));
    setExpandedItems(new Set([...expandedItems].filter(itemId => itemId !== id)));
  };

  const updateSkill = (id: string, field: keyof Skill, value: string) => {
    onChange(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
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
      {skills.map((skill, index) => (
        <div key={skill.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => toggleExpanded(skill.id)}
              className="flex items-center space-x-2 text-left flex-1"
            >
              <Code className="h-5 w-5 text-gray-400" />
              <span className="font-medium">
                {skill.name || `Compétence ${index + 1}`}
                {skill.category && ` (${skill.category})`}
              </span>
            </button>
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          {expandedItems.has(skill.id) && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la compétence *
                  </label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                    placeholder="Ex: JavaScript, Photoshop, Gestion d'équipe..."
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Niveau
                  </label>
                  <select
                    value={skill.level}
                    onChange={(e) => updateSkill(skill.id, 'level', e.target.value as Skill['level'])}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Débutant">Débutant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={skill.category}
                  onChange={(e) => updateSkill(skill.id, 'category', e.target.value as Skill['category'])}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Technique">Technique</option>
                  <option value="Langue">Langue</option>
                  <option value="Soft Skills">Soft Skills</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            </div>
          )}
        </div>
      ))}

      <button
        onClick={addSkill}
        className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="h-5 w-5" />
        <span>Ajouter une compétence</span>
      </button>
    </div>
  );
};

export default SkillsForm;