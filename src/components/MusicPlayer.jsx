import React, { useRef, useState, useEffect } from 'react';
import { Music, Pause } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import './MusicPlayer.css';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.35;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
    } catch (err) {
      console.warn('Unable to play background music:', err);
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={weddingConfig.music.src}
        loop
        preload="none"
      />
      <button
        type="button"
        className={`music-toggle ${isPlaying ? 'music-toggle--playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Pause Wedding Melody' : 'Play Wedding Melody'}
      >
        <span className="music-toggle__icon">
          {isPlaying ? <Pause size={18} /> : <Music size={18} />}
        </span>
        <span className="music-toggle__label">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>
    </div>
  );
}
