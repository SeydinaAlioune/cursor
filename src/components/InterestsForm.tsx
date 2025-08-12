import React from 'react';
import { Interest } from '../types/cv';
import { Trash2, PlusCircle } from 'lucide-react';

interface InterestsFormProps {
  interests: Interest[];
  onChange: (interests: Interest[]) => void;
}

const InterestsForm: React.FC<InterestsFormProps> = ({ interests, onChange }) => {
  const handleAddInterest = () => {
    onChange([...interests, { id: Date.now().toString(), name: '' }]);
  };

  const handleRemoveInterest = (id: string) => {
    onChange(interests.filter(interest => interest.id !== id));
  };

  const handleChange = (id: string, value: string) => {
    onChange(
      interests.map(interest => (interest.id === id ? { ...interest, name: value } : interest))
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        {interests.map((interest) => (
          <div key={interest.id} className="flex items-center space-x-2">
            <input
              type="text"
              value={interest.name}
              onChange={(e) => handleChange(interest.id, e.target.value)}
              placeholder="Ex: Randonnée"
              className="flex-grow block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            <button
              type="button"
              onClick={() => handleRemoveInterest(interest.id)}
              className="text-gray-400 hover:text-red-600 transition-colors p-2"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={handleAddInterest}
        className="flex items-center justify-center w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:border-gray-400 transition-all"
      >
        <PlusCircle size={16} className="mr-2" />
        Ajouter un centre d'intérêt
      </button>
    </div>
  );
};

export default InterestsForm;
