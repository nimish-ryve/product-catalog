import { useState } from 'react';
import { Package, History, ChevronRight } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import CatalogGenerator from './components/CatalogGenerator';
import CatalogDisplay from './components/CatalogDisplay';
import { UploadedFile, CatalogContent } from './types';

function App() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [generatedCatalog, setGeneratedCatalog] = useState<CatalogContent | null>(null);
  const [catalogHistory, setCatalogHistory] = useState<CatalogContent[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleCatalogGenerated = (catalog: CatalogContent) => {
    setGeneratedCatalog(catalog);
    setCatalogHistory(prev => [catalog, ...prev]);
  };

  const handleSelectFromHistory = (catalog: CatalogContent) => {
    setGeneratedCatalog(catalog);
    setShowHistory(false);
  };

  const handleNewCatalog = () => {
    setGeneratedCatalog(null);
    setUploadedFiles([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">
                Catalog Management System
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {catalogHistory.length > 0 && (
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <History className="w-4 h-4" />
                  History ({catalogHistory.length})
                </button>
              )}
              {generatedCatalog && (
                <button
                  onClick={handleNewCatalog}
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md transition-colors"
                >
                  New Catalog
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showHistory ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Catalog History</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                Back to editor
              </button>
            </div>
            {catalogHistory.map((catalog) => (
              <div
                key={catalog.id}
                onClick={() => handleSelectFromHistory(catalog)}
                className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:border-primary-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{catalog.title}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(catalog.generatedAt).toLocaleString()}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        ) : generatedCatalog ? (
          <div className="space-y-6">
            <CatalogDisplay catalog={generatedCatalog} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Upload & Generator */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Upload Product Images
                </h2>
                <ImageUpload
                  uploadedFiles={uploadedFiles}
                  setUploadedFiles={setUploadedFiles}
                />
              </div>
            </div>

            {/* Right Column - Generation Controls */}
            <div className="space-y-6">
              <CatalogGenerator
                uploadedFiles={uploadedFiles}
                onCatalogGenerated={handleCatalogGenerated}
              />

              {/* Quick Tips */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                <h4 className="text-sm font-semibold text-blue-900 mb-2">Tips for best results</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Use high-quality, well-lit images</li>
                  <li>• Show the product from multiple angles</li>
                  <li>• Include close-ups of important details</li>
                  <li>• Avoid cluttered backgrounds</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-gray-500 text-center">
            Powered by Google Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
