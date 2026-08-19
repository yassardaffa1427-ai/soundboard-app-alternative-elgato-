import React, { useState, useRef } from 'react';

export default function SoundCard({ sound, onPlay, onLongPress, isPlaying }) {
  const [isPressing, setIsPressing] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(null);
  const isLongPressTriggered = useRef(false);

  const startPress = (e) => {
    // Prevent right click triggering normal touch
    if (e.button && e.button !== 0) return;
    
    isLongPressTriggered.current = false;
    setIsPressing(true);
    setIsActive(true);

    timerRef.current = setTimeout(() => {
      isLongPressTriggered.current = true;
      setIsPressing(false);
      setIsActive(false);
      if (navigator.vibrate) {
        try { navigator.vibrate(60); } catch (_) {}
      }
      onLongPress(sound);
    }, 500); // 500ms long press threshold
  };

  const endPress = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsPressing(false);
    setIsActive(false);
  };

  const handleClick = (e) => {
    // If long press already happened, don't trigger normal single-click playback
    if (isLongPressTriggered.current) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onPlay(sound);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onLongPress(sound);
  };

  return (
    <button
      className={`sound-card-btn ${isActive ? 'is-active' : ''} ${isPressing ? 'is-pressing' : ''} ${isPlaying ? 'is-playing' : ''}`}
      onMouseDown={startPress}
      onMouseUp={endPress}
      onMouseLeave={endPress}
      onTouchStart={startPress}
      onTouchEnd={endPress}
      onTouchCancel={endPress}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      aria-label={`Sound ${sound.name}`}
    >
      <div className="long-press-ring" />
      <span className="sound-card-title">{sound.name}</span>
      <div className="sound-card-avatar">
        <img src={sound.iconUrl} alt={sound.name} />
      </div>
    </button>
  );
}
