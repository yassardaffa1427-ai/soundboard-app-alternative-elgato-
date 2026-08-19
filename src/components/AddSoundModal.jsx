import React, { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon, Music, Volume2, CheckCircle2 } from 'lucide-react';

export default function AddSoundModal({ isOpen, onClose, onSave, editingSound }) {
  const [render, setRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  const [name, setName] = useState('');
  const [audioData, setAudioData] = useState(null);
  const [audioFileName, setAudioFileName] = useState('');
  const [iconData, setIconData] = useState('');
  const [iconFileName, setIconFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const audioInputRef = useRef(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      setIsClosing(false);
      if (editingSound) {
        setName(editingSound.name || '');
        setAudioData(editingSound.audioUrl || (editingSound.synthType ? 'preset' : null));
        setAudioFileName(editingSound.audioFileName || (editingSound.synthType ? `Preset: ${editingSound.synthType}` : ''));
        setIconData(editingSound.iconUrl || '');
        setIconFileName(editingSound.iconFileName || 'Icon terpasang');
      } else {
        setName('');
        setAudioData(null);
        setAudioFileName('');
        setIconData('');
        setIconFileName('');
      }
      setErrorMsg('');
    } else if (render) {
      // Trigger smooth slide down
      setIsClosing(true);
      const timer = setTimeout(() => {
        setRender(false);
        setIsClosing(false);
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [isOpen, editingSound]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 280);
  };

  if (!render) return null;

  const handleAudioFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAudioFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setAudioData(event.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIconFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setIconData(event.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Silakan masukkan nama sound');
      return;
    }

    // Default icon fallback if user didn't pick an image
    const fallbackIcon = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="%233B51CE"/><text x="50" y="60" font-family="sans-serif" font-size="40" font-weight="bold" fill="white" text-anchor="middle">🔊</text></svg>`;

    const soundItem = {
      id: editingSound ? editingSound.id : `sound-${Date.now()}`,
      name: name.trim(),
      audioUrl: audioData && audioData !== 'preset' ? audioData : (editingSound?.audioUrl || null),
      audioFileName: audioFileName || editingSound?.audioFileName || 'custom-audio.mp3',
      iconUrl: iconData || editingSound?.iconUrl || fallbackIcon,
      iconFileName: iconFileName || editingSound?.iconFileName || '',
      synthType: !audioData && !editingSound?.audioUrl ? (editingSound?.synthType || 'fahh') : null
    };

    onSave(soundItem);
    handleClose();
  };

  return (
    <div className={`modal-overlay ${isClosing ? 'is-closing' : ''}`} onClick={handleClose}>
      <div className={`bottom-sheet ${isClosing ? 'is-closing' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle-bar" onClick={handleClose} />

        <form onSubmit={handleSubmit}>
          <div className="modal-blue-card">
            {/* Field 1: Nama file */}
            <div className="form-group">
              <label className="form-label">Nama file</label>
              <input
                type="text"
                className="form-input-box"
                placeholder="cth. fahh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>

            {/* Field 2: Masukkan file mp3 */}
            <div className="form-group">
              <label className="form-label">Masukkan file mp3</label>
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*,audio/mpeg,audio/mp3"
                style={{ display: 'none' }}
                onChange={handleAudioFileChange}
              />
              <button
                type="button"
                className="file-picker-btn"
                onClick={() => audioInputRef.current?.click()}
              >
                {audioFileName ? (
                  <div className="picker-selected" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={16} color="#3B51CE" />
                    <span>{audioFileName}</span>
                  </div>
                ) : (
                  <span className="picker-placeholder">hanya file mp3</span>
                )}
              </button>
            </div>

            {/* Field 3: Pilih gambar icon */}
            <div className="form-group">
              <label className="form-label">Pilih gambar icon</label>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                style={{ display: 'none' }}
                onChange={handleImageFileChange}
              />
              <button
                type="button"
                className="file-picker-btn"
                onClick={() => imageInputRef.current?.click()}
              >
                <div className="image-picker-preview-box">
                  {iconData ? (
                    <img src={iconData} alt="Preview" />
                  ) : (
                    <ImageIcon size={18} strokeWidth={2} />
                  )}
                </div>
                {iconFileName ? (
                  <span className="picker-selected">{iconFileName}</span>
                ) : (
                  <span className="picker-placeholder">gambar png or jpg 500x500</span>
                )}
              </button>
            </div>

            {errorMsg && (
              <div style={{ color: '#FFE4E6', fontSize: '13px', fontWeight: 600, textAlign: 'center' }}>
                ⚠️ {errorMsg}
              </div>
            )}
          </div>

          {/* CTA Button */}
          <button type="submit" className="cta-submit-btn">
            {editingSound ? 'Simpan Perubahan' : 'Tambahkan'}
          </button>
        </form>
      </div>
    </div>
  );
}
