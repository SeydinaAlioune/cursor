import React from 'react';
import { PersonalInfo } from '../types/cv';
import InputField from './InputField';
import TextAreaField from './TextAreaField';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Prénom"
          value={data.firstName}
          onChange={(value) => handleChange('firstName', value)}
          required
          placeholder="Ex: Jean"
        />
        <InputField
          label="Nom"
          value={data.lastName}
          onChange={(value) => handleChange('lastName', value)}
          required
          placeholder="Ex: Dupont"
        />
      </div>

      <InputField
        label="Titre professionnel"
        value={data.title}
        onChange={(value) => handleChange('title', value)}
        required
        placeholder="Ex: Développeur Full Stack"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Email"
          type="email"
          value={data.email}
          onChange={(value) => handleChange('email', value)}
          required
          placeholder="jean.dupont@email.com"
        />
        <InputField
          label="Téléphone"
          type="tel"
          value={data.phone}
          onChange={(value) => handleChange('phone', value)}
          required
          placeholder="01 23 45 67 89"
        />
      </div>

      <InputField
        label="Adresse"
        value={data.address}
        onChange={(value) => handleChange('address', value)}
        placeholder="123 Rue de la Paix"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          label="Ville"
          value={data.city}
          onChange={(value) => handleChange('city', value)}
          placeholder="Paris"
        />
        <InputField
          label="Code postal"
          value={data.postalCode}
          onChange={(value) => handleChange('postalCode', value)}
          placeholder="75001"
        />
        <InputField
          label="Pays"
          value={data.country}
          onChange={(value) => handleChange('country', value)}
          placeholder="France"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField
          label="Site web"
          type="url"
          value={data.website || ''}
          onChange={(value) => handleChange('website', value)}
          placeholder="https://monsite.com"
        />
        <InputField
          label="LinkedIn"
          type="url"
          value={data.linkedin || ''}
          onChange={(value) => handleChange('linkedin', value)}
          placeholder="https://linkedin.com/in/monprofil"
        />
        <InputField
          label="GitHub"
          type="url"
          value={data.github || ''}
          onChange={(value) => handleChange('github', value)}
          placeholder="https://github.com/monusername"
        />
      </div>

      <TextAreaField
        label="Résumé professionnel"
        value={data.summary}
        onChange={(value) => handleChange('summary', value)}
        placeholder="Décrivez brièvement votre profil et vos objectifs professionnels..."
        rows={4}
      />
    </div>
  );
};

export default PersonalInfoForm;