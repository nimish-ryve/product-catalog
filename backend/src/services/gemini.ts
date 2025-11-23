import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

export interface CatalogGenerationRequest {
  images: string[];
  productName?: string;
  description?: string;
  style?: 'professional' | 'modern' | 'minimal' | 'creative';
  additionalPrompt?: string;
}

export interface CatalogGenerationResponse {
  id: string;
  title: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  suggestedPrice?: string;
  marketingCopy: string;
  seoKeywords: string[];
  generatedAt: string;
}

function fileToGenerativePart(filePath: string) {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.join(__dirname, '../../uploads', filePath);

  const data = fs.readFileSync(absolutePath);
  const base64Data = data.toString('base64');

  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp'
  };

  return {
    inlineData: {
      data: base64Data,
      mimeType: mimeTypes[ext] || 'image/jpeg'
    }
  };
}

export async function generateCatalogContent(request: CatalogGenerationRequest): Promise<CatalogGenerationResponse> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const styleDescriptions = {
    professional: 'formal, business-oriented, and sophisticated',
    modern: 'contemporary, trendy, and sleek',
    minimal: 'clean, simple, and understated',
    creative: 'unique, artistic, and imaginative'
  };

  const styleGuide = request.style ? styleDescriptions[request.style] : styleDescriptions.professional;

  const prompt = `You are a professional product catalog creator. Analyze the provided product image(s) and create comprehensive catalog content.

${request.productName ? `Product Name: ${request.productName}` : 'Identify the product from the images.'}
${request.description ? `Additional Context: ${request.description}` : ''}
${request.additionalPrompt ? `Special Instructions: ${request.additionalPrompt}` : ''}

Style: ${styleGuide}

Please provide the following in JSON format:
{
  "title": "Product title/name",
  "description": "Detailed product description (2-3 paragraphs)",
  "features": ["Array of key product features"],
  "specifications": {"Key specification pairs like dimensions, materials, etc."},
  "suggestedPrice": "Suggested retail price range if applicable",
  "marketingCopy": "Compelling marketing text for advertisements",
  "seoKeywords": ["Array of SEO keywords for online listings"]
}

Be specific and detailed based on what you can observe in the images. If you cannot determine certain specifications, make reasonable assumptions based on the product type.`;

  try {
    const imageParts = request.images.map(img => fileToGenerativePart(img));

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse Gemini response as JSON');
    }

    const catalogData = JSON.parse(jsonMatch[0]);

    return {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      ...catalogData,
      generatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

export async function analyzeProductImage(imagePath: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

  const prompt = `Analyze this product image and provide a brief description of what you see. Include:
  - Product type/category
  - Key visible features
  - Colors and materials
  - Estimated quality/market segment`;

  try {
    const imagePart = fileToGenerativePart(imagePath);
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Image analysis error:', error);
    throw error;
  }
}
