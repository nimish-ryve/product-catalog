import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { UploadedFile, CatalogContent, CatalogStyle } from '../types';
import { generateCatalog } from '../api';

interface CatalogGeneratorProps {
  uploadedFiles: UploadedFile[];
  onCatalogGenerated: (catalog: CatalogContent) => void;
}

export const CatalogGenerator: React.FC<CatalogGeneratorProps> = ({
  uploadedFiles,
  onCatalogGenerated,
}) => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [style, setStyle] = useState<CatalogStyle>('professional');
  const [additionalPrompt, setAdditionalPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (uploadedFiles.length === 0) {
      setError('Please upload at least one image');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const catalog = await generateCatalog({
        images: uploadedFiles.map(f => f.filename),
        productName: productName || undefined,
        description: description || undefined,
        style,
        additionalPrompt: additionalPrompt || undefined,
      });
      onCatalogGenerated(catalog);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate catalog';
      setError(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const styleOptions: { value: CatalogStyle; label: string; description: string }[] = [
    { value: 'professional', label: 'Professional', description: 'Formal and business-oriented' },
    { value: 'modern', label: 'Modern', description: 'Contemporary and trendy' },
    { value: 'minimal', label: 'Minimal', description: 'Clean and simple' },
    { value: 'creative', label: 'Creative', description: 'Unique and artistic' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Catalog</h3>

      <div className="space-y-4">
        <div>
          <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">
            Product Name (optional)
          </label>
          <input
            id="productName"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="AI will detect from images if not provided"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Additional Context (optional)
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide any additional context about the product..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Catalog Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {styleOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setStyle(option.value)}
                className={`
                  p-3 text-left rounded-md border transition-colors
                  ${style === option.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="font-medium text-sm">{option.label}</div>
                <div className="text-xs text-gray-500">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="additionalPrompt" className="block text-sm font-medium text-gray-700 mb-1">
            Special Instructions (optional)
          </label>
          <textarea
            id="additionalPrompt"
            value={additionalPrompt}
            onChange={(e) => setAdditionalPrompt(e.target.value)}
            placeholder="Any specific requirements for the catalog content..."
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {error && (
          <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={isGenerating || uploadedFiles.length === 0}
          className={`
            w-full py-3 px-4 rounded-md font-medium flex items-center justify-center gap-2
            ${isGenerating || uploadedFiles.length === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary-600 text-white hover:bg-primary-700'
            }
          `}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating with Gemini AI...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Catalog
            </>
          )}
        </button>

        {uploadedFiles.length === 0 && (
          <p className="text-sm text-gray-500 text-center">
            Upload images above to enable catalog generation
          </p>
        )}
      </div>
    </div>
  );
};

export default CatalogGenerator;
