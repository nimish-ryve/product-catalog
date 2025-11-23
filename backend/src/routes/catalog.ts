import express from 'express';
import { generateCatalogContent, analyzeProductImage, CatalogGenerationRequest } from '../services/gemini';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// In-memory storage for generated catalogs (in production, use a database)
const catalogs: Map<string, any> = new Map();

// Generate catalog content from images
router.post('/generate', async (req, res) => {
  try {
    const { images, productName, description, style, additionalPrompt } = req.body;

    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({ error: 'At least one image is required' });
    }

    // Validate that all images exist
    const uploadsDir = path.join(__dirname, '../../uploads');
    for (const image of images) {
      const imagePath = path.join(uploadsDir, image);
      if (!fs.existsSync(imagePath)) {
        return res.status(404).json({ error: `Image not found: ${image}` });
      }
    }

    const request: CatalogGenerationRequest = {
      images,
      productName,
      description,
      style: style || 'professional',
      additionalPrompt
    };

    const catalogContent = await generateCatalogContent(request);

    // Store the generated catalog
    catalogs.set(catalogContent.id, {
      ...catalogContent,
      images,
      createdAt: new Date().toISOString()
    });

    res.json({
      message: 'Catalog generated successfully',
      catalog: catalogContent
    });
  } catch (error) {
    console.error('Catalog generation error:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to generate catalog content'
    });
  }
});

// Analyze a single product image
router.post('/analyze', async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Image filename is required' });
    }

    const uploadsDir = path.join(__dirname, '../../uploads');
    const imagePath = path.join(uploadsDir, image);

    if (!fs.existsSync(imagePath)) {
      return res.status(404).json({ error: 'Image not found' });
    }

    const analysis = await analyzeProductImage(image);

    res.json({
      message: 'Image analyzed successfully',
      analysis
    });
  } catch (error) {
    console.error('Image analysis error:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to analyze image'
    });
  }
});

// Get all generated catalogs
router.get('/', (req, res) => {
  const allCatalogs = Array.from(catalogs.values())
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ catalogs: allCatalogs });
});

// Get a specific catalog by ID
router.get('/:id', (req, res) => {
  const catalog = catalogs.get(req.params.id);

  if (!catalog) {
    return res.status(404).json({ error: 'Catalog not found' });
  }

  res.json({ catalog });
});

// Delete a catalog
router.delete('/:id', (req, res) => {
  if (!catalogs.has(req.params.id)) {
    return res.status(404).json({ error: 'Catalog not found' });
  }

  catalogs.delete(req.params.id);
  res.json({ message: 'Catalog deleted successfully' });
});

export default router;
