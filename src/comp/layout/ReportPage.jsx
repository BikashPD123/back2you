import React, { useState } from "react";
import axios from "axios";
import { ReportModal } from "../modals/ReportModal";

export default function ReportPage({ currentUser }) {
    const [formData, setFormData] = useState({});
    const [imagePreview, setImagePreview] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [showModal, setShowModal] = useState(true); // open modal

    const handleFormChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleImageChange = (file) => {
        setSelectedImage(file);
        setImagePreview(file ? URL.createObjectURL(file) : null);
    };

    const handleSubmit = async (formData) => {
        try {
            const res = await axios.post("http://localhost:8080/report", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            alert("Report submitted!");
            setFormData({});
            setSelectedImage(null);
            setImagePreview(null);
            setShowModal(false);
            console.log(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to submit report");
        }
    };

    return (
        <>
            {showModal && (
                <ReportModal
                    reportType="Lost"
                    formData={formData}
                    imagePreview={imagePreview}
                    selectedImage={selectedImage}
                    onClose={() => setShowModal(false)}
                    onFormChange={handleFormChange}
                    onImageChange={handleImageChange}
                    onSubmit={handleSubmit}
                    currentUser={currentUser}
                />
            )}
        </>
    );
}
