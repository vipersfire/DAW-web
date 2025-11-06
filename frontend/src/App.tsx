import { useState } from 'react';
import ProjectList from './components/ProjectList';
import AudioFileManager from './components/AudioFileManager';
import { AudioProject } from './types';

function App() {
  const [selectedProject, setSelectedProject] = useState<AudioProject | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Web DAW</h1>
              <p className="text-gray-400 text-sm mt-1">Professional Audio Editor</p>
            </div>
            <div className="text-gray-400 text-sm">
              {selectedProject && (
                <span className="text-blue-400">
                  Editing: <strong>{selectedProject.name}</strong>
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Project List */}
          <div className="lg:col-span-1">
            <ProjectList
              onSelectProject={setSelectedProject}
              selectedProjectId={selectedProject?.id}
            />
          </div>

          {/* Main Area - Audio Editor */}
          <div className="lg:col-span-2">
            {selectedProject ? (
              <AudioFileManager project={selectedProject} />
            ) : (
              <div className="bg-gray-800 rounded-lg p-12 shadow-xl text-center">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl mb-4">🎵</div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Welcome to Web DAW
                  </h2>
                  <p className="text-gray-400 mb-6">
                    Select a project from the sidebar or create a new one to start editing
                    audio files.
                  </p>
                  <div className="bg-gray-700 rounded-lg p-6 text-left">
                    <h3 className="font-semibold text-white mb-2">Features:</h3>
                    <ul className="text-gray-300 text-sm space-y-2">
                      <li>✓ Upload and manage audio files</li>
                      <li>✓ Visualize waveforms</li>
                      <li>✓ Play and control audio playback</li>
                      <li>✓ Adjust volume and settings</li>
                      <li>✓ Organize projects efficiently</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 mt-12">
        <div className="container mx-auto px-6 py-4">
          <p className="text-center text-gray-500 text-sm">
            Web DAW - Professional Audio Editor | Built with React, Vite, and WaveSurfer.js
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
