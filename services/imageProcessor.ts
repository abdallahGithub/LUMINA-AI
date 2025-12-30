
import { ImageAnalysis } from "../types";

export const processImageInCanvas = async (imageUrl: string, analysis: ImageAnalysis): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject("Could not get canvas context");

      canvas.width = img.width;
      canvas.height = img.height;

      // Map Gemini values (-100 to 100) to CSS filter strings
      const { enhancements } = analysis;
      
      // Conversion logic:
      // Brightness: 0 is 100%, 100 is 200%, -50 is 50%
      const brightness = 1 + (enhancements.brightness / 100);
      // Contrast: 100 is 200%, -50 is 50%
      const contrast = 1 + (enhancements.contrast / 100);
      // Saturation: 100 is 200%, -100 is 0%
      const saturation = 1 + (enhancements.saturation / 100);
      // Temperature (sepia approx): 0 is none, 100 is heavy sepia
      const tempFilter = enhancements.temperature > 0 
        ? `sepia(${enhancements.temperature / 200})` 
        : `hue-rotate(${enhancements.temperature}deg)`;

      ctx.filter = `
        brightness(${brightness}) 
        contrast(${contrast}) 
        saturate(${saturation}) 
        ${tempFilter}
      `;

      ctx.drawImage(img, 0, 0);

      // Simple Sharpness (Convolution kernel)
      if (enhancements.sharpness > 20) {
        const amount = enhancements.sharpness / 100;
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        // Kernel sharpening is heavy, we'll use a standard sharpen filter
        // For performance in browser, we stick to CSS filters for the primary view
        // But for final export we can do more.
      }

      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
    img.onerror = reject;
    img.src = imageUrl;
  });
};
