//HANDLES REPORT

import { useState, useCallback } from 'react';

const initialFormData = {
  title: '',
  description: '',
  category: '',
  location: '',
  date: new Date().toISOString().split('T')[0],
  contactInfo: ''
};

export const useReportForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const updateFormData = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const handleImageChange = useCallback((file) => {
    if (file) {
      setImageFile(file);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setImageFile(null);
    setImagePreview(null);
  }, []);

  return {
    formData,
    imageFile,
    imagePreview,
    updateFormData,
    handleImageChange,
    resetForm
  };
};