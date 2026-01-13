import React, { useRef } from 'react';
import { ITEM_STATUS, CATEGORIES } from '../../constants';

export const ReportModal = ({
  reportType,
  formData,
  imagePreview,
  selectedImage,
  onClose,
  onSubmit,
  onImageChange,
  onFormChange,
  currentUser
}) => {

  const fileInputRef = useRef(null);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleInputChange = (field) => (e) => {
    onFormChange(field, e.target.value);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) return alert("File too large (max 5MB)");
    if (!file.type.startsWith("image/")) return alert("Not an image");

    onImageChange(file);
  };

  const handleUploadClick = () => fileInputRef.current?.click();
  const handleRemoveImage = () => onImageChange(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Wrap in FormData to send image + text
    const fd = new FormData();
    Object.keys(formData).forEach(key => fd.append(key, formData[key]));
    if (selectedImage) fd.append("image", selectedImage);
    fd.append("reportedBy", currentUser?.email || currentUser);
    fd.append("foundBy", currentUser?.email || currentUser);
    fd.append("status", reportType);

    onSubmit(fd);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content report-modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Report {reportType === ITEM_STATUS.LOST ? "Lost" : "Found"} Item</h2>

        <form onSubmit={handleSubmit} className="report-form">
          {/* Image Upload */}
          <div className="form-group">
            <label>Item Image</label>
            {imagePreview ? (
              <div>
                <img src={imagePreview} alt="Preview" style={{ maxWidth: "200px" }} />
                <button type="button" onClick={handleRemoveImage}>Remove</button>
              </div>
            ) : (
              <div
                onClick={handleUploadClick}
                style={{ border: "1px dashed #ccc", padding: "10px", cursor: "pointer" }}
              >
                Click to upload image
              </div>
            )}
            <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleImageUpload} />
          </div>

          {/* Other fields */}
          <input type="text" placeholder="Title" value={formData.title || ""} onChange={handleInputChange("title")} required />
          <select value={formData.category || ""} onChange={handleInputChange("category")} required>
            <option value="">Select Category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <textarea placeholder="Description" value={formData.description || ""} onChange={handleInputChange("description")} required />
          <input type="text" placeholder="Location" value={formData.location || ""} onChange={handleInputChange("location")} required />
          <input type="date" max={today} value={formData.date || ""} onChange={handleInputChange("date")} required />
          <input type="text" placeholder="Contact Info" value={formData.contactInfo || ""} onChange={handleInputChange("contactInfo")} required />

          <button type="submit">Submit {reportType === ITEM_STATUS.LOST ? "Lost" : "Found"} Report</button>
        </form>
      </div>
    </div>
  );
};
