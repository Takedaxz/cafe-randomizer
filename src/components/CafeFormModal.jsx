
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import { useCafe } from '../context/CafeContext';
import { useConfirm } from '../context/ConfirmContext';
import { AMENITIES_MAP } from '../utils/amenities';
import { useToast } from './Toast';

const CafeFormModal = ({ isOpen, onClose, cafeToEdit }) => {
  const { addCafe, updateCafe, deleteCafe } = useCafe();
  const { addToast } = useToast();
  const { confirm } = useConfirm();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    openingHours: '',
    notes: '',
    amenities: [],
  });

  useEffect(() => {
    if (cafeToEdit) {
      setFormData({
        name: cafeToEdit.name,
        location: cafeToEdit.location,
        rating: cafeToEdit.rating,
        openingHours: cafeToEdit.openingHours || '',
        notes: cafeToEdit.notes || '',
        amenities: cafeToEdit.amenities || [],
      });
    } else {
      setFormData({
        name: '',
        location: '',
        rating: 5,
        openingHours: '',
        notes: '',
        amenities: [],
      });
    }
  }, [cafeToEdit, isOpen]);

  useScrollLock(isOpen);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmenityToggle = (key) => {
    setFormData((prev) => {
      const amenities = prev.amenities.includes(key)
        ? prev.amenities.filter((k) => k !== key)
        : [...prev.amenities, key];
      return { ...prev, amenities };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cafeToEdit) {
      const result = updateCafe(cafeToEdit.id, formData);
      if (result.success) {
        addToast('Café updated successfully', 'success');
      } else {
        addToast(result.error, 'error');
        return; // Don't close modal
      }
    } else {
      const result = addCafe(formData);
      if (result.success) {
        addToast('Café added successfully', 'success');
      } else {
        addToast(result.error, 'error');
        return; // Don't close modal
      }
    }
    onClose();
  };

  const handleDelete = async () => {
    if (cafeToEdit && await confirm({ title: 'Delete Café', message: `Are you sure you want to delete ${cafeToEdit.name}?`, type: 'danger' })) {
      deleteCafe(cafeToEdit.id);
      addToast('Café deleted', 'info');
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 w-full h-full bg-black/50 z-[1000] flex items-center justify-center p-4 backdrop-blur-[2px] animate-fadeIn" onClick={onClose}>
      <div
        className="bg-modal rounded-xl shadow-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto animate-slideIn relative z-[1001] transition-all duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-border flex justify-between items-center transition-colors duration-150">
          <h3 className="text-xl font-semibold text-text-primary m-0 transition-colors duration-150">{cafeToEdit ? 'Edit Café' : 'Add New Café'}</h3>
          <button className="bg-transparent border-none text-2xl text-text-secondary cursor-pointer p-1 rounded-sm transition-all duration-150 hover:bg-button-hover hover:text-text-primary" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <form className="p-6" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150" htmlFor="cafe-name">Café Name *</label>
            <input
              type="text"
              id="cafe-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-border rounded-md text-base bg-input text-text-primary transition-colors duration-150 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150" htmlFor="cafe-location">Location *</label>
            <input
              type="text"
              id="cafe-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full p-3 border border-border rounded-md text-base bg-input text-text-primary transition-colors duration-150 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10"
            />
            <small className="block text-xs text-text-muted mt-1 leading-relaxed">
              💡 You can enter an address or paste a direct link to maps
            </small>
          </div>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150" htmlFor="cafe-rating">Rating</label>
            <select
              id="cafe-rating"
              name="rating"
              value={formData.rating}
              className="w-full p-3 border border-border rounded-md text-base bg-input text-text-primary transition-colors duration-150 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Star{num > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150" htmlFor="cafe-openingHours">Opening Hours</label>
            <input
              type="text"
              id="cafe-openingHours"
              name="openingHours"
              value={formData.openingHours}
              onChange={handleChange}
              placeholder="e.g. 08:00 - 18:30"
              className="w-full p-3 border border-border rounded-md text-base bg-input text-text-primary transition-colors duration-150 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10"
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150" htmlFor="cafe-notes">Notes/Review</label>
            <textarea
              id="cafe-notes"
              name="notes"
              rows="2"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Great Wi-Fi, but crowded on weekends"
              className="w-full p-3 border border-border rounded-md text-base bg-input text-text-primary transition-colors duration-150 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10"
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="block font-medium text-text-primary mb-2 transition-colors duration-150">Amenities</label>
            <div className="flex flex-wrap gap-3 mt-1">
              {Object.entries(AMENITIES_MAP).map(([key, { label, icon }]) => (
                <label key={key} className="relative flex items-center bg-[#f5f5f5] dark:bg-[#3a3a3a] border-2 border-[#e0e0e0] dark:border-transparent rounded-full py-1.5 px-4 cursor-pointer transition-all duration-200 select-none text-inherit hover:bg-[#e0e0e0] dark:hover:bg-[#4a4a4a] hover:border-[#bdbdbd] has-[:checked]:bg-[#fff3e0] dark:has-[:checked]:bg-[#ff9800]/20 has-[:checked]:border-[#ff9800] has-[:checked]:text-[#ff9800] dark:shadow-[2px_2px_6px_#181a1f,-2px_-2px_6px_#2e323a]">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(key)}
                    onChange={() => handleAmenityToggle(key)}
                    className="absolute opacity-0 w-0 h-0 m-0 pointer-events-none"
                  />
                  <span className="flex items-center gap-1">{icon} {label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-border transition-colors duration-150">
            {cafeToEdit && (
              <button type="button" className="bg-[#e53935] text-white border border-transparent rounded-md py-2 px-5 text-base font-medium cursor-pointer transition-colors duration-200 hover:bg-[#b71c1c] focus:outline-none min-w-[44px] min-h-[44px] inline-flex items-center justify-center box-border" onClick={handleDelete}>
                Delete
              </button>
            )}
            <button type="button" className="bg-card text-text-primary border border-border py-2 px-5 rounded-md font-medium cursor-pointer transition-colors duration-200 hover:bg-button-hover min-w-[44px] min-h-[44px] inline-flex items-center justify-center box-border" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="bg-primary-500 text-white border-none py-2 px-5 rounded-md font-medium cursor-pointer transition-colors duration-200 hover:bg-primary-600 min-w-[44px] min-h-[44px] inline-flex items-center justify-center box-border">
              {cafeToEdit ? 'Save Changes' : 'Save Café'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default CafeFormModal;
