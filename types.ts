
export interface ImageAnalysis {
  subjectType: string;
  diagnosis: string;
  enhancements: {
    brightness: number; // -100 to 100
    contrast: number;   // -100 to 100
    saturation: number; // -100 to 100
    temperature: number; // -100 to 100 (warm/cool)
    sharpness: number;  // 0 to 100
    denoise: number;    // 0 to 100
  };
  suggestions: string[];
}

export interface ProcessedImage {
  originalUrl: string;
  enhancedUrl: string;
  analysis: ImageAnalysis;
}

export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
