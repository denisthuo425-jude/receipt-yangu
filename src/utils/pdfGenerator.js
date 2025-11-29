import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (element, fileName = 'receipt.pdf') => {
    if (!element) return;

    try {
        // Use html2canvas to capture the element as an image
        // scale: 2 ensures high resolution (retina quality)
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true, // Helps with loading external images (like logos)
            logging: false,
            backgroundColor: '#ffffff' // Ensure white background
        });

        const imgData = canvas.toDataURL('image/png');

        // Calculate dimensions to fit A4 paper
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
        });

        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        // Add image to PDF
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

        pdf.save(fileName);
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Failed to generate PDF. Please try again.');
    }
};
