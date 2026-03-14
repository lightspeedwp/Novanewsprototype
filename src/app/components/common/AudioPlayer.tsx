import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Music,
  Download,
} from 'lucide-react';

interface AudioPlayerProps {
  src: string;
  title?: string;
  artist?: string;
  album?: string;
  artwork?: string;
  autoPlay?: boolean;
  loop?: boolean;
  showPlaylist?: boolean;
  onEnded?: () => void;
  className?: string;
}

/**
 * AudioPlayer - Custom audio player with NovaNews branding
 */
export const AudioPlayer = ({
  src,
  title = 'Unknown Track',
  artist,
  album,
  artwork,
  autoPlay = false,
  loop = false,
  showPlaylist = false,
  onEnded,
  className = '',
}: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(loop);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onEnded?.();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onEnded]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const time = parseFloat(e.target.value);
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newVolume = parseFloat(e.target.value);
    audio.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleLoop = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = !isLooping;
    setIsLooping(!isLooping);
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Math.max(0, Math.min(duration, currentTime + seconds));
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg ${className}`}>
      <audio ref={audioRef} src={src} autoPlay={autoPlay} loop={isLooping} />

      <div className="p-6">
        {/* Artwork and Info */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg flex-shrink-0 overflow-hidden">
            {artwork ? (
              <img src={artwork} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <Music size={32} />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white mb-1 truncate">
              {title}
            </h3>
            {artist && (
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                {artist}
              </p>
            )}
            {album && (
              <p className="text-xs text-gray-500 dark:text-gray-500 truncate">
                {album}
              </p>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-[#D3000D] [&::-webkit-slider-thumb]:to-[#D70025] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
          />

          <div className="flex items-center justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Volume */}
            <button
              onClick={toggleMute}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 h-1 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-gray-600 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </div>

          {/* Playback controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => skip(-10)}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <SkipBack size={20} />
            </button>

            <button
              onClick={togglePlay}
              className="w-12 h-12 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-full flex items-center justify-center hover:shadow-lg transition-shadow"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>

            <button
              onClick={() => skip(10)}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <SkipForward size={20} />
            </button>
          </div>

          {/* Options */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLoop}
              className={`p-2 transition-colors ${
                isLooping
                  ? 'text-[#D3000D] dark:text-[#D70025]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Repeat size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * CompactAudioPlayer - Minimal audio player
 */
export const CompactAudioPlayer = ({
  src,
  title,
}: {
  src: string;
  title?: string;
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <audio ref={audioRef} src={src} />

      <button
        onClick={togglePlay}
        className="w-10 h-10 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-full flex items-center justify-center hover:shadow-md transition-shadow flex-shrink-0"
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>

      <div className="flex-1 min-w-0">
        {title && (
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1 truncate">
            {title}
          </p>
        )}
        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Playlist - Audio playlist (NovaNews podcasts)
 */
export const Playlist = ({
  tracks,
  currentTrack,
  onTrackSelect,
}: {
  tracks: Array<{
    id: string;
    title: string;
    artist?: string;
    duration: string;
    src: string;
  }>;
  currentTrack?: string;
  onTrackSelect: (trackId: string) => void;
}) => {
  return (
    <div className="space-y-1">
      {tracks.map((track, index) => {
        const isActive = track.id === currentTrack;

        return (
          <button
            key={track.id}
            onClick={() => onTrackSelect(track.id)}
            className={`w-full p-3 flex items-center gap-3 rounded-lg transition-all text-left ${
              isActive
                ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            <div className="w-8 text-center flex-shrink-0">
              {isActive ? (
                <div className="flex gap-0.5 items-end justify-center h-4">
                  <div className="w-0.5 bg-white animate-pulse" style={{ height: '60%' }} />
                  <div className="w-0.5 bg-white animate-pulse" style={{ height: '100%', animationDelay: '0.2s' }} />
                  <div className="w-0.5 bg-white animate-pulse" style={{ height: '80%', animationDelay: '0.4s' }} />
                </div>
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{track.title}</p>
              {track.artist && (
                <p className={`text-xs truncate ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                  {track.artist}
                </p>
              )}
            </div>

            <span className="text-sm flex-shrink-0">{track.duration}</span>
          </button>
        );
      })}
    </div>
  );
};

/**
 * PodcastPlayer - Podcast episode player (NovaNews)
 */
export const PodcastPlayer = ({
  episode,
}: {
  episode: {
    title: string;
    show: string;
    description: string;
    artwork: string;
    src: string;
    duration: string;
    publishDate: string;
  };
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden">
      {/* Episode info */}
      <div className="p-6 border-b border-gray-200 dark:border-border">
        <div className="flex gap-4">
          <img
            src={episode.artwork}
            alt={episode.show}
            className="w-32 h-32 rounded-lg object-cover flex-shrink-0"
          />

          <div className="flex-1">
            <span className="inline-block px-2 py-1 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded mb-2">
              PODCAST
            </span>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {episode.title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {episode.show}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {episode.publishDate} • {episode.duration}
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-700 dark:text-gray-300 mt-4 line-clamp-3">
          {episode.description}
        </p>
      </div>

      {/* Player */}
      <div className="p-4">
        <CompactAudioPlayer src={episode.src} />
      </div>
    </div>
  );
};

/**
 * WaveformPlayer - Audio player with waveform visualization
 */
export const WaveformPlayer = ({
  src,
  title,
  waveformData,
}: {
  src: string;
  title?: string;
  waveformData?: number[];
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    return () => audio.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  const defaultWaveform = Array.from({ length: 100 }, () => Math.random() * 100);
  const waveform = waveformData || defaultWaveform;

  return (
    <div className="p-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg">
      <audio ref={audioRef} src={src} />

      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          className="w-12 h-12 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-full flex items-center justify-center hover:shadow-lg transition-shadow flex-shrink-0"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
        </button>

        <div className="flex-1 relative h-16">
          {/* Waveform */}
          <div className="flex items-center justify-between h-full gap-px">
            {waveform.map((height, index) => (
              <div
                key={index}
                className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full relative overflow-hidden"
                style={{ height: `${height}%` }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all"
                  style={{
                    opacity: (index / waveform.length) * 100 <= progress ? 1 : 0,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {title && (
        <p className="text-sm text-gray-700 dark:text-gray-300 mt-3 truncate">
          {title}
        </p>
      )}
    </div>
  );
};
