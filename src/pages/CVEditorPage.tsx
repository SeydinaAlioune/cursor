import React, { useState, useEffect, useCallback } from 'react';
import { User, Briefcase, GraduationCap, Code, FolderOpen, Palette, Eye, EyeOff, Globe, Heart } from 'lucide-react';
import { CVData, PersonalInfo, Experience, Education, Skill, Project, Language, Interest } from '../types/cv';
import { saveCV } from '../utils/storage';
import { exportToPDF } from '../utils/pdf';
import { cvTemplates } from '../data/templates';
import Header from '../components/Header';
import FormSection from '../components/FormSection';
import PersonalInfoForm from '../components/PersonalInfoForm';
import ExperienceForm from '../components/ExperienceForm';
import EducationForm from '../components/EducationForm';
import SkillsForm from '../components/SkillsForm';
import ProjectsForm from '../components/ProjectsForm';
import LanguagesForm from '../components/LanguagesForm';
import InterestsForm from '../components/InterestsForm';
import CVPreview from '../components/CVPreview';

interface CVEditorPageProps {
  initialData: CVData;
  onHome: () => void;
}

const CVEditorPage: React.FC<CVEditorPageProps> = ({ initialData, onHome }) => {
  const [cvData, setCvData] = useState<CVData>({
    ...initialData,
    languages: initialData.languages || [],
    interests: initialData.interests || [],
  });
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['personal']));
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  // Auto-save functionality
  const autoSave = useCallback(
    debounce((data: CVData) => {
      saveCV({ ...data, lastModified: Date.now() }, true);
    }, 1000),
    []
  );

  useEffect(() => {
    autoSave(cvData);
  }, [cvData, autoSave]);

  function debounce<T extends (...args: any[]) => any>(func: T, wait: number): T {
    let timeout: NodeJS.Timeout;
    return ((...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(null, args), wait);
    }) as T;
  }

  const toggleSection = (section: string) => {
    const newOpenSections = new Set(openSections);
    if (newOpenSections.has(section)) {
      newOpenSections.delete(section);
    } else {
      newOpenSections.add(section);
    }
    setOpenSections(newOpenSections);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      saveCV({ ...cvData, lastModified: Date.now() });
      setTimeout(() => setIsSaving(false), 500);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      setIsSaving(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportToPDF(cvData, 'cv-render-target');
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      alert('Erreur lors de l\'export PDF. Veuillez réessayer.');
    } finally {
      setIsExporting(false);
    }
  };

  const updatePersonalInfo = (personalInfo: PersonalInfo) => {
    setCvData(prev => ({ ...prev, personalInfo }));
  };

  const updateExperiences = (experiences: Experience[]) => {
    setCvData(prev => ({ ...prev, experiences }));
  };

  const updateEducation = (education: Education[]) => {
    setCvData(prev => ({ ...prev, education }));
  };

  const updateSkills = (skills: Skill[]) => {
    setCvData(prev => ({ ...prev, skills }));
  };

  const updateProjects = (projects: Project[]) => {
    setCvData(prev => ({ ...prev, projects }));
  };

  const updateLanguages = (languages: Language[]) => {
    setCvData(prev => ({ ...prev, languages }));
  };

  const updateInterests = (interests: Interest[]) => {
    setCvData(prev => ({ ...prev, interests }));
  };

  if (previewMode) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header
          currentStep="Aperçu du CV"
          onSave={handleSave}
          onExport={handleExport}
          onHome={onHome}
          isSaving={isSaving}
          isExporting={isExporting}
        />
        <div className="p-6 pt-20">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Aperçu de votre CV</h2>
              <button
                onClick={() => setPreviewMode(false)}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Retour à l'édition
              </button>
            </div>
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              <CVPreview data={cvData} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header
        currentStep="Édition du CV"
        onSave={handleSave}
        onExport={handleExport}
        onHome={onHome}
        isSaving={isSaving}
        isExporting={isExporting}
      />

      <div className="flex h-screen pt-16">
        {/* Editor Panel */}
        <div className={`${showPreview ? 'w-1/2' : 'w-full'} p-6 overflow-y-auto bg-white border-r border-gray-200 transition-all duration-300`}>
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Navigation */}
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">Créateur de CV</h2>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  {showPreview ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                  {showPreview ? 'Masquer' : 'Afficher'} aperçu
                </button>
                <button
                  onClick={() => setPreviewMode(true)}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Aperçu complet
                </button>
              </div>
            </div>

            {/* Template Selection */}
            <FormSection
              title="Template et Style"
              icon={<Palette className="h-5 w-5" />}
              isOpen={openSections.has('template')}
              onToggle={() => toggleSection('template')}
            >
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Choisir un template
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {cvTemplates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setCvData(prev => ({ ...prev, template: template.id }))}
                        className={`p-6 border-2 rounded-xl text-left hover:shadow-lg transition-all duration-200 ${
                          cvData.template === template.id
                            ? 'border-blue-500 bg-blue-50 shadow-md'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <h4 className="font-bold text-gray-900 text-lg mb-2">{template.name}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{template.description}</p>
                        {cvData.template === template.id && (
                          <div className="mt-3 text-blue-600 text-sm font-medium">✓ Sélectionné</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Couleur principale
                  </label>
                  <div className="flex space-x-3">
                    {['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setCvData(prev => ({ ...prev, primaryColor: color }))}
                        className={`w-12 h-12 rounded-full border-4 transition-all hover:scale-110 ${
                          cvData.primaryColor === color ? 'border-gray-800 shadow-lg' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Police de caractère
                  </label>
                  <select
                    value={cvData.fontFamily}
                    onChange={(e) => setCvData(prev => ({ ...prev, fontFamily: e.target.value }))}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  >
                    <option value="Inter, sans-serif">Inter (Sans-serif moderne)</option>
                    <option value="Georgia, serif">Georgia (Serif classique)</option>
                    <option value="system-ui">System UI (Système)</option>
                    <option value="Helvetica, Arial, sans-serif">Helvetica (Professionnel)</option>
                  </select>
                </div>
              </div>
            </FormSection>

            {/* Personal Information */}
            <FormSection
              title="Informations Personnelles"
              icon={<User className="h-5 w-5" />}
              isOpen={openSections.has('personal')}
              onToggle={() => toggleSection('personal')}
              required
            >
              <PersonalInfoForm
                data={cvData.personalInfo}
                onChange={updatePersonalInfo}
              />
            </FormSection>

            {/* Experience */}
            <FormSection
              title="Expérience Professionnelle"
              icon={<Briefcase className="h-5 w-5" />}
              isOpen={openSections.has('experience')}
              onToggle={() => toggleSection('experience')}
            >
              <ExperienceForm
                experiences={cvData.experiences}
                onChange={updateExperiences}
              />
            </FormSection>

            {/* Education */}
            <FormSection
              title="Formation"
              icon={<GraduationCap className="h-5 w-5" />}
              isOpen={openSections.has('education')}
              onToggle={() => toggleSection('education')}
            >
              <EducationForm
                education={cvData.education}
                onChange={updateEducation}
              />
            </FormSection>

            {/* Skills */}
            <FormSection
              title="Compétences"
              icon={<Code className="h-5 w-5" />}
              isOpen={openSections.has('skills')}
              onToggle={() => toggleSection('skills')}
            >
              <SkillsForm
                skills={cvData.skills}
                onChange={updateSkills}
              />
            </FormSection>

            {/* Projects */}
            <FormSection
              title="Projets"
              icon={<FolderOpen className="h-5 w-5" />}
              isOpen={openSections.has('projects')}
              onToggle={() => toggleSection('projects')}
            >
              <ProjectsForm
                projects={cvData.projects}
                onChange={updateProjects}
              />
            </FormSection>

            <FormSection
              title="Langues"
              icon={<Globe className="h-5 w-5" />}
              isOpen={openSections.has('languages')}
              onToggle={() => toggleSection('languages')}
            >
              <LanguagesForm
                languages={cvData.languages}
                onChange={updateLanguages}
              />
            </FormSection>

            <FormSection
              title="Centres d'intérêt"
              icon={<Heart className="h-5 w-5" />}
              isOpen={openSections.has('interests')}
              onToggle={() => toggleSection('interests')}
            >
              <InterestsForm
                interests={cvData.interests}
                onChange={updateInterests}
              />
            </FormSection>
          </div>
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="w-1/2 p-6 overflow-y-auto bg-gray-50">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              <CVPreview data={cvData} className="transform scale-75 origin-top-left" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CVEditorPage;