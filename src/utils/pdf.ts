import { CVData } from '../types/cv';

export const exportToPDF = async (cvData: CVData, elementId: string): Promise<void> => {
  try {
    // Import html2pdf dynamically
    const html2pdf = (await import('html2pdf.js')).default;
    
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found for PDF export');
    }

    const opt = {
      margin: 0,
      filename: `CV-${cvData.personalInfo.firstName}-${cvData.personalInfo.lastName}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      }
    };

    await html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error('Erreur lors de l\'export PDF:', error);
    throw new Error('Impossible d\'exporter le PDF. Veuillez réessayer.');
  }
};