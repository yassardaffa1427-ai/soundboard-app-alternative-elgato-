import React, { useState, useEffect, useRef } from 'react';
import { Plus, Sparkles, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import SoundCard from './components/SoundCard';
import AddSoundModal from './components/AddSoundModal';
import ActionSheetModal from './components/ActionSheetModal';
import { getAllSounds, saveSound, deleteSound } from './utils/audioStorage';
import { INITIAL_DEFAULT_SOUNDS, playSynthesizedSound } from './utils/defaultSounds';

export default function App() {
  const [sounds, setSounds] = useState([]);
  const [playingId, setPlayingId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isActionSheetOpen, setIsActionSheetOpen] = useState(false);
  const [selectedSound, setSelectedSound] = useState(null);
  const [editingSound, setEditingSound] = useState(null);

  const audioPlayerRef = useRef(new Audio());

  // Load sounds on mount
  useEffect(() => {
    async function loadData() {
      try {
        const stored = await getAllSounds();
        if (stored && stored.length > 0) {
          setSounds(stored);
        } else {
          // Initialize with default presets
          for (const s of INITIAL_DEFAULT_SOUNDS) {
            await saveSound(s);
          }
          setSounds(INITIAL_DEFAULT_SOUNDS);
        }
      } catch (err) {
        console.error('Error loading sounds from IndexedDB:', err);
        setSounds(INITIAL_DEFAULT_SOUNDS);
      }
    }
    loadData();
  }, []);

  // Handle single click / tap to play sound
  const handlePlaySound = (sound) => {
    setPlayingId(sound.id);

    if (sound.audioUrl) {
      try {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.src = sound.audioUrl;
        audioPlayerRef.current.currentTime = 0;
        audioPlayerRef.current.play().catch(e => {
          console.warn('Audio play error, fallback to synth:', e);
          playSynthesizedSound(sound.synthType || 'fahh');
        });
        audioPlayerRef.current.onended = () => setPlayingId(null);
      } catch (e) {
        playSynthesizedSound(sound.synthType || 'fahh');
        setTimeout(() => setPlayingId(null), 600);
      }
    } else {
      // Synthesizer fallback
      playSynthesizedSound(sound.synthType || 'fahh');
      setTimeout(() => setPlayingId(null), 600);
    }
  };

  // Handle long press on a sound card
  const handleLongPress = (sound) => {
    setSelectedSound(sound);
    setIsActionSheetOpen(true);
  };

  // Open modal to add new sound
  const handleOpenAddModal = () => {
    setEditingSound(null);
    setIsAddModalOpen(true);
  };

  // Open modal to edit sound
  const handleEditSound = (sound) => {
    setEditingSound(sound);
    setIsAddModalOpen(true);
  };

  // Save new or updated sound
  const handleSaveSound = async (soundItem) => {
    try {
      await saveSound(soundItem);
      const updated = await getAllSounds();
      setSounds(updated);

      // Trigger celebratory confetti effect
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#3B51CE', '#5268E6', '#FFDE59', '#FFFFFF']
      });
    } catch (err) {
      console.error('Failed to save sound:', err);
    }
  };

  // Delete sound
  const handleDeleteSound = async (id) => {
    try {
      await deleteSound(id);
      const updated = await getAllSounds();
      setSounds(updated);
    } catch (err) {
      console.error('Failed to delete sound:', err);
    }
  };

  // Calculate empty grid slots (ensure at least 6 total items for perfect layout like in Frame 1)
  const totalSlotsCount = Math.max(6, Math.ceil((sounds.length + 1) / 2) * 2);
  const emptySlotsCount = Math.max(1, totalSlotsCount - sounds.length);
  const emptySlots = Array.from({ length: emptySlotsCount }, (_, i) => i);

  return (
    <div className="app-viewport">
      {/* Background Floating Cloud Vectors */}
      <div className="clouds-container">
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="cloud cloud-3" />
      </div>

      {/* Header */}
      <header className="app-header">
        <div className="logo-container">
          <h1 className="app-logo">Ztream</h1>
        </div>

        <div className="creator-badge">
          <span className="badge-icon">🌟</span>
          <span className="badge-text">Elgato alternatif by</span>
          <span className="badge-ig">@yasraffad_sensei</span>
        </div>
      </header>

      {/* Soundboard Grid Content */}
      <main className="soundboard-content">
        <div className="sound-grid">
          {/* Active / Filled Sound Cards */}
          {sounds.map((sound) => (
            <SoundCard
              key={sound.id}
              sound={sound}
              onPlay={handlePlaySound}
              onLongPress={handleLongPress}
              isPlaying={playingId === sound.id}
            />
          ))}

          {/* Empty Add New Slots */}
          {emptySlots.map((index) => (
            <button
              key={`empty-${index}`}
              className="sound-card-empty"
              onClick={handleOpenAddModal}
              aria-label="Add new sound"
            >
              <div className="empty-plus-box">
                <Plus size={20} strokeWidth={2.5} />
              </div>
              <span className="empty-label">add new</span>
            </button>
          ))}
        </div>

        {/* Pro Tip */}
        <div className="tips-bar">
          <Volume2 size={15} />
          <span>Tap untuk putar • Tahan lama (hold) untuk edit / hapus</span>
        </div>
      </main>

      {/* Add / Edit Sound Bottom Sheet Modal (Frame 2) */}
      <AddSoundModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveSound}
        editingSound={editingSound}
      />

      {/* Action Sheet for Long Press (Edit / Remove) */}
      <ActionSheetModal
        isOpen={isActionSheetOpen}
        onClose={() => setIsActionSheetOpen(false)}
        sound={selectedSound}
        onEdit={handleEditSound}
        onDelete={handleDeleteSound}
      />
    </div>
  );
}
