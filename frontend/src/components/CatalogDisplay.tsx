import React from 'react';
import { Copy, Check, Tag, DollarSign, FileText, Hash } from 'lucide-react';
import { CatalogContent } from '../types';

interface CatalogDisplayProps {
  catalog: CatalogContent;
}

export const CatalogDisplay: React.FC<CatalogDisplayProps> = ({ catalog }) => {
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyButton: React.FC<{ text: string; field: string }> = ({ text, field }) => (
    <button
      onClick={() => copyToClipboard(text, field)}
      className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
      title="Copy to clipboard"
    >
      {copiedField === field ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
        <h2 className="text-xl font-bold text-white">{catalog.title}</h2>
        <p className="text-primary-100 text-sm mt-1">
          Generated on {new Date(catalog.generatedAt).toLocaleString()}
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Description */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Description
            </h3>
            <CopyButton text={catalog.description} field="description" />
          </div>
          <p className="text-gray-700 whitespace-pre-line">{catalog.description}</p>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Key Features
          </h3>
          <ul className="space-y-2">
            {catalog.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary-500 mt-1">•</span>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Specifications */}
        {Object.keys(catalog.specifications).length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Specifications
            </h3>
            <div className="bg-gray-50 rounded-md p-4">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(catalog.specifications).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs font-medium text-gray-500">{key}</dt>
                    <dd className="text-sm text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Suggested Price */}
        {catalog.suggestedPrice && (
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Suggested Price
            </h3>
            <p className="text-2xl font-bold text-primary-600">{catalog.suggestedPrice}</p>
          </div>
        )}

        {/* Marketing Copy */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Marketing Copy
            </h3>
            <CopyButton text={catalog.marketingCopy} field="marketing" />
          </div>
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-md p-4 border-l-4 border-primary-500">
            <p className="text-gray-700 italic">{catalog.marketingCopy}</p>
          </div>
        </div>

        {/* SEO Keywords */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Hash className="w-4 h-4" />
            SEO Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {catalog.seoKeywords.map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatalogDisplay;
