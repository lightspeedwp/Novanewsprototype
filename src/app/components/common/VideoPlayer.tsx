import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipBack,
  SkipForward,
  Settings,
  Download,
} from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number) => void;
}

/**
 * VideoPlayer - Custom video player with NovaNews branding
 */
export const VideoPlayer = ({
  src,
  poster,
  autoPlay = false,
  muted = false,
  loop = false,
  controls = true,
  className = '',
  onEnded,
  onTimeUpdate,
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(muted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      onTimeUpdate?.(video.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onEnded?.();
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [onTimeUpdate, onEnded]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const time = parseFloat(e.target.value);
    video.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const newVolume = parseFloat(e.target.value);
    video.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!isFullscreen) {
      if (container.requestFullscreen) {
        container.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  const skip = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.max(0, Math.min(duration, currentTime + seconds));
  };

  const formatTime = (time: number) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds
        .toString()
        .padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  return (
    <div
      ref={containerRef}
      className={`relative bg-black ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        onClick={togglePlay}
        className="w-full h-full"
      />

      {controls && (
        <div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Progress bar */}
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 mb-3 bg-gray-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#D3000D] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Play/Pause */}
              <button
                onClick={togglePlay}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              {/* Skip buttons */}
              <button
                onClick={() => skip(-10)}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              >
                <SkipBack size={18} />
              </button>
              <button
                onClick={() => skip(10)}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              >
                <SkipForward size={18} />
              </button>

              {/* Time */}
              <span className="text-white text-sm font-medium">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Volume */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX size={18} />
                  ) : (
                    <Volume2 size={18} />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
              </div>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Play button overlay (when paused) */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-all hover:bg-black/40"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full flex items-center justify-center text-white shadow-2xl">
            <Play size={32} className="ml-1" />
          </div>
        </button>
      )}
    </div>
  );
};

/**
 * SimpleVideoPlayer - Basic video player
 */
export const SimpleVideoPlayer = ({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) => {
  return (
    <video src={src} poster={poster} controls className="w-full rounded-lg">
      Your browser does not support the video tag.
    </video>
  );
};

/**
 * EmbeddedVideo - YouTube/Vimeo embed
 */
export const EmbeddedVideo = ({
  url,
  title = 'Video',
  aspectRatio = '16/9',
}: {
  url: string;
  title?: string;
  aspectRatio?: string;
}) => {
  const getEmbedUrl = (url: string) => {
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.includes('youtu.be')
        ? url.split('/').pop()
        : new URLSearchParams(new URL(url).search).get('v');
      return `https://www.youtube.com/embed/${videoId}`;
    }

    // Vimeo
    if (url.includes('vimeo.com')) {
      const videoId = url.split('/').pop();
      return `https://player.vimeo.com/video/${videoId}`;
    }

    return url;
  };

  return (
    <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio }}>
      <iframe
        src={getEmbedUrl(url)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
};

/**
 * VideoGallery - Grid of videos (NovaNews)
 */
export const VideoGallery = ({
  videos,
  columns = 2,
}: {
  videos: Array<{
    id: string;
    src: string;
    poster: string;
    title: string;
    duration: string;
    views?: number;
  }>;
  columns?: 2 | 3 | 4;
}) => {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {videos.map((video) => (
        <div key={video.id} className="group cursor-pointer">
          <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden mb-3">
            <img
              src={video.poster}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />

            {/* Play overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full flex items-center justify-center text-white shadow-xl">
                <Play size={24} className="ml-1" />
              </div>
            </div>

            {/* Duration */}
            <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs font-bold rounded">
              {video.duration}
            </div>
          </div>

          <h3 className="font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
            {video.title}
          </h3>

          {video.views !== undefined && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {video.views.toLocaleString()} views
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * VideoCard - Video card with preview (NovaNews)
 */
export const VideoCard = ({
  video,
  onClick,
}: {
  video: {
    src: string;
    poster: string;
    title: string;
    description?: string;
    duration: string;
    category?: string;
    date?: string;
  };
  onClick: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-800">
        <img
          src={video.poster}
          alt={video.title}
          className="w-full h-full object-cover"
        />

        {/* Play overlay */}
        <div className="absolute inset-0 bg-black/30 hover:bg-black/40 transition-all flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full flex items-center justify-center text-white shadow-xl">
            <Play size={24} className="ml-1" />
          </div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs font-bold rounded">
          {video.duration}
        </div>
      </div>

      <div className="p-4">
        {video.category && (
          <span className="inline-block px-2 py-1 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded mb-2">
            {video.category}
          </span>
        )}

        <h3 className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {video.title}
        </h3>

        {video.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
            {video.description}
          </p>
        )}

        {video.date && (
          <p className="text-xs text-gray-500 dark:text-gray-500">{video.date}</p>
        )}
      </div>
    </div>
  );
};

/**
 * LiveVideoPlayer - Live stream player (NovaNews)
 */
export const LiveVideoPlayer = ({
  src,
  title,
  viewers,
}: {
  src: string;
  title: string;
  viewers?: number;
}) => {
  return (
    <div className="relative">
      <VideoPlayer src={src} autoPlay />

      {/* Live badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-full shadow-lg">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-sm font-bold">LIVE</span>
        </div>

        {viewers !== undefined && (
          <div className="px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white rounded-full text-sm font-medium">
            {viewers.toLocaleString()} watching
          </div>
        )}
      </div>

      {/* Title */}
      <div className="absolute bottom-20 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
    </div>
  );
};
