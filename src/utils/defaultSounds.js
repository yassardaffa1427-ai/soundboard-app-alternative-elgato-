// Web Audio API Synthesizers for out-of-the-box playable meme sounds

export const playSynthesizedSound = (type = 'fahh') => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === 'fahh') {
      // Fun goofy cartoon slide whistle / "Fahh" boing effect
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.35);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.65);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.75);
    } else if (type === 'hell_nah') {
      // Deep bass vine boom / "Hell Nah" sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.6);

      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

      // Add noise burst
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.3, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      noise.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      osc.start();
      noise.start();
      osc.stop(ctx.currentTime + 0.65);
    } else {
      // Generic pleasant beep / chime
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.15); // E5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    }
  } catch (err) {
    console.error('Audio playback error:', err);
  }
};

// SVG default avatars resembling the mockup
const avatarFahh = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="20" fill="%23FFF5E4"/><circle cx="60" cy="55" r="32" fill="%23FFE0BD"/><path d="M30 45 C35 20, 85 20, 90 45 C80 30, 40 30, 30 45 Z" fill="%23FFF2B2"/><circle cx="48" cy="54" r="4" fill="%235A4A42"/><circle cx="72" cy="54" r="4" fill="%235A4A42"/><path d="M54 66 Q60 74 66 66" stroke="%23E07A5F" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="42" cy="62" r="6" fill="%23FFB4A2" opacity="0.6"/><circle cx="78" cy="62" r="6" fill="%23FFB4A2" opacity="0.6"/><path d="M35 85 C35 75, 85 75, 85 85 L90 120 L30 120 Z" fill="%23B7E4C7"/></svg>`;

const avatarHellNah = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="20" fill="%23E8E6F8"/><circle cx="60" cy="55" r="32" fill="%23FFD8C2"/><path d="M25 50 C25 15, 95 15, 95 50 C95 75, 85 85, 85 85 L85 45 C75 35, 45 35, 35 45 L35 85 C35 85, 25 75, 25 50 Z" fill="%23433878"/><circle cx="50" cy="54" r="5" fill="%237E60BF"/><circle cx="70" cy="54" r="3" fill="%237E60BF"/><path d="M56 68 Q64 64 68 69" stroke="%23433878" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="44" cy="63" r="5" fill="%23E49BFF" opacity="0.5"/><circle cx="76" cy="63" r="5" fill="%23E49BFF" opacity="0.5"/><path d="M38 88 C38 78, 82 78, 82 88 L88 120 L32 120 Z" fill="%232E236C"/></svg>`;

export const INITIAL_DEFAULT_SOUNDS = [
  {
    id: 'default-fahh',
    name: 'Fahh!!',
    iconUrl: avatarFahh,
    audioUrl: null,
    synthType: 'fahh'
  },
  {
    id: 'default-hell-nah',
    name: 'hell nah',
    iconUrl: avatarHellNah,
    audioUrl: null,
    synthType: 'hell_nah'
  }
];
