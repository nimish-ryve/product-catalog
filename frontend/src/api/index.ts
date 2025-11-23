import axios from 'axios';
import { UploadedFile, CatalogContent, GenerateCatalogRequest } from '../types';

const api = axios.create({
  baseURL: '/api',
});

// Upload APIs
export const uploadSingleImage = async (file: File): Promise<UploadedFile> => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post('/upload/single', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.file;
};

export const uploadMultipleImages = async (files: File[]): Promise<UploadedFile[]> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('images', file);
  });
  const response = await api.post('/upload/multiple', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.files;
};

export const deleteImage = async (filename: string): Promise<void> => {
  await api.delete(`/upload/${filename}`);
};

export const listUploadedImages = async (): Promise<UploadedFile[]> => {
  const response = await api.get('/upload');
  return response.data.files;
};

// Catalog APIs
export const generateCatalog = async (request: GenerateCatalogRequest): Promise<CatalogContent> => {
  const response = await api.post('/catalog/generate', request);
  return response.data.catalog;
};

export const analyzeImage = async (filename: string): Promise<string> => {
  const response = await api.post('/catalog/analyze', { image: filename });
  return response.data.analysis;
};

export const listCatalogs = async (): Promise<CatalogContent[]> => {
  const response = await api.get('/catalog');
  return response.data.catalogs;
};

export const getCatalog = async (id: string): Promise<CatalogContent> => {
  const response = await api.get(`/catalog/${id}`);
  return response.data.catalog;
};

export const deleteCatalog = async (id: string): Promise<void> => {
  await api.delete(`/catalog/${id}`);
};
