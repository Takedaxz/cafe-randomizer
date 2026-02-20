
import React, { useRef } from 'react';
import { X, Download, Upload, Trash2 } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { useToast } from './Toast';

const SettingsModal = ({ isOpen, onClose, onOpenHowTo }) => {
    const {
        exportData,
        importData,
        resetDatabase
    } = useCafe();
    const { addToast } = useToast();

    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleExport = () => {
        const dataStr = exportData();
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

        const exportFileDefaultName = `cafe-randomizer-backup-${new Date().toISOString().slice(0, 10)}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        addToast('Data exported successfully', 'success');
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const result = importData(event.target.result);
            if (result.success) {
                addToast('Data import successful!', 'success');
                onClose();
            } else {
                addToast('Import failed: ' + result.error, 'error');
            }
        };
        reader.readAsText(file);
        // Reset input
        e.target.value = null;
    };

    const handleReset = () => {
        if (window.confirm('WARNING: This will delete ALL your saved cafés, history, and settings. This action cannot be undone. Are you sure?')) {
            resetDatabase();
            addToast('Application data has been reset.', 'info');
            onClose();
        }
    };

    return (
        <div className="modal show">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h3>Settings</h3>
                    <button className="modal-close" onClick={onClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body" style={{ padding: '1.5rem', textAlign: 'left' }}>

                    <div className="settings-section">
                        <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Data Management</h4>

                        <div className="setting-row" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <strong>Export Data</strong>
                                    <p style={{ fontSize: '0.9em', color: 'var(--text-secondary)' }}>Save your list to a JSON file</p>
                                </div>
                                <button className="secondary-btn" onClick={handleExport} title="Download Backup">
                                    <Download size={16} style={{ marginRight: '8px' }} /> Export
                                </button>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <strong>Import Data</strong>
                                    <p style={{ fontSize: '0.9em', color: 'var(--text-secondary)' }}>Restore from a backup file</p>
                                </div>
                                <button className="secondary-btn" onClick={handleImportClick} title="Upload Backup">
                                    <Upload size={16} style={{ marginRight: '8px' }} /> Import
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    style={{ display: 'none' }}
                                    accept=".json"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <strong>Reset Application</strong>
                                    <p style={{ fontSize: '0.9em', color: 'var(--text-secondary)' }}>Clear all data and start fresh</p>
                                </div>
                                <button className="danger-btn" onClick={handleReset} style={{ padding: '0.6em 1em' }}>
                                    <Trash2 size={16} style={{ marginRight: '8px' }} /> Reset
                                </button>
                            </div>

                        </div>
                    </div>

                    <div className="settings-section" style={{ marginTop: '2rem' }}>
                        <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Help</h4>
                        <button className="secondary-btn" onClick={onOpenHowTo} style={{ width: '100%' }}>
                            Show "How to Use" Guide
                        </button>
                    </div>

                    <div className="settings-section" style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9em', color: 'var(--text-tertiary)' }}>
                        <p>Café Randomizer v1.0.0 (React)</p>
                        <p>Built with Vite & React</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
