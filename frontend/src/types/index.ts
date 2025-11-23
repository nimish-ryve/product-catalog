export interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  url: string;
}

export interface CatalogContent {
  id: string;
  title: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  suggestedPrice?: string;
  marketingCopy: string;
  seoKeywords: string[];
  generatedAt: string;
  images?: string[];
}

export interface GenerateCatalogRequest {
  images: string[];
  productName?: string;
  description?: string;
  style?: 'professional' | 'modern' | 'minimal' | 'creative';
  additionalPrompt?: string;
}

export type CatalogStyle = 'professional' | 'modern' | 'minimal' | 'creative';
