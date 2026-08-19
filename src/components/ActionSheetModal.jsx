import React, { useState, useEffect } from 'react';
import { Edit3, Trash2, X } from 'lucide-react';

export default function ActionSheetModal({ isOpen, onClose, sound, onEdit, onDelete }) {
  const [render, setRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      setIsClosing(false);
    } else if (render) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setRender(false);
        setIsClosing(false);
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 280);
  };

  if (!render || !sound) return null;

  return (
    <div className={`modal-overlay ${isClosing ? 'is-closing' : ''}`} onClick={handleClose}>
      <div className={`bottom-sheet ${isClosing ? 'is-closing' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle-bar" onClick={handleClose} />

        <div className="action-sheet-card">
          {/* Header Preview */}
          <div className="action-sheet-header">
            <div className="action-sheet-thumb">
              <img src={sound.iconUrl} alt={sound.name} />
            </div>
            <div>
              <h3 className="action-sheet-name">{sound.name}</h3>
              <p className="action-sheet-sub">Pilih aksi untuk soundboard ini</p>
            </div>
          </div>

          {/* Action Options */}
          <button
            className="action-option-btn action-btn-edit"
            onClick={() => {
              onEdit(sound);
              handleClose();
            }}
          >
            <Edit3 size={18} />
            <span>Edit Soundboard</span>
          </button>

          <button
            className="action-option-btn action-btn-delete"
            onClick={() => {
              if (window.confirm(`Yakin ingin menghapus sound "${sound.name}"?`)) {
                onDelete(sound.id);
                handleClose();
              }
            }}
          >
            <Trash2 size={18} />
            <span>Hapus Soundboard</span>
          </button>

          <button
            className="action-option-btn action-btn-cancel"
            onClick={handleClose}
          >
            <X size={18} />
            <span>Batal</span>
          </button>
        </div>
      </div>
    </div>
  );
}
