import { CVData } from '../types/cv';

const STORAGE_KEY = 'cv-generator-data';
const AUTO_SAVE_KEY = 'cv-generator-autosave';

export const saveCV = (data: CVData, isAutoSave = false): void => {
  try {
    const key = isAutoSave ? AUTO_SAVE_KEY : STORAGE_KEY;
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
  }
};

export const loadCV = (): CVData | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const autoSaved = localStorage.getItem(AUTO_SAVE_KEY);
    
    // Prioriser l'auto-sauvegarde si elle est plus récente
    if (autoSaved && saved) {
      const autoSaveData = JSON.parse(autoSaved);
      const savedData = JSON.parse(saved);
      return autoSaveData.lastModified > savedData.lastModified ? autoSaveData : savedData;
    }
    
    return saved ? JSON.parse(saved) : (autoSaved ? JSON.parse(autoSaved) : null);
  } catch (error) {
    console.error('Erreur lors du chargement:', error);
    return null;
  }
};

export const clearCV = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(AUTO_SAVE_KEY);
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
  }
};

export const hasExistingCV = (): boolean => {
  return !!(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(AUTO_SAVE_KEY));
};