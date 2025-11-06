import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { AudioFile } from '../types';

interface WaveformPlayerProps {
  audioFile: AudioFile;
  apiBaseUrl: string;
}

const WaveformPlayer = ({ audioFile, apiBaseUrl }: WaveformPlayerProps) => {
  const waveformRef = useRef<HTMLDivElement>(null);
  const wavesurfer = useRef<WaveSurfer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!waveformRef.current) return;

    // Initialize WaveSurfer
    wavesurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: '#4a90e2',
      progressColor: '#2563eb',
      cursorColor: '#1e40af',
      barWidth: 2,
      barRadius: 3,
      cursorWidth: 1,
      height: 128,
      barGap: 2,
    });

    // Load audio file
    const audioUrl = `${apiBaseUrl}/audio-files/${audioFile.id}/download`;
    wavesurfer.current.load(audioUrl);

    // Event listeners
    wavesurfer.current.on('ready', () => {
      setDuration(wavesurfer.current?.getDuration() || 0);
    });

    wavesurfer.current.on('audioprocess', () => {
      setCurrentTime(wavesurfer.current?.getCurrentTime() || 0);
    });

    wavesurfer.current.on('play', () => setIsPlaying(true));
    wavesurfer.current.on('pause', () => setIsPlaying(false));

    return () => {
      wavesurfer.current?.destroy();
    };
  }, [audioFile.id, apiBaseUrl]);

  const handlePlayPause = () => {
    wavesurfer.current?.playPause();
  };

  const handleStop = () => {
    wavesurfer.current?.stop();
    setIsPlaying(false);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    wavesurfer.current?.setVolume(newVolume);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-4">{audioFile.originalName}</h3>

      {/* Waveform */}
      <div ref={waveformRef} className="mb-4 bg-gray-900 rounded" />

      {/* Time display */}
      <div className="flex justify-between text-sm text-gray-400 mb-4">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={handlePlayPause}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>

        <button
          onClick={handleStop}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          ⏹ Stop
        </button>

        {/* Volume control */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-white text-sm">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-24"
          />
          <span className="text-white text-sm w-12">{Math.round(volume * 100)}%</span>
        </div>
      </div>

      {/* File info */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="text-gray-400">File size:</div>
          <div className="text-white">{(audioFile.fileSize / 1024 / 1024).toFixed(2)} MB</div>

          <div className="text-gray-400">Format:</div>
          <div className="text-white">{audioFile.mimeType}</div>

          {audioFile.sampleRate && (
            <>
              <div className="text-gray-400">Sample rate:</div>
              <div className="text-white">{audioFile.sampleRate} Hz</div>
            </>
          )}

          {audioFile.channels && (
            <>
              <div className="text-gray-400">Channels:</div>
              <div className="text-white">{audioFile.channels}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WaveformPlayer;
