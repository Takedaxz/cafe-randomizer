import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, Upload, Trash2, Sun, Moon } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import { useCafe } from '../context/CafeContext';
import { useConfirm } from '../context/ConfirmContext';
import { useToast } from './Toast';

const SettingsModal = ({ isOpen, onClose, onOpenHowTo }) => {
    const {
        exportData,
        importData,
        resetDatabase,
        preferences,
        toggleTheme
    } = useCafe();
    const { addToast } = useToast();
    const { confirm } = useConfirm();

    const fileInputRef = useRef(null);

    useScrollLock(isOpen);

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

    const handleReset = async () => {
        const confirmed = await confirm({
            title: 'Reset Application',
            message: 'WARNING: This will delete ALL your saved cafés, history, and settings. This action cannot be undone. Are you sure?',
            confirmText: 'Reset Everything',
            type: 'danger'
        });

        if (confirmed) {
            resetDatabase();
            localStorage.removeItem('cafe_randomizer_v1_howto_seen');
            addToast('Application data has been reset.', 'info');
            onClose();
        }
    };


    return createPortal(
        <div className="fixed inset-0 w-full h-full bg-black/50 z-[1000] flex items-center justify-center p-4 backdrop-blur-[3px] animate-fadeIn" onClick={onClose}>
            <div
                className="bg-modal rounded-[28px] shadow-soft-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto animate-slideIn relative z-[1001] transition-all duration-150 border border-border"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 border-b border-border flex justify-between items-center transition-colors duration-150">
                    <h3 className="m-0 font-display text-2xl text-text-primary transition-colors duration-150">Settings</h3>
                    <button className="bg-transparent border-none text-2xl text-text-secondary cursor-pointer p-1 rounded-sm transition-all duration-150 hover:bg-button-hover hover:text-text-primary" onClick={onClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body p-6 text-left">

                    <div className="settings-section">

                        <div className="setting-row flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <strong>Appearance</strong>
                                    <p className="text-sm text-text-secondary">Switch between light and dark mode</p>
                                </div>
                                <button
                                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-primary-500 text-primary-600 dark:text-primary-400 font-bold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200 min-w-[110px]"
                                    onClick={toggleTheme}
                                >
                                    {preferences.theme === 'dark' ? (
                                        <><Sun size={16} /> Light</>
                                    ) : (
                                        <><Moon size={16} /> Dark</>
                                    )}
                                </button>
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <strong>Export Data</strong>
                                    <p className="text-sm text-text-secondary">Save your list to a JSON file</p>
                                </div>
                                <button
                                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-primary-500 text-primary-600 dark:text-primary-400 font-bold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200 min-w-[110px]"
                                    onClick={handleExport}
                                    title="Download Backup"
                                >
                                    <Download size={16} /> Export
                                </button>
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <strong>Import Data</strong>
                                    <p className="text-sm text-text-secondary">Restore from a backup file</p>
                                </div>
                                <button
                                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-primary-500 text-primary-600 dark:text-primary-400 font-bold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200 min-w-[110px]"
                                    onClick={handleImportClick}
                                    title="Upload Backup"
                                >
                                    <Upload size={16} /> Import
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept=".json"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <strong>Reset Application</strong>
                                    <p className="text-sm text-text-secondary">Clear all data and start fresh</p>
                                </div>
                                <button
                                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-xl border border-error-500 text-error-500 dark:text-error-500 font-bold hover:bg-error-50 dark:hover:bg-error-900/20 transition-all duration-200 min-w-[110px]"
                                    onClick={handleReset}
                                >
                                    <Trash2 size={16} /> Reset
                                </button>
                            </div>

                        </div>
                    </div>

                    <div className="settings-section mt-8">
                        <div className="flex flex-col gap-3">
                            <button
                                className="w-full py-3 px-6 rounded-xl border border-primary-500 text-primary-600 dark:text-primary-400 font-bold hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200"
                                onClick={onOpenHowTo}
                            >
                                Show "How to Use" Guide
                            </button>
                        </div>
                    </div>

                    <div className="settings-section mt-8 text-center text-sm text-text-muted">
                        <p>Café Randomizer v1.0.0</p>
                    </div>

                </div>
            </div>
        </div>,
        document.body
    );
};

export default SettingsModal;
