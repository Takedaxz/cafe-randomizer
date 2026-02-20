
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { AMENITIES_MAP } from '../utils/amenities';
import { useToast } from './Toast';

const CafeFormModal = ({ isOpen, onClose, cafeToEdit }) => {
  const { addCafe, updateCafe, deleteCafe } = useCafe();
  const { addToast } = useToast();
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
      updateCafe(cafeToEdit.id, formData);
      addToast('Café updated successfully', 'success');
    } else {
      addCafe(formData);
      addToast('Café added successfully', 'success');
    }
    onClose();
  };

  const handleDelete = () => {
    if (cafeToEdit && window.confirm(`Are you sure you want to delete ${cafeToEdit.name}?`)) {
      deleteCafe(cafeToEdit.id);
      addToast('Café deleted', 'info');
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <div className="modal show">
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <div className="modal-header">
          <h3>{cafeToEdit ? 'Edit Café' : 'Add New Café'}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <form className="cafe-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cafe-name">Café Name *</label>
            <input
              type="text"
              id="cafe-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="cafe-location">Location *</label>
            <input
              type="text"
              id="cafe-location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="Address or direct link (Google Maps, etc.)"
            />
            <small className="form-hint">
              💡 You can enter an address or paste a direct link to maps
            </small>
          </div>
          <div className="form-group">
            <label htmlFor="cafe-rating">Rating</label>
            <select
              id="cafe-rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Star{num > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="cafe-openingHours">Opening Hours</label>
            <input
              type="text"
              id="cafe-openingHours"
              name="openingHours"
              value={formData.openingHours}
              onChange={handleChange}
              placeholder="e.g. 08:00 - 18:30"
            />
          </div>
          <div className="form-group">
            <label htmlFor="cafe-notes">Notes/Review</label>
            <textarea
              id="cafe-notes"
              name="notes"
              rows="2"
              value={formData.notes}
              onChange={handleChange}
              placeholder="e.g. Great Wi-Fi, but crowded on weekends"
            ></textarea>
          </div>
          <div className="form-group">
            <label>Amenities</label>
            <div className="amenities-row">
              {Object.entries(AMENITIES_MAP).map(([key, { label, icon }]) => (
                <label key={key} className="amenity-pill">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(key)}
                    onChange={() => handleAmenityToggle(key)}
                  />
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>{icon} {label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="form-actions">
            {cafeToEdit && (
              <button type="button" className="danger-btn" onClick={handleDelete}>
                Delete
              </button>
            )}
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {cafeToEdit ? 'Save Changes' : 'Save Café'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CafeFormModal;
