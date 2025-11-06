export interface AudioProject {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  audioFiles?: AudioFile[];
}

export interface AudioFile {
  id: number;
  projectId: number;
  filename: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  duration?: number;
  sampleRate?: number;
  channels?: number;
  metadata?: any;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectRequest {
  name: string;
  description?: string;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
}

export interface UpdateAudioFileRequest {
  originalName?: string;
  duration?: number;
  sampleRate?: number;
  channels?: number;
  metadata?: any;
}
