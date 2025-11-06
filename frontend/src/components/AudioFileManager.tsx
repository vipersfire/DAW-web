import { useState, useEffect } from 'react';
import { AudioFile, AudioProject } from '../types';
import { audioFileApi } from '../services/api';
import WaveformPlayer from './WaveformPlayer';

interface AudioFileManagerProps {
  project: AudioProject;
}

const AudioFileManager = ({ project }: AudioFileManagerProps) => {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<AudioFile | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

  useEffect(() => {
    loadAudioFiles();
  }, [project.id]);

  const loadAudioFiles = async () => {
    try {
      setLoading(true);
      const files = await audioFileApi.getByProject(project.id);
      setAudioFiles(files);
      if (files.length > 0 && !selectedFile) {
        setSelectedFile(files[0]);
      }
    } catch (err) {
      console.error('Failed to load audio files:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const uploadedFile = await audioFileApi.upload(project.id, file);
      setAudioFiles([uploadedFile, ...audioFiles]);
      setSelectedFile(uploadedFile);
      alert('File uploaded successfully!');
    } catch (err) {
      alert('Failed to upload file');
      console.error(err);
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  const handleDeleteFile = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this audio file?')) return;

    try {
      await audioFileApi.delete(id);
      setAudioFiles(audioFiles.filter((f) => f.id !== id));
      if (selectedFile?.id === id) {
        setSelectedFile(audioFiles.find((f) => f.id !== id) || null);
      }
    } catch (err) {
      alert('Failed to delete file');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-white text-center py-8">Loading audio files...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{project.name}</h2>
            {project.description && (
              <p className="text-gray-400 mt-1">{project.description}</p>
            )}
          </div>
        </div>

        {/* Upload button */}
        <div>
          <label className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer inline-block transition-colors">
            {uploading ? 'Uploading...' : '+ Upload Audio File'}
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
          <p className="text-gray-400 text-sm mt-2">
            Supported formats: MP3, WAV, OGG, FLAC, and more
          </p>
        </div>
      </div>

      {/* Audio files list */}
      {audioFiles.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4">Audio Files</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {audioFiles.map((file) => (
              <div
                key={file.id}
                onClick={() => setSelectedFile(file)}
                className={`p-4 rounded-lg cursor-pointer transition-colors ${
                  selectedFile?.id === file.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{file.originalName}</h4>
                    <p className="text-xs opacity-75 mt-1">
                      {(file.fileSize / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDeleteFile(file.id, e)}
                    className="text-red-400 hover:text-red-300 ml-2"
                    title="Delete file"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Waveform player */}
      {selectedFile && (
        <WaveformPlayer audioFile={selectedFile} apiBaseUrl={apiBaseUrl} />
      )}

      {audioFiles.length === 0 && (
        <div className="bg-gray-800 rounded-lg p-12 shadow-xl text-center">
          <p className="text-gray-400 text-lg">
            No audio files yet. Upload your first audio file to get started!
          </p>
        </div>
      )}
    </div>
  );
};

export default AudioFileManager;
