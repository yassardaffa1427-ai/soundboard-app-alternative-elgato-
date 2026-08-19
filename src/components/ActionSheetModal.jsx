import React from 'react';
import { Edit3, Trash2, X } from 'lucide-react';

export default function ActionSheetModal({ isOpen, onClose, sound, onEdit, onDelete }) {
  if (!isOpen || !sound) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle-bar" onClick={onClose} />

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
              onClose();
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
                onClose();
              }
            }}
          >
            <Trash2 size={18} />
            <span>Hapus Soundboard</span>
          </button>

          <button
            className="action-option-btn action-btn-cancel"
            onClick={onClose}
          >
            <X size={18} />
            <span>Batal</span>
          </button>
        </div>
      </div>
    </div>
  );
}
